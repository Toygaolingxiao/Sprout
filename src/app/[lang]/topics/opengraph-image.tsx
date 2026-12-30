import { makeOgImage, OG_SIZE } from '@/lib/og';
import { isLocale, LOCALES, t } from '@/lib/i18n';

export const size = OG_SIZE;
export const alt = 'Sprout テーマ別ガイド';
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map(lang => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : 'ja';
  return makeOgImage(t(locale, 'content.topicsIndexTitle'), t(locale, 'content.coverTopLeft'), locale);
}
