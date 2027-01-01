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
  if (lang === 'zh') return makeOgImage('为了她，你要做的事', `共${TOTAL_ITEMS}条，勾选存在你的手机里`, 'zh');
  if (lang === 'en') return makeOgImage('What you do for her', `${TOTAL_ITEMS} items, progress stays on your phone`, 'en');
  return makeOgImage('妊活・妊娠・産後・育児チェックリスト', '彼女のために、あなたがやること。');
}
