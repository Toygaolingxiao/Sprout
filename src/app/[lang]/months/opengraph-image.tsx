import { makeOgImage, OG_SIZE } from '@/lib/og';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== 'ja') return makeOgImage('Pregnancy & baby checklists', '164 items - no sign-up, progress on your device');
  return makeOgImage('妊娠月数別ガイド', '妊娠1〜10ヶ月・産後1ヶ月、今やることがわかる');
}
