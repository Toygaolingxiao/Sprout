import { NextResponse } from 'next/server';
import { APP_VERSION } from '@/data/release-notes';
import { rateLimit } from '@/lib/security/rate-limit';

const MAX_BODY_BYTES = 8192;

/**
 * Feedback goes to the shared somme-commons Supabase project (feedback table,
 * project='sprout', insert-only RLS). Failures are silent by design: the
 * client always sees ok so a broken feedback path never breaks reading.
 * Requires SOMME_COMMONS_SUPABASE_URL and SOMME_COMMONS_PUBLISHABLE_KEY.
 */
export async function POST(request: Request) {
  try {
    // Abuse guards: per-IP rate limit (IP itself is never stored) and a
    // payload size cap. Failures stay silent ({ ok: true }) by design.
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!rateLimit(`feedback:${ip}`, 10, 60_000).ok) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const raw = await request.text().catch(() => '');
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const data = (JSON.parse(raw || 'null') as unknown) as {
      body?: unknown;
      page?: unknown;
    } | null;
    const body = typeof data?.body === 'string' ? data.body.trim().slice(0, 1000) : '';
    const page = typeof data?.page === 'string' ? data.page.slice(0, 200) : '';
    const url = process.env.SOMME_COMMONS_SUPABASE_URL?.replace(/\/$/, '');
    const key = process.env.SOMME_COMMONS_PUBLISHABLE_KEY;
    if (body && url && key) {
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
    // silent
  }
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: 'method not allowed' }, { status: 405 });
}
