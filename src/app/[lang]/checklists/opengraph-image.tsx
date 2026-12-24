import { makeOgImage, OG_SIZE } from '@/lib/og';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === 'zh') return makeOgImage('清单', '备孕到育儿共181条', 'zh');
  if (lang === 'en') return makeOgImage('Having a baby in Japan? Everything to file, by month', '181 items, progress stays on your phone', 'en');
  return makeOgImage('チェックリスト一覧', '妊活から育児まで181項目');
}
