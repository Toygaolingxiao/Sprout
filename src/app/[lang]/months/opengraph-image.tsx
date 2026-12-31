import { makeOgImage, OG_SIZE } from '@/lib/og';
import { TOTAL_ITEMS } from '@/lib/total-items';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === 'zh') return makeOgImage('按月指南', '怀孕1到10个月、产后1个月，现在该做什么', 'zh');
  if (lang === 'en') return makeOgImage('Pregnancy and birth paperwork in Japan, by month', `${TOTAL_ITEMS} items, progress stays on your phone`, 'en');
  return makeOgImage('妊娠月数別ガイド', '妊娠1〜10ヶ月・産後1ヶ月、今やることがわかる');
}
