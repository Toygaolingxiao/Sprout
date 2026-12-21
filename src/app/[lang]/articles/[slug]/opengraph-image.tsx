import { makeOgImage, OG_SIZE, type OgLang } from '@/lib/og';
import { ARTICLES, ARTICLE_MAP } from '@/lib/articles';
import { isLocale, LOCALES, t, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => ARTICLES.map((article) => ({ lang, slug: article.slug })));
}

export const alt = 'Sprout 記事';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const article = ARTICLE_MAP[slug];
  if (!article) {
    return makeOgImage(t(locale, 'content.articlesTitle'), 'Sprout', locale as OgLang);
  }
  return makeOgImage(
    article.locales[locale].title,
    `${t(locale, 'content.articlesTitle')} | ${article.publishedAt}`,
    locale as OgLang,
  );
}

export const dynamicParams = false;
