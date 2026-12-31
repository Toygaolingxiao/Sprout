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
  if (lang === 'zh') return makeOgImage('清单', `备孕到育儿共${TOTAL_ITEMS}条`, 'zh');
  if (lang === 'en') return makeOgImage('Pregnancy and birth paperwork in Japan, by month', `${TOTAL_ITEMS} items, progress stays on your phone`, 'en');
  return makeOgImage('チェックリスト一覧', `妊活から育児まで${TOTAL_ITEMS}項目`);
}
