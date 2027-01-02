/**
 * Pure aggregation for the Sprout observatory summary (same shape family as
 * KomeSomme /ops aggregate.ts). No I/O; the stats route feeds it rows.
 * Day buckets are Asia/Tokyo calendar dates.
 */

export interface AccessRow {
  event: string;
  path: string | null;
  session_id: string | null;
  meta: Record<string, unknown> | null;
  created_at: string;
}

const TOKYO = 'Asia/Tokyo';

function metaStr(row: AccessRow, key: string): string {
  const v = row.meta?.[key];
  return typeof v === 'string' ? v : '';
}

function ratio(n: number, d: number): number {
  return d > 0 ? n / d : 0;
}

function top(counts: Map<string, number>, limit: number) {
  return [...counts.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function tokyoDay(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TOKYO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

export interface SproutKpis {
  sessions: number;
  pageViews: number;
  affiliateClicks: number;
  toggles: number;
  checks: number;
  searches: number;
  shares: number;
  outboundClicks: number;
  dangerViews: number;
}

export function kpisOf(rows: AccessRow[]): SproutKpis {
  const sessions = new Set<string>();
  const k: SproutKpis = {
    sessions: 0,
    pageViews: 0,
    affiliateClicks: 0,
    toggles: 0,
    checks: 0,
    searches: 0,
    shares: 0,
    outboundClicks: 0,
    dangerViews: 0,
  };
  for (const row of rows) {
    if (row.session_id) sessions.add(row.session_id);
    if (row.event === 'page_view') {
      k.pageViews += 1;
      if (metaStr(row, 'topic') === 'danger-signs') k.dangerViews += 1;
    } else if (row.event === 'affiliate_click') k.affiliateClicks += 1;
    else if (row.event === 'checklist_toggle') {
      k.toggles += 1;
      if (row.meta?.checked === true) k.checks += 1;
    } else if (row.event === 'search') k.searches += 1;
    else if (row.event === 'share_click') k.shares += 1;
    else if (row.event === 'outbound_click') k.outboundClicks += 1;
  }
  k.sessions = sessions.size;
  return k;
}

export function aggregateSprout(rows: AccessRow[], previousRows: AccessRow[]) {
  const kpis = kpisOf(rows);
  const previous = kpisOf(previousRows);

  const pageCounts = new Map<string, number>();
  const pageTypeCounts = new Map<string, number>();
  const stageCounts = new Map<string, number>();
  const monthCounts = new Map<string, number>();
  const topicCounts = new Map<string, number>();
  const articleCounts = new Map<string, number>();
  const langCounts = new Map<string, number>();
  const eventCounts = new Map<string, number>();
  const merchantCounts = new Map<string, number>();
  const slugCounts = new Map<string, number>();
  const shareMethodCounts = new Map<string, number>();
  const searchCounts = new Map<string, number>();
  const outboundCounts = new Map<string, number>();
  const campaignCounts = new Map<string, number>();
  const itemCounts = new Map<string, { toggles: number; checks: number }>();
  const dayMap = new Map<
    string,
    {
      pageViews: number;
      toggles: number;
      affiliateClicks: number;
      searches: number;
      shares: number;
      outboundClicks: number;
    }
  >();

  // First-touch per session: source, landing page, returning bucket.
  const sessionSource = new Map<string, string>();
  const sessionViews = new Map<string, number>();
  const sessionLanding = new Map<string, string>();
  const sessionReturning = new Map<string, string>();

  let contentViews = 0; // stage/month/topic page views (funnel step 2)

  for (const row of rows) {
    eventCounts.set(row.event, (eventCounts.get(row.event) ?? 0) + 1);
    const day = tokyoDay(row.created_at);
    if (day) {
      const bucket =
        dayMap.get(day) ?? {
          pageViews: 0,
          toggles: 0,
          affiliateClicks: 0,
          searches: 0,
          shares: 0,
          outboundClicks: 0,
        };
      if (row.event === 'page_view') bucket.pageViews += 1;
      if (row.event === 'checklist_toggle') bucket.toggles += 1;
      if (row.event === 'affiliate_click') bucket.affiliateClicks += 1;
      if (row.event === 'search') bucket.searches += 1;
      if (row.event === 'share_click') bucket.shares += 1;
      if (row.event === 'outbound_click') bucket.outboundClicks += 1;
      dayMap.set(day, bucket);
    }

    if (row.event === 'page_view') {
      if (row.path) pageCounts.set(row.path, (pageCounts.get(row.path) ?? 0) + 1);
      const pageType = metaStr(row, 'page_type');
      if (pageType) pageTypeCounts.set(pageType, (pageTypeCounts.get(pageType) ?? 0) + 1);
      if (pageType === 'stage' || pageType === 'month' || pageType === 'topic') {
        contentViews += 1;
      }
      const stage = metaStr(row, 'stage');
      if (stage) stageCounts.set(stage, (stageCounts.get(stage) ?? 0) + 1);
      const month = metaStr(row, 'month');
      if (month) monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1);
      const topic = metaStr(row, 'topic');
      if (topic) topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
      const article = metaStr(row, 'slug');
      if (pageType === 'article' && article) {
        articleCounts.set(article, (articleCounts.get(article) ?? 0) + 1);
      }
      const lang = metaStr(row, 'lang');
      if (lang) langCounts.set(lang, (langCounts.get(lang) ?? 0) + 1);
      const campaign = metaStr(row, 'utm_campaign') || metaStr(row, 'utm_source');
      if (campaign) campaignCounts.set(campaign, (campaignCounts.get(campaign) ?? 0) + 1);

      if (row.session_id) {
        sessionViews.set(row.session_id, (sessionViews.get(row.session_id) ?? 0) + 1);
        if (!sessionSource.has(row.session_id)) {
          sessionSource.set(row.session_id, metaStr(row, 'referrer_host') || 'direct');
          sessionLanding.set(row.session_id, row.path || '/');
          sessionReturning.set(row.session_id, metaStr(row, 'returning') || 'new');
        }
      }
    } else if (row.event === 'affiliate_click') {
      const merchant = metaStr(row, 'merchant');
      if (merchant) merchantCounts.set(merchant, (merchantCounts.get(merchant) ?? 0) + 1);
      const slug = metaStr(row, 'slug');
      if (slug) slugCounts.set(slug, (slugCounts.get(slug) ?? 0) + 1);
    } else if (row.event === 'share_click') {
      const method = metaStr(row, 'method');
      if (method) shareMethodCounts.set(method, (shareMethodCounts.get(method) ?? 0) + 1);
    } else if (row.event === 'search') {
      const q = metaStr(row, 'query');
      if (q) searchCounts.set(q, (searchCounts.get(q) ?? 0) + 1);
    } else if (row.event === 'outbound_click') {
      const host = metaStr(row, 'host');
      if (host) outboundCounts.set(host, (outboundCounts.get(host) ?? 0) + 1);
    } else if (row.event === 'checklist_toggle') {
      const item = metaStr(row, 'item');
      if (item) {
        const entry = itemCounts.get(item) ?? { toggles: 0, checks: 0 };
        entry.toggles += 1;
        if (row.meta?.checked === true) entry.checks += 1;
        itemCounts.set(item, entry);
      }
    }
  }

  const sourceCounts = new Map<string, { sessions: number; views: number }>();
  for (const [sessionId, host] of sessionSource) {
    const entry = sourceCounts.get(host) ?? { sessions: 0, views: 0 };
    entry.sessions += 1;
    entry.views += sessionViews.get(sessionId) ?? 0;
    sourceCounts.set(host, entry);
  }
  const landingCounts = new Map<string, number>();
  for (const path of sessionLanding.values()) {
    landingCounts.set(path, (landingCounts.get(path) ?? 0) + 1);
  }
  const returningCounts = new Map<string, number>();
  for (const bucket of sessionReturning.values()) {
    returningCounts.set(bucket, (returningCounts.get(bucket) ?? 0) + 1);
  }
  const returningSessions =
    kpis.sessions - (returningCounts.get('new') ?? 0);
  let singlePageSessions = 0;
  let pagesTotal = 0;
  for (const views of sessionViews.values()) {
    pagesTotal += views;
    if (views <= 1) singlePageSessions += 1;
  }

  return {
    kpis,
    previous,
    rates: {
      affiliatePerView: ratio(kpis.affiliateClicks, kpis.pageViews),
      togglePerView: ratio(kpis.toggles, kpis.pageViews),
      searchPerView: ratio(kpis.searches, kpis.pageViews),
      sharePerView: ratio(kpis.shares, kpis.pageViews),
      outboundPerView: ratio(kpis.outboundClicks, kpis.pageViews),
      returningRate: ratio(returningSessions, kpis.sessions),
      pagesPerSession: ratio(pagesTotal, kpis.sessions),
      bounceRate: ratio(singlePageSessions, kpis.sessions),
    },
    funnel: [
      { id: 'page_view', label: '浏览', count: kpis.pageViews },
      { id: 'content_view', label: '阶段/逐月/专题页', count: contentViews },
      { id: 'toggle', label: '勾选操作', count: kpis.toggles },
      { id: 'affiliate', label: '联盟点击', count: kpis.affiliateClicks },
      { id: 'share', label: '分享', count: kpis.shares },
      { id: 'outbound', label: '外部リンク', count: kpis.outboundClicks },
    ],
    byDay: [...dayMap.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([day, v]) => ({ day, ...v })),
    pageTypes: top(pageTypeCounts, 16),
    stages: top(stageCounts, 8),
    months: [...monthCounts.entries()]
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => a.id.localeCompare(b.id)),
    topics: top(topicCounts, 24),
    articles: top(articleCounts, 16),
    languages: top(langCounts, 4),
    campaigns: top(campaignCounts, 12),
    outboundHosts: top(outboundCounts, 12),
    returning: ['new', '1d', '2-7d', '8-30d', '31d+'].map((id) => ({
      id,
      count: returningCounts.get(id) ?? 0,
    })),
    sources: [...sourceCounts.entries()]
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 8),
    landingPages: [...landingCounts.entries()]
      .map(([path, sessions]) => ({ path, sessions }))
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 20),
    topPages: [...pageCounts.entries()]
      .map(([path, views]) => ({ path, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 24),
    topItems: [...itemCounts.entries()]
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.checks - a.checks || b.toggles - a.toggles)
      .slice(0, 15),
    searchTerms: top(searchCounts, 15),
    affiliateByMerchant: top(merchantCounts, 8),
    affiliateBySlug: top(slugCounts, 10),
    sharesByMethod: top(shareMethodCounts, 8),
    events: [...eventCounts.entries()]
      .map(([event, count]) => ({ event, count }))
      .sort((a, b) => b.count - a.count),
  };
}
