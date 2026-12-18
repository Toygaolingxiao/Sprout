import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { aggregateSprout, type AccessRow } from '@/lib/analytics/aggregate';
import { rateLimit } from '@/lib/security/rate-limit';

/**
 * Observatory summary for Sprout (same scheme as KomeSomme /ops).
 *
 * GET /api/stats/summary?range=1d|7d|30d with header x-observatory-token
 * matching env OBSERVATORY_TOKEN. Unset env or wrong token -> 404 (the
 * endpoint does not advertise itself). Reads the shared somme-commons
 * `access_events` table (project='sprout') with the publishable key and
 * aggregates in-process, including the immediately preceding window of the
 * same length for period comparison. If the table is not readable, returns
 * zeroed aggregates plus a `note` instead of a 500.
 */

const RANGES: Record<string, number> = {
  '1d': 1,
  '7d': 7,
  '30d': 30,
};
const MAX_ROWS = 10_000;

function tokenOk(request: Request): boolean {
  const expected = process.env.OBSERVATORY_TOKEN;
  const given = request.headers.get('x-observatory-token');
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if (!tokenOk(request)) {
    // Brute-force guard: repeated token failures from one IP get throttled.
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!rateLimit(`stats-auth-fail:${ip}`, 10, 60_000).ok) {
      return NextResponse.json({ error: 'too many requests' }, { status: 429 });
    }
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }

  const rangeParam = new URL(request.url).searchParams.get('range') ?? '7d';
  const range = rangeParam in RANGES ? rangeParam : '7d';
  const windowMs = RANGES[range] * 24 * 60 * 60 * 1000;
  const now = Date.now();
  const since = new Date(now - windowMs).toISOString();
  const prevSince = new Date(now - 2 * windowMs).toISOString();

  const empty = aggregateSprout([], []);
  const base = {
    project: 'sprout',
    range,
    generatedAt: new Date().toISOString(),
    ...empty,
    // Back-compat for the first observatory card shape.
    referrers: [] as { host: string; count: number }[],
    feedbackCount: 0,
    source: 'somme-commons access_events',
  };
  const headers = { 'Cache-Control': 'no-store' };

  const url = process.env.SOMME_COMMONS_SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SOMME_COMMONS_PUBLISHABLE_KEY;
  if (!url || !key) {
    return NextResponse.json(
      { ...base, note: 'somme-commons env not configured' },
      { headers },
    );
  }
  const authHeaders = { apikey: key, Authorization: `Bearer ${key}` };

  // Feedback total (all time, project='sprout'); best-effort.
  try {
    const res = await fetch(
      `${url}/rest/v1/feedback?project=eq.sprout&select=id&limit=1`,
      {
        headers: { ...authHeaders, Prefer: 'count=exact' },
        signal: AbortSignal.timeout(5000),
      },
    );
    const contentRange = res.headers.get('content-range');
    const total = contentRange?.split('/')[1];
    if (res.ok && total && total !== '*') {
      base.feedbackCount = Number(total) || 0;
    }
  } catch {
    // keep 0
  }

  async function fetchRows(fromIso: string, toIso: string): Promise<AccessRow[] | null> {
    try {
      const query = new URLSearchParams({
        project: 'eq.sprout',
        select: 'event,path,session_id,meta,created_at',
        order: 'created_at.asc',
        limit: String(MAX_ROWS),
      });
      query.append('created_at', `gte.${fromIso}`);
      query.append('created_at', `lt.${toIso}`);
      const res = await fetch(`${url}/rest/v1/access_events?${query}`, {
        headers: authHeaders,
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const rows = (await res.json()) as AccessRow[];
      return Array.isArray(rows) ? rows : null;
    } catch {
      return null;
    }
  }

  const [rows, prevRows] = await Promise.all([
    fetchRows(since, new Date(now).toISOString()),
    fetchRows(prevSince, since),
  ]);
  if (rows === null) {
    return NextResponse.json(
      { ...base, note: 'access_events not readable' },
      { headers },
    );
  }

  const aggregated = aggregateSprout(rows, prevRows ?? []);
  const referrers = aggregated.sources
    .filter((s) => s.id !== 'direct')
    .map((s) => ({ host: s.id, count: s.sessions }));
  const note =
    rows.length >= MAX_ROWS
      ? `truncated at ${MAX_ROWS} rows; aggregates cover the oldest rows in window`
      : undefined;
  return NextResponse.json(
    {
      ...base,
      ...aggregated,
      referrers,
      rowCount: rows.length,
      ...(note ? { note } : {}),
    },
    { headers },
  );
}
