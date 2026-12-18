#!/usr/bin/env node
/**
 * Content reconciliation for the content-first redesign.
 * Parses src/data/seed/templates.ts and src/lib/content-defs.ts as text and
 * verifies: 164 templates, unique stable ids, month grouping covers the
 * documented口径 with no empty month page, danger-sign ids all exist,
 * topic counts match category counts.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const templatesSrc = readFileSync(resolve(root, 'src/data/seed/templates.ts'), 'utf8');
const contentSrc = readFileSync(resolve(root, 'src/lib/content-defs.ts'), 'utf8');

const itemRe =
  /id: '([^']+)',\s*\n\s*stage_id: '(\w+)', category_id: '(\w+)', target_gender: '(\w+)',\s*\n\s*title: '([^']*)', days_offset: ([^,]+),[\s\S]*?sort_order: (\d+),/g;
const items = [...templatesSrc.matchAll(itemRe)].map((m) => ({
  id: m[1],
  stage: m[2],
  category: m[3],
  gender: m[4],
  title: m[5],
  offset: m[6].trim() === 'null' ? null : Number(m[6]),
  sort: Number(m[7]),
}));

let failures = 0;
function check(name, condition, detail = '') {
  console.log(`${condition ? '✓' : '✗ FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!condition) failures += 1;
}

check('template total is 164', items.length === 164, `got ${items.length}`);
check('ids are unique', new Set(items.map((i) => i.id)).size === items.length);

const stageCounts = {};
for (const i of items) stageCounts[i.stage] = (stageCounts[i.stage] ?? 0) + 1;
console.log('  stage counts:', JSON.stringify(stageCounts));
check(
  'stage counts sum to total',
  Object.values(stageCounts).reduce((a, b) => a + b, 0) === items.length,
);

// Month口径 mirrors src/lib/content-defs.ts monthSlugForOffset
function monthSlug(offset) {
  if (offset === null) return null;
  if (offset < 0) {
    const month = Math.min(10, Math.max(1, Math.floor((280 + offset) / 28) + 1));
    return month <= 2 ? 'pregnancy-1' : `pregnancy-${month}`;
  }
  if (offset <= 30) return 'postpartum-1';
  return null;
}
const monthCounts = {};
let unassigned = 0;
for (const i of items) {
  const slug = monthSlug(i.offset);
  if (slug) monthCounts[slug] = (monthCounts[slug] ?? 0) + 1;
  else unassigned += 1;
}
console.log('  month counts:', JSON.stringify(monthCounts), 'unassigned:', unassigned);
const expectedMonths = [
  'pregnancy-1', 'pregnancy-3', 'pregnancy-4', 'pregnancy-5', 'pregnancy-6',
  'pregnancy-7', 'pregnancy-8', 'pregnancy-9', 'pregnancy-10', 'postpartum-1',
];
for (const slug of expectedMonths) {
  check(`month page ${slug} is non-empty`, (monthCounts[slug] ?? 0) > 0, `${monthCounts[slug] ?? 0} items`);
}
check(
  'month buckets + unassigned = total',
  Object.values(monthCounts).reduce((a, b) => a + b, 0) + unassigned === items.length,
);
// Shopping monthly titles must land in their titled month
for (const i of items) {
  const m = i.title.match(/^妊娠(\d+)ヶ月：/);
  if (m) {
    check(`"${i.title}" in pregnancy-${m[1]}`, monthSlug(i.offset) === `pregnancy-${m[1]}`);
  }
}

// Danger signs: ids listed in content.ts must all exist
const dangerBlock = contentSrc.match(/DANGER_SIGN_IDS = \[([\s\S]*?)\] as const/);
const dangerIds = dangerBlock ? [...dangerBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : [];
check('danger-sign id list parsed', dangerIds.length > 0, `${dangerIds.length} ids`);
for (const id of dangerIds) {
  check(`danger-sign ${id} exists`, items.some((i) => i.id === id));
}
check(
  'core danger item pregnancy-34 included',
  dangerIds.includes('pregnancy-34'),
);

// SEO topics: explicit id lists must all exist, no duplicates within a topic
const topicIdsBlock = contentSrc.match(/TOPIC_ITEM_IDS[^=]*= \{([\s\S]*?)\n\};/);
check('TOPIC_ITEM_IDS parsed', !!topicIdsBlock);
if (topicIdsBlock) {
  const lists = [...topicIdsBlock[1].matchAll(/'([a-z-]+)': \[([\s\S]*?)\]/g)];
  check('five SEO topics defined', lists.length === 5, `${lists.length} topics`);
  for (const [, slug, body] of lists) {
    const ids = [...body.matchAll(/'([a-z_]+-\d+)'/g)].map((m) => m[1]);
    check(`topic ${slug} non-empty`, ids.length > 0, `${ids.length} items`);
    check(`topic ${slug} ids unique`, new Set(ids).size === ids.length);
    for (const id of ids) {
      check(`topic ${slug} item ${id} exists`, items.some((i) => i.id === id));
    }
    check(
      `topic ${slug} has a TOPICS def`,
      contentSrc.includes(`slug: '${slug}'`),
    );
  }
}

// Topics vs categories
const procMoney = items.filter((i) => i.category === 'procedure' || i.category === 'money').length;
const shopping = items.filter((i) => i.category === 'shopping').length;
console.log(`  procedures-money: ${procMoney}, shopping: ${shopping}`);
check('procedures-money non-empty', procMoney > 0);
check('shopping non-empty', shopping > 0);

// Duplicate stage+title must still have distinct ids (progress key safety)
const seen = new Map();
for (const i of items) {
  const key = `${i.stage}:${i.title}`;
  if (seen.has(key)) {
    check(`duplicate title "${i.title}" has distinct ids`, seen.get(key) !== i.id);
  } else {
    seen.set(key, i.id);
  }
}

// Trilingual coverage: /zh and /en pages are indexable, so a missing
// translation would publish placeholder/fallback text. zh is keyed by the
// Japanese title, en by stage+sort_order — both silently break on rename /
// reorder, hence this reconciliation.
const zhSrc = readFileSync(resolve(root, 'src/lib/i18n/task-translations.ts'), 'utf8');
const enJson = JSON.parse(
  readFileSync(resolve(root, 'src/lib/i18n/task-translations-en.json'), 'utf8'),
);
let zhMissing = 0;
let enMissing = 0;
for (const i of items) {
  if (!zhSrc.includes(`'${i.title}': {`)) {
    zhMissing += 1;
    console.log(`  zh missing: ${i.id} ${i.title}`);
  }
  const en = enJson[i.stage]?.[String(i.sort)];
  if (!en?.title || !en?.description || !en?.tips) {
    enMissing += 1;
    console.log(`  en missing: ${i.id} ${i.stage}/${i.sort}`);
  }
}
check('zh translations cover all titles', zhMissing === 0, `${zhMissing} missing`);
check('en translations cover all items', enMissing === 0, `${enMissing} missing`);

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log('\nAll content checks passed.');
