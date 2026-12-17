import { makeOgImage, OG_SIZE } from '@/lib/og';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== 'ja') return makeOgImage('Pregnancy & baby checklists', '132 items - no sign-up, progress on your device');
  return makeOgImage('妊活・妊娠・産後・育児チェックリスト', '132項目・登録不要でそのままチェック');
}
