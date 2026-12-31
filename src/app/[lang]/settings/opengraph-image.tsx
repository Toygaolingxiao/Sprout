import { makeOgImage, OG_SIZE } from '@/lib/og';
import { TOTAL_ITEMS } from '@/lib/total-items';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

// Static fallback only; the localized alt comes from pageMetadata's
// explicit images (src/lib/seo.ts), which overrides this file convention.
export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

// Settings/snapshot are noindex personal pages; the card is the generic
// home card so summary_large_image never points at a missing image.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === 'zh') return makeOgImage('能为她做什么，这里都列好了', `共${TOTAL_ITEMS}条，勾选存在你的手机里`, 'zh');
  if (lang === 'en') return makeOgImage('What you can do for her, all in one list', `${TOTAL_ITEMS} items, progress stays on your phone`, 'en');
  return makeOgImage('妊活・妊娠・産後・育児チェックリスト', '彼女のために、あなたがやること。');
}
