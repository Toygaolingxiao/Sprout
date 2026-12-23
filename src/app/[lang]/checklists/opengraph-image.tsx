import { makeOgImage, OG_SIZE } from '@/lib/og';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== 'ja') return makeOgImage('Pregnancy & baby checklists', '181 items - no sign-up, progress on your device');
  return makeOgImage('チェックリスト一覧', '妊活から育児まで181項目・登録不要');
}
