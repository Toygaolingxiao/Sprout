import { NextResponse } from 'next/server';
import { APP_VERSION } from '@/data/release-notes';
import { rateLimit } from '@/lib/security/rate-limit';
import { originAllowed } from '@/lib/security/origin';

const MAX_BODY_BYTES = 8192;

/**
 * The page field must look like a same-site path (the footer form sends
 * window.location.pathname): leading slash, no scheme/host, no query or
 * fragment, no backslashes or control characters, length-capped.
 */
function isValidPagePath(value: string): boolean {
  if (value.length === 0 || value.length > 200) return false;
  if (!value.startsWith('/') || value.startsWith('//')) return false;
  return /^\/[A-Za-z0-9\-._~!$&'()*+,;=:@%/]*$/.test(value);
}

/**
 * Feedback goes to the shared somme-commons Supabase project (feedback table,
 * project='sprout', insert-only RLS).
 * Requires SOMME_COMMONS_SUPABASE_URL and SOMME_COMMONS_PUBLISHABLE_KEY.
 *
 * Failure is reported honestly: unconfigured storage is 503 and a failed
 * insert is 502, so the form shows its "could not send" message instead of
 * thanking the user for feedback that never landed.
 */
export async function POST(request: Request) {
  if (!originAllowed(request)) {
    return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!rateLimit(`feedback:${ip}`, 10, 60_000).ok) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  }
  const raw = await request.text().catch(() => '');
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 });
  }

  let data: { body?: unknown; page?: unknown } | null;
  try {
    data = JSON.parse(raw || 'null') as { body?: unknown; page?: unknown } | null;
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  const body = typeof data?.body === 'string' ? data.body.trim().slice(0, 1000) : '';
  if (!body) {
    return NextResponse.json({ ok: false, error: 'empty' }, { status: 400 });
  }
  const page = typeof data?.page === 'string' ? data.page : '';
  if (page && !isValidPagePath(page)) {
    return NextResponse.json({ ok: false, error: 'invalid_page' }, { status: 400 });
  }

  const url = process.env.SOMME_COMMONS_SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SOMME_COMMONS_PUBLISHABLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }
  try {
    const res = await fetch(`${url}/rest/v1/feedback`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        project: 'sprout',
        body,
        page,
        version: APP_VERSION,
        context: 'footer',
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: 'storage_failed' }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'storage_failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: 'method not allowed' }, { status: 405 });
}
