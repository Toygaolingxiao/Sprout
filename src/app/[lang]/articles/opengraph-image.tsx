import { makeOgImage, OG_SIZE, type OgLang } from '@/lib/og';
import { isLocale, t, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'zh' }, { lang: 'en' }];
}

export const alt = 'Sprout 記事';
export const size = OG_SIZE;
export const contentType = 'image/png';

const SUBTITLE: Record<Locale, string> = {
  ja: '妊娠・出産・育児の手続き・お金・体調',
  zh: '怀孕·分娩·育儿的手续·费用·身体状况',
  en: 'Procedures, costs and health, pregnancy to childcare',
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return makeOgImage(t(locale, 'content.articlesTitle'), SUBTITLE[locale], locale as OgLang);
}

export const dynamicParams = false;
