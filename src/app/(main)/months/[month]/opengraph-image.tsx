import { makeOgImage, OG_SIZE } from '@/lib/og';
import { MONTHS, MONTH_MAP, templatesForMonth } from '@/lib/content';

export function generateStaticParams() {
  return MONTHS.map((m) => ({ month: m.slug }));
}

export const alt = 'Sprout 月別ガイド';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ month: string }> }) {
  const { month } = await params;
  const def = MONTH_MAP[month];
  if (!def) return makeOgImage('妊娠月数別ガイド', '今やることが分かるチェックリスト');
  const count = templatesForMonth(def.slug).length;
  return makeOgImage(`${def.labelJa}にやること`, `${def.weeksJa}・${count}項目チェックリスト`);
}

export const dynamicParams = false;
