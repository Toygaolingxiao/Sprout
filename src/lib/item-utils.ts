/** Client-safe helpers (no template data import, keeps bundles small). */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout-rose.vercel.app'
).replace(/\/$/, '');

/** Anchor id for a single checklist item, e.g. #item-pregnancy-34 */
export function itemAnchorId(templateId: string): string {
  return `item-${templateId}`;
}

/** Canonical locale-less path of the stage page containing an item. */
export function stagePathForItem(item: { id: string; stage_id: string }): string {
  return `/checklists/${item.stage_id}#${itemAnchorId(item.id)}`;
}

/** Due-date (YYYY-MM-DD) + days_offset -> concrete date string (YYYY-MM-DD). */
export function dateForOffset(dueDate: string, daysOffset: number): string {
  const [y, m, d] = dueDate.split('-').map(Number);
  if (!y || !m || !d) return '';
  const date = new Date(y, m - 1, d + daysOffset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
