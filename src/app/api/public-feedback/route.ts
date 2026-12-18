import { NextResponse } from 'next/server';
import { APP_VERSION } from '@/data/release-notes';

/**
 * Feedback goes to the shared somme-commons Supabase project (feedback table,
 * project='sprout', insert-only RLS). Failures are silent by design: the
 * client always sees ok so a broken feedback path never breaks reading.
 * Requires SOMME_COMMONS_SUPABASE_URL and SOMME_COMMONS_PUBLISHABLE_KEY.
 */
export async function POST(request: Request) {
  try {
    const data = (await request.json().catch(() => null)) as {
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
