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
  'search',
  'outbound_click',
]);
/** Meta whitelist: anything not listed here is dropped server-side. */
const ALLOWED_META_KEYS = new Set([
  'referrer_host',
  'lang',
  'has_query',
  'returning',
  'page_type',
  'stage',
  'month',
  'topic',
  'slug',
  'merchant',
  'item',
  'category',
  'checked',
  'method',
  'target',
  'query',
  'results',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'host',
]);
const MAX_META_STRING = 120;
const MAX_BODY_BYTES = 8192;
/** Enum-valued meta fields: anything outside the known set is dropped. */
const META_ENUMS: Record<string, ReadonlySet<string>> = {
  lang: new Set(['ja', 'zh', 'en']),
  page_type: new Set([
    'home', 'checklists', 'stage', 'months', 'month', 'topics', 'topic',
    'articles', 'article', 'snapshot',
    'settings', 'manual', 'privacy', 'terms', 'tokusho', 'other',
  ]),
  returning: new Set(['new', '1d', '2-7d', '8-30d', '31d+']),
  method: new Set(['native', 'copy', 'line', 'x']),
};

type MetaValue = string | number | boolean | null;

function sanitizeMeta(input: unknown): Record<string, MetaValue> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const out: Record<string, MetaValue> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (!ALLOWED_META_KEYS.has(key)) continue;
    const safeKey = key;
    if (value === null || typeof value === 'boolean') {
      out[safeKey] = value;
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      out[safeKey] = value;
    } else if (typeof value === 'string') {
      const enumSet = META_ENUMS[safeKey];
      if (enumSet && !enumSet.has(value)) continue;
      if (safeKey === 'host' && !/^[A-Za-z0-9.-]{1,80}$/.test(value)) continue;
      // Search terms get the tightest cap; contact-like input is dropped.
      if (
        (safeKey === 'query' || safeKey.startsWith('utm_')) &&
        (/@/.test(value) || /\d{7,}/.test(value))
      ) {
        continue;
      }
      out[safeKey] = value.slice(0, safeKey === 'query' || safeKey.startsWith('utm_') ? 40 : MAX_META_STRING);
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

    // Same-origin only, and Origin is required: browsers always send it on
    // POST beacons (fetch and sendBeacon alike), so a missing or mismatched
    // Origin is not our own page. This stops casual cross-site/scripted
    // forgery from polluting the observatory; a determined non-browser
    // client can still forge the header, which the rate limit bounds.
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    let originHost: string | null = null;
    try {
      originHost = origin ? new URL(origin).host : null;
    } catch {
      originHost = null;
    }
    if (!originHost || !host || originHost !== host) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const fetchSite = request.headers.get('sec-fetch-site');
    if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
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
      event?: unknown;
      path?: unknown;
      sessionId?: unknown;
      meta?: unknown;
    } | null;
    const event = typeof data?.event === 'string' ? data.event.trim() : '';
    if (!ALLOWED_EVENTS.has(event)) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const rawPath =
      typeof data?.path === 'string' ? data.path.split(/[?#]/)[0].slice(0, 200) : '';
    // Same-site path shape only; anything else is stored as null.
    const path =
      rawPath.startsWith('/') && !rawPath.startsWith('//') && !/[\s\\]/.test(rawPath)
        ? rawPath
        : null;
    const rawSessionId = typeof data?.sessionId === 'string' ? data.sessionId.trim() : '';
    // Client ids are randomUUID() (or the s_… fallback / 'anon'); reject
    // arbitrary strings so the column cannot be stuffed with junk.
    const sessionId = /^[A-Za-z0-9_-]{1,64}$/.test(rawSessionId) ? rawSessionId : null;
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
