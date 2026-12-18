import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

/**
 * Observatory summary for Sprout (same scheme as KomeSomme /ops).
 *
 * GET /api/stats/summary?range=1d|7d|30d with header x-observatory-token
 * matching env OBSERVATORY_TOKEN. Unset env or wrong token -> 404 (the
 * endpoint does not advertise itself). Reads the shared somme-commons
 * `access_events` table (project='sprout') with the publishable key and
 * aggregates in-process. If the table is not readable yet, returns zeroed
 * KPIs plus a `note` instead of a 500.
 */

const RANGES: Record<string, number> = {
  '1d': 1,
  '7d': 7,
  '30d': 30,
};
const MAX_ROWS = 10_000;

interface AccessRow {
  event: string;
  path: string | null;
  session_id: string | null;
  meta: Record<string, unknown> | null;
  created_at: string;
}

function tokenOk(request: Request): boolean {
  const expected = process.env.OBSERVATORY_TOKEN;
  const given = request.headers.get('x-observatory-token');
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function topEntries(counts: Map<string, number>, limit: number) {
  return [...counts.entries()]
    .sort((x, y) => y[1] - x[1])
    .slice(0, limit);
}

export async function GET(request: Request) {
  if (!tokenOk(request)) {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }

  const rangeParam = new URL(request.url).searchParams.get('range') ?? '7d';
  const range = rangeParam in RANGES ? rangeParam : '7d';
  const since = new Date(Date.now() - RANGES[range] * 24 * 60 * 60 * 1000).toISOString();

  const base = {
    project: 'sprout',
    range,
    generatedAt: new Date().toISOString(),
    kpis: { pageViews: 0, sessions: 0, affiliateClicks: 0 },
    topPages: [] as { path: string; views: number }[],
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

  let rows: AccessRow[];
  try {
    const query = new URLSearchParams({
      project: 'eq.sprout',
      created_at: `gte.${since}`,
      select: 'event,path,session_id,meta,created_at',
      order: 'created_at.asc',
      limit: String(MAX_ROWS),
    });
    const res = await fetch(`${url}/rest/v1/access_events?${query}`, {
      headers: authHeaders,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json(
        { ...base, note: `access_events not readable (HTTP ${res.status})` },
        { headers },
      );
    }
    rows = (await res.json()) as AccessRow[];
    if (!Array.isArray(rows)) throw new Error('unexpected payload');
  } catch {
    return NextResponse.json(
      { ...base, note: 'access_events not readable (request failed)' },
      { headers },
    );
  }

  const sessions = new Set<string>();
  const pageCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();
  const referrerCountedSessions = new Set<string>();

  for (const row of rows) {
    if (row.session_id) sessions.add(row.session_id);
    if (row.event === 'page_view') {
      base.kpis.pageViews += 1;
      if (row.path) pageCounts.set(row.path, (pageCounts.get(row.path) ?? 0) + 1);
      // Referrer: count once per session, from its first page_view in window
      // (document.referrer is constant across SPA navigations).
      const host =
        row.meta && typeof row.meta.referrer_host === 'string'
          ? row.meta.referrer_host
          : null;
      if (host) {
        if (row.session_id) {
          if (!referrerCountedSessions.has(row.session_id)) {
            referrerCountedSessions.add(row.session_id);
            referrerCounts.set(host, (referrerCounts.get(host) ?? 0) + 1);
          }
        } else {
          referrerCounts.set(host, (referrerCounts.get(host) ?? 0) + 1);
        }
      }
    } else if (row.event === 'affiliate_click') {
      base.kpis.affiliateClicks += 1;
    }
  }
  base.kpis.sessions = sessions.size;
  base.topPages = topEntries(pageCounts, 10).map(([path, views]) => ({ path, views }));
  base.referrers = topEntries(referrerCounts, 10).map(([host, count]) => ({ host, count }));

  const note =
    rows.length >= MAX_ROWS
      ? `truncated at ${MAX_ROWS} rows; aggregates cover the oldest rows in window`
      : undefined;
  return NextResponse.json(note ? { ...base, note } : base, { headers });
}
