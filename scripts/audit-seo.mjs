#!/usr/bin/env node
/**
 * Technical-SEO audit against a running site (local dev or production).
 * Checks: sitemap URL count + no lastmod, robots sitemap pointer, and for
 * every sitemap URL: canonical self-reference, hreflang ja/zh-CN/en +
 * x-default(ja) mutual links. Also settings/snapshot noindex in 3 locales,
 * and structured data (BreadcrumbList / FAQPage / ItemList) on sample pages
 * including FAQ visible-text mirroring.
 *
 * Usage: node scripts/audit-seo.mjs [baseUrl]   (default http://localhost:3000)
 * Canonical/hreflang are compared by path, so a local base still audits the
 * production canonical domain correctly; the canonical host is reported.
 */
const BASE = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');
let failures = 0;
function check(name, ok, detail = '') {
  if (!ok) {
    failures += 1;
    console.log(`✗ FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
  return ok;
}

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, text: await res.text() };
}
const pathOf = (url) => new URL(url).pathname;
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

// --- sitemap + robots ---
const sitemap = await get('/sitemap.xml');
check('sitemap 200', sitemap.status === 200, `HTTP ${sitemap.status}`);
const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
console.log(`sitemap URLs: ${locs.length}`);
// Public content paths × 3 locales. Count grows when topics/articles/months are added.
check('sitemap URL count is a multiple of 3 locales', locs.length % 3 === 0, `got ${locs.length}`);
check('sitemap has at least 165 URLs', locs.length >= 165, `got ${locs.length}`);
check('sitemap has no lastmod (deliberate, see docs/seo-plan.md §5)', !sitemap.text.includes('<lastmod>'));
const canonicalHosts = new Set(locs.map((u) => new URL(u).host));
console.log(`sitemap host(s): ${[...canonicalHosts].join(', ')}`);
check('sitemap single host', canonicalHosts.size === 1);
check('sitemap host is production domain', [...canonicalHosts][0] === 'sprout.sommeatlas.com');

const robots = await get('/robots.txt');
check('robots 200', robots.status === 200);
check(
  'robots points at production sitemap',
  robots.text.includes('https://sprout.sommeatlas.com/sitemap.xml'),
  robots.text.trim().split('\n').join(' | '),
);
check('robots mentions llms.txt', robots.text.includes('/llms.txt'));
check('robots allows OAI-SearchBot', /User-Agent:\s*OAI-SearchBot/i.test(robots.text));

const llms = await get('/llms.txt');
check('llms.txt 200', llms.status === 200, `HTTP ${llms.status}`);
check('llms.txt names Sprout', llms.text.includes('# Sprout'));
check('llms.txt links JA home', llms.text.includes('https://sprout.sommeatlas.com/ja'));
check('llms.txt links a real topic', llms.text.includes('/ja/topics/postpartum-deadlines'));

// --- per-URL canonical + hreflang ---
async function auditUrl(loc) {
  const path = pathOf(loc);
  const { status, text } = await get(path);
  if (!check(`${path} 200`, status === 200, `HTTP ${status}`)) return;
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  check(`${path} canonical self`, canonical === loc, `canonical=${canonical}`);
  const alternates = Object.fromEntries(
    [...text.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
  );
  const localeLess = path.replace(/^\/(ja|zh|en)(?=\/|$)/, '') || '/';
  const expected = {
    ja: localeLess === '/' ? '/ja' : `/ja${localeLess}`,
    'zh-CN': localeLess === '/' ? '/zh' : `/zh${localeLess}`,
    en: localeLess === '/' ? '/en' : `/en${localeLess}`,
  };
  expected['x-default'] = expected.ja;
  for (const [lang, expPath] of Object.entries(expected)) {
    const got = alternates[lang];
    check(
      `${path} hreflang ${lang}`,
      got !== undefined && pathOf(got) === expPath && new URL(got).host === 'sprout.sommeatlas.com',
      `got=${got} want path ${expPath}`,
    );
  }
}
const queue = [...locs];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) await auditUrl(queue.shift());
  }),
);
console.log(`canonical/hreflang audited: ${locs.length} URLs`);

// --- noindex tool pages ---
for (const lang of ['ja', 'zh', 'en']) {
  for (const page of ['settings', 'snapshot', 'ops']) {
    const { status, text } = await get(`/${lang}/${page}`);
    check(`/${lang}/${page} 200`, status === 200);
    check(
      `/${lang}/${page} noindex`,
      /<meta name="robots" content="[^"]*noindex/.test(text),
    );
    check(`/${lang}/${page} not in sitemap`, !locs.some((u) => pathOf(u) === `/${lang}/${page}`));
  }
}

// --- structured data samples ---
function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      return JSON.parse(m[1]);
    } catch {
      return null;
    }
  });
}
for (const path of ['/ja', '/zh', '/en']) {
  const { status, text } = await get(path);
  check(`${path} 200 (home)`, status === 200);
  const blocks = jsonLdBlocks(text);
  check(`${path} home JSON-LD parses`, blocks.every((b) => b !== null) && blocks.length > 0);
  const graph = blocks.find((b) => Array.isArray(b?.['@graph']))?.['@graph'] ?? [];
  const types = graph.map((n) => n['@type']);
  check(`${path} WebSite JSON-LD`, types.includes('WebSite'));
  check(`${path} Organization JSON-LD`, types.includes('Organization'));
}

const samples = [
  { path: '/ja/topics', faq: false },
  { path: '/ja/topics/postpartum-deadlines', faq: true },
  { path: '/zh/topics/foreign-residents-japan', faq: true },
  { path: '/en/topics/vaccination-schedule', faq: true },
  { path: '/zh/topics/maternal-health-handbook', faq: true },
  { path: '/ja/topics/satogaeri-delivery', faq: true },
  { path: '/en/topics/trying-to-conceive', faq: true },
  { path: '/ja/topics/hospital-bag', faq: false },
  { path: '/zh/months/pregnancy-8', faq: false },
  { path: '/en/months/postpartum-1', faq: false },
  { path: '/ja/checklists/pregnancy', faq: false },
  { path: '/zh/checklists/childcare', faq: false },
];
for (const { path, faq } of samples) {
  const { status, text } = await get(path);
  check(`${path} 200 (structured sample)`, status === 200);
  const blocks = jsonLdBlocks(text);
  check(`${path} all JSON-LD parses`, blocks.every((b) => b !== null), `${blocks.length} blocks`);
  const byType = Object.fromEntries(blocks.filter(Boolean).map((b) => [b['@type'], b]));

  const crumbs = byType.BreadcrumbList;
  check(`${path} BreadcrumbList present`, !!crumbs);
  if (crumbs) {
    const items = crumbs.itemListElement ?? [];
    const wantLevels = path.endsWith('/topics') ? 2 : 3;
    check(`${path} breadcrumb ${wantLevels} levels`, items.length === wantLevels, `got ${items.length}`);
    check(
      `${path} breadcrumb positions 1..${wantLevels}`,
      items.every((it, i) => it.position === i + 1 && it.name && it.item),
    );
    check(
      `${path} breadcrumb last = self`,
      items.length > 0 && pathOf(items[items.length - 1].item) === path,
    );
    const visible = decode(text.replace(/<script[\s\S]*?<\/script>/g, ''));
    for (const it of items) {
      check(`${path} breadcrumb name visible: ${it.name}`, visible.includes(it.name));
    }
  }

  const list = byType.ItemList;
  check(`${path} ItemList present`, !!list);
  if (list) {
    check(
      `${path} ItemList count matches`,
      list.numberOfItems === (list.itemListElement ?? []).length && list.numberOfItems > 0,
    );
  }

  const faqBlock = byType.FAQPage;
  check(`${path} FAQPage ${faq ? 'present' : 'absent'}`, faq ? !!faqBlock : !faqBlock);
  if (faq && faqBlock) {
    const entities = faqBlock.mainEntity ?? [];
    // Cap is 6 since maternal-health-handbook grew to 6 (NIPT/sex-disclosure, 2026-12-21).
    check(`${path} FAQ 3-6 entries`, entities.length >= 3 && entities.length <= 6, `got ${entities.length}`);
    const visible = decode(text.replace(/<script[\s\S]*?<\/script>/g, ''));
    for (const e of entities) {
      check(`${path} FAQ question visible`, visible.includes(e.name), e.name);
      check(
        `${path} FAQ answer visible`,
        visible.includes(e.acceptedAnswer?.text ?? ''),
        (e.acceptedAnswer?.text ?? '').slice(0, 60),
      );
    }
  }
}

// --- article section (v1.29.0): list links + Article structured data ---
for (const lang of ['ja', 'zh', 'en']) {
  const { status, text } = await get(`/${lang}/articles`);
  check(`/${lang}/articles 200`, status === 200);
  const detailLinks = new Set(
    [...text.matchAll(new RegExp(`href="/${lang}/articles/([a-z0-9-]+)"`, 'g'))].map((m) => m[1]),
  );
  check(`/${lang}/articles links 8 articles`, detailLinks.size === 8, `got ${detailLinks.size}`);
  check(
    `/${lang}/articles all in sitemap`,
    [...detailLinks].every((slug) => locs.some((u) => pathOf(u) === `/${lang}/articles/${slug}`)),
  );
}
for (const path of [
  '/zh/articles/postpartum-three-deadlines',
  '/ja/articles/handbook-chinese-edition-jiandang',
  '/en/articles/childbirth-500k-enough',
]) {
  const { status, text } = await get(path);
  check(`${path} 200 (article sample)`, status === 200);
  const blocks = jsonLdBlocks(text);
  check(`${path} all JSON-LD parses`, blocks.every((b) => b !== null), `${blocks.length} blocks`);
  const byType = Object.fromEntries(blocks.filter(Boolean).map((b) => [b['@type'], b]));
  const article = byType.Article;
  check(`${path} Article present`, !!article);
  if (article) {
    const visible = decode(text.replace(/<script[\s\S]*?<\/script>/g, ''));
    check(`${path} Article headline visible`, !!article.headline && visible.includes(article.headline));
    check(
      `${path} Article url = self`,
      !!article.url && pathOf(article.url) === path,
      `url=${article.url}`,
    );
  }
  const crumbs = byType.BreadcrumbList;
  check(`${path} BreadcrumbList present`, !!crumbs);
  if (crumbs) {
    const items = crumbs.itemListElement ?? [];
    check(`${path} breadcrumb 3 levels`, items.length === 3, `got ${items.length}`);
    check(
      `${path} breadcrumb last = self`,
      items.length > 0 && pathOf(items[items.length - 1].item) === path,
    );
  }
}

console.log(failures === 0 ? '✓ SEO audit all green' : `✗ SEO audit failures: ${failures}`);
process.exit(failures === 0 ? 0 : 1);
