/** Client-safe helpers (no template data import, keeps bundles small). */

/** Canonical origin. Fallback is the production domain (not the Vercel
 * preview domain) so a lost env var cannot drift canonical/hreflang/sitemap
 * to the wrong host. Local dev only uses it for absolute SEO URLs. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout.sommeatlas.com'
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

/**
 * Pure date-component arithmetic (YYYY-MM-DD in, YYYY-MM-DD out).
 * All math goes through Date.UTC and UTC getters, so results never depend
 * on the viewer's timezone — the JST bug that wiped saved progress came
 * from mixing local-midnight parsing with UTC formatting.
 */
export function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1) return false;
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}

function formatUtcDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Add days to a YYYY-MM-DD date using pure components. '' if invalid. */
export function addDaysToDate(dateStr: string, days: number): string {
  if (!isValidDateString(dateStr)) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  return formatUtcDate(new Date(Date.UTC(y, m - 1, d + days)));
}

/**
 * Add whole years, clamping Feb 29 to Feb 28 in non-leap years
 * (the corresponding-day rule for multi-year claim windows).
 */
export function addYearsToDate(dateStr: string, years: number): string {
  if (!isValidDateString(dateStr)) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const targetYear = y + years;
  const leap = targetYear % 4 === 0 && (targetYear % 100 !== 0 || targetYear % 400 === 0);
  const day = m === 2 && d === 29 && !leap ? 28 : d;
  return formatUtcDate(new Date(Date.UTC(targetYear, m - 1, day)));
}

/** Today's date in the viewer's local timezone, as YYYY-MM-DD. */
export function todayLocalDateString(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
