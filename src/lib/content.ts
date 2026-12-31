import { CHECKLIST_TEMPLATES, type TemplateItem } from '@/data/seed/templates';
import {
  MONTHS,
  TOPICS,
  DANGER_SIGN_IDS,
  TOPIC_ITEM_IDS,
  monthSlugForOffset,
  type TopicSlug,
} from '@/lib/content-defs';

export {
  MONTHS,
  MONTH_MAP,
  TOPICS,
  TOPIC_MAP,
  RELATED_TOPICS,
  MONTH_RELATED_TOPICS,
  DANGER_SIGN_IDS,
  TOPIC_ITEM_IDS,
  monthSlugForOffset,
  currentMonthSlug,
  weekWindow,
  gestationalWeek,
  type MonthDef,
  type TopicDef,
  type TopicSlug,
} from '@/lib/content-defs';
import type { LifeStage } from '@/types';
import { DEADLINES } from '@/lib/deadlines';
import { sourceLineFor } from '@/data/seed/sources';

/**
 * Content-first grouping logic.
 *
 * Month口径 (grill-yourself で検証済み):
 * - 出産予定日 = 妊娠40週0日 = 最終月経から280日。妊娠週数(日) = 280 + days_offset。
 * - 妊娠Nヶ月 = (N-1)*28日 〜 N*28-1日（1ヶ月=0〜3週、2ヶ月=4〜7週、…、10ヶ月=36〜39週）。
 *   既存の月別買い物テンプレート（妊娠3ヶ月=-210=10週、妊娠8ヶ月=-70=30週 等）と一致する。
 * - 妊娠1ヶ月（0〜3週）は気づく前の期間で該当テンプレートが0件のため、
 *   空ページを作らず「妊娠1〜2ヶ月」として1ページにまとめる（slug は pregnancy-1）。
 * - 産後1ヶ月 = 出産日〜30日。31日以降と days_offset=null（妊活など時期指定なし）は
 *   月別ページには入れず、ステージページで全件をカバーする。
 */

export { SITE_URL, itemAnchorId, stagePathForItem, dateForOffset } from '@/lib/item-utils';


export function templatesForMonth(slug: string): TemplateItem[] {
  return CHECKLIST_TEMPLATES.filter((t) => monthSlugForOffset(t.days_offset) === slug).sort(
    (a, b) => (a.days_offset ?? 0) - (b.days_offset ?? 0) || a.sort_order - b.sort_order,
  );
}

export function templatesForStage(stageId: LifeStage): TemplateItem[] {
  return CHECKLIST_TEMPLATES.filter((t) => t.stage_id === stageId).sort(
    (a, b) => a.sort_order - b.sort_order,
  );
}

/**
 * 「为她做的事」: strictly the husband's own tasks (target_gender === 'male').
 * 'both' items are deliberately excluded here — the gender filter's
 * "for men" view already covers male+both; this list is only his jobs.
 * Ordered by stage, then the stage's own sort order.
 */
export function templatesForHer(): TemplateItem[] {
  const stageOrder = new Map(STAGES.map((s, i) => [s.id, i]));
  return CHECKLIST_TEMPLATES.filter((t) => t.target_gender === 'male').sort(
    (a, b) =>
      (stageOrder.get(a.stage_id) ?? 0) - (stageOrder.get(b.stage_id) ?? 0) ||
      a.sort_order - b.sort_order,
  );
}

function byOffsetThenSort(a: TemplateItem, b: TemplateItem): number {
  const ao = a.days_offset ?? Number.NEGATIVE_INFINITY;
  const bo = b.days_offset ?? Number.NEGATIVE_INFINITY;
  return ao - bo || a.sort_order - b.sort_order;
}

export function templatesForTopic(slug: TopicSlug): TemplateItem[] {
  if (slug === 'danger-signs') {
    const byId = new Map(CHECKLIST_TEMPLATES.map((t) => [t.id, t]));
    return DANGER_SIGN_IDS.map((id) => byId.get(id)).filter(
      (t): t is TemplateItem => t !== undefined,
    );
  }
  const idList = TOPIC_ITEM_IDS[slug];
  if (idList) {
    const byId = new Map(CHECKLIST_TEMPLATES.map((t) => [t.id, t]));
    return idList
      .map((id) => byId.get(id))
      .filter((t): t is TemplateItem => t !== undefined);
  }
  if (slug === 'procedures-money') {
    return CHECKLIST_TEMPLATES.filter(
      (t) => t.category_id === 'procedure' || t.category_id === 'money',
    ).sort(byOffsetThenSort);
  }
  return CHECKLIST_TEMPLATES.filter((t) => t.category_id === 'shopping').sort(byOffsetThenSort);
}



import { translateTaskField } from '@/lib/i18n/task-translations';
import type { Locale } from '@/lib/i18n';
import { STAGES } from '@/data/seed/stages';

/** Item shape rendered by the client checklist (pre-localized server-side so
 *  the trilingual task dictionaries stay out of the client bundle). */
export interface DisplayItem {
  id: string;
  stage_id: TemplateItem['stage_id'];
  category_id: TemplateItem['category_id'];
  target_gender: TemplateItem['target_gender'];
  title: string;
  description: string | null;
  tips: string | null;
  /** Localized source line, when the item has one outside its tips text. */
  source: string | null;
  days_offset: number | null;
}

export function localizeItems(items: TemplateItem[], lang: Locale): DisplayItem[] {
  return items.map((item) => ({
    id: item.id,
    stage_id: item.stage_id,
    category_id: item.category_id,
    target_gender: item.target_gender,
    title: translateTaskField(lang, item.stage_id, item.title, 'title', undefined, item.sort_order),
    description: item.description
      ? translateTaskField(lang, item.stage_id, item.title, 'description', item.description, item.sort_order)
      : null,
    tips: item.tips
      ? translateTaskField(lang, item.stage_id, item.title, 'tips', item.tips, item.sort_order)
      : null,
    source: sourceLineFor(item.id, lang),
    days_offset: item.days_offset ?? null,
  }));
}

/** Ids/counts for index pages, computed server-side (no template data in client).
 *  `lang` only localizes the home page's this-week item titles. */
export function contentIndexProps(lang: Locale = 'ja') {
  const stageIds: Record<string, string[]> = {};
  for (const stage of STAGES) {
    stageIds[stage.id] = templatesForStage(stage.id).map((i) => i.id);
  }
  const monthIds: Record<string, string[]> = {};
  for (const month of MONTHS) {
    monthIds[month.slug] = templatesForMonth(month.slug).map((i) => i.id);
  }
  const topicCounts: Record<string, number> = {};
  for (const topic of TOPICS) {
    topicCounts[topic.slug] = templatesForTopic(topic.slug).length;
  }
  // Home 「今週やること」: the due date lives only in localStorage, so the
  // server ships lightweight (id/stage/title/offset) rows for every dated
  // item in the plausible window and the client picks this week's cohort.
  // Titles only — descriptions/tips stay on the month/topic pages.
  const weekItems = CHECKLIST_TEMPLATES.filter(
    (t) => t.days_offset != null && t.days_offset >= -280 && t.days_offset <= 365,
  )
    .sort(byOffsetThenSort)
    .map((item) => ({
      id: item.id,
      stage_id: item.stage_id,
      category_id: item.category_id,
      title: translateTaskField(lang, item.stage_id, item.title, 'title', undefined, item.sort_order),
      days_offset: item.days_offset as number,
    }));
  return { total: CHECKLIST_TEMPLATES.length, stageIds, monthIds, topicCounts, weekItems };
}
export type ContentIndexProps = ReturnType<typeof contentIndexProps>;


/** Localized titles/stages for the hard-deadline items (calendar export UI). */
export function deadlineItemProps(lang: Locale) {
  const byId = new Map(CHECKLIST_TEMPLATES.map((t) => [t.id, t]));
  return DEADLINES.map((def) => byId.get(def.itemId))
    .filter((t): t is TemplateItem => t !== undefined)
    .map((item) => ({
      id: item.id,
      stage_id: item.stage_id,
      category_id: item.category_id,
      title: translateTaskField(lang, item.stage_id, item.title, 'title', undefined, item.sort_order),
    }));
}
export type DeadlineItemProp = ReturnType<typeof deadlineItemProps>[number];

/** All items (id/stage/title only) for the read-only snapshot view. */
export function snapshotItemProps(lang: Locale) {
  const stageOrder = new Map(STAGES.map((s, i) => [s.id, i]));
  return [...CHECKLIST_TEMPLATES]
    .sort(
      (a, b) =>
        (stageOrder.get(a.stage_id) ?? 0) - (stageOrder.get(b.stage_id) ?? 0) ||
        a.sort_order - b.sort_order,
    )
    .map((item) => ({
      id: item.id,
      stage_id: item.stage_id,
      category_id: item.category_id,
      title: translateTaskField(lang, item.stage_id, item.title, 'title', undefined, item.sort_order),
    }));
}
