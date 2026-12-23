import { NextResponse } from 'next/server';
import { APP_VERSION } from '@/data/release-notes';
import { rateLimit } from '@/lib/security/rate-limit';

const MAX_BODY_BYTES = 8192;

const ALLOWED_ORIGINS = new Set([
  'https://sprout.sommeatlas.com',
  'https://sprout-rose.vercel.app',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);

function originAllowed(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin) return ALLOWED_ORIGINS.has(origin);
  const referer = request.headers.get('referer');
  if (!referer) return false;
  try {
    return ALLOWED_ORIGINS.has(new URL(referer).origin);
  } catch {
    return false;
  }
}

/**
 * Feedback goes to the shared somme-commons Supabase project (feedback table,
 * project='sprout', insert-only RLS).
 * Requires SOMME_COMMONS_SUPABASE_URL and SOMME_COMMONS_PUBLISHABLE_KEY.
 */
export async function POST(request: Request) {
  if (!originAllowed(request)) {
    return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
  }

  try {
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
    const data = (JSON.parse(raw || 'null') as unknown) as {
      body?: unknown;
      page?: unknown;
    } | null;
    const body = typeof data?.body === 'string' ? data.body.trim().slice(0, 1000) : '';
    const page = typeof data?.page === 'string' ? data.page.slice(0, 200) : '';
    if (!body) {
      return NextResponse.json({ ok: false, error: 'empty' }, { status: 400 });
    }
    const url = process.env.SOMME_COMMONS_SUPABASE_URL?.replace(/\/$/, '');
    const key = process.env.SOMME_COMMONS_PUBLISHABLE_KEY;
    if (url && key) {
      await fetch(`${url}/rest/v1/feedback`, {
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
      }).catch(() => null);
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: 'method not allowed' }, { status: 405 });
}
