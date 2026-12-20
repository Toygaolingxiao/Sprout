import { makeOgImage, OG_SIZE } from '@/lib/og';
import { MONTHS, MONTH_MAP, templatesForMonth } from '@/lib/content';
import { isLocale, t, type Locale, type TranslationKey } from '@/lib/i18n';

export function generateStaticParams() {
  return ['ja', 'zh', 'en'].flatMap((lang) => MONTHS.map((m) => ({ lang, month: m.slug })));
}

export const alt = 'Sprout 月別ガイド';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string; month: string }> }) {
  const { lang, month } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = MONTH_MAP[month];
  if (!def) return makeOgImage('妊娠月数別ガイド', '今やることが分かるチェックリスト');
  const count = templatesForMonth(def.slug).length;
  const label = t(locale, `month.${def.slug}` as TranslationKey);
  if (locale === 'ja') return makeOgImage(`${def.labelJa}にやること`, `${def.weeksJa}・${count}項目チェックリスト`, 'ja');
  if (locale === 'zh') return makeOgImage(`${label}要做的事`, `${def.weeksZh}・${count}项清单`, 'zh');
  return makeOgImage(`${label}: what to do`, `${def.weeksEn} - ${count} items, no sign-up`, 'en');
}

export const dynamicParams = false;
