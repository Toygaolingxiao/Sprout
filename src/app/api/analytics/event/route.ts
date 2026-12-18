import { NextResponse } from 'next/server';
import { rateLimit } from '@/lib/security/rate-limit';

/**
 * Anonymous access-log intake (same scheme as KomeSomme).
 *
 * Inserts into the shared somme-commons Supabase `access_events` table
 * (project='sprout') with the publishable key; RLS is insert-only for anon.
 * Whitelisted events only, everything length-capped, no IP/UA stored.
 * Every failure is silent: the client always sees { ok: true } so a missing
 * table or broken analytics path never affects reading.
 * Requires SOMME_COMMONS_SUPABASE_URL and SOMME_COMMONS_PUBLISHABLE_KEY.
 */

const ALLOWED_EVENTS = new Set([
  'page_view',
  'affiliate_click',
  'share_click',
  'checklist_toggle',
]);
const MAX_META_KEYS = 12;
const MAX_META_STRING = 120;

type MetaValue = string | number | boolean | null;

function sanitizeMeta(input: unknown): Record<string, MetaValue> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const out: Record<string, MetaValue> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (Object.keys(out).length >= MAX_META_KEYS) break;
    const safeKey = key.slice(0, 40);
    if (value === null || typeof value === 'boolean') {
      out[safeKey] = value;
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      out[safeKey] = value;
    } else if (typeof value === 'string') {
      out[safeKey] = value.slice(0, MAX_META_STRING);
    }
  }
  return out;
}

function isLocalHost(request: Request): boolean {
  const host = request.headers.get('host')?.split(':')[0]?.toLowerCase() ?? '';
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

export async function POST(request: Request) {
  try {
    // Keep local dev and preview deployments out of production stats.
    if (isLocalHost(request) || process.env.VERCEL_ENV === 'preview') {
      return NextResponse.json({ ok: true, skipped: true });
    }

    // Transient rate limit only; the IP itself is never stored.
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!rateLimit(`analytics:${ip}`, 120, 60_000).ok) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const data = (await request.json().catch(() => null)) as {
      event?: unknown;
      path?: unknown;
      sessionId?: unknown;
      meta?: unknown;
    } | null;
    const event = typeof data?.event === 'string' ? data.event.trim() : '';
    if (!ALLOWED_EVENTS.has(event)) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const path =
      typeof data?.path === 'string'
        ? data.path.split(/[?#]/)[0].slice(0, 200) || null
        : null;
    const sessionId =
      typeof data?.sessionId === 'string'
        ? data.sessionId.trim().slice(0, 80) || null
        : null;
    const meta = sanitizeMeta(data?.meta);

    const url = process.env.SOMME_COMMONS_SUPABASE_URL?.replace(/\/$/, '');
    const key = process.env.SOMME_COMMONS_PUBLISHABLE_KEY;
    if (url && key) {
      await fetch(`${url}/rest/v1/access_events`, {
        method: 'POST',
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          project: 'sprout',
          event,
          path,
          session_id: sessionId,
          meta,
        }),
        signal: AbortSignal.timeout(3000),
      }).catch(() => null);
    }
  } catch {
    // silent by design
  }
  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: 'method not allowed' }, { status: 405 });
}
