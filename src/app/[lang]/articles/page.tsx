import type { Metadata } from 'next';
import { ARTICLES } from '@/lib/articles';
import { ArticleRows, sortedArticleSummaries } from '@/components/content/article-list';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { PageIllustration } from '@/components/content/page-illustration';
import { ARTICLES_INDEX_ILLUSTRATION } from '@/lib/illustrations';
import { pageMetadata } from '@/lib/seo';
import { isLocale, t, type Locale } from '@/lib/i18n';

const KEYWORDS: Record<Locale, string[]> = {
  ja: ['妊娠 記事', '出産 手続き', '育児 ガイド', 'Sprout'],
  zh: ['怀孕 文章', '分娩 手续', '育儿 指南', 'Sprout'],
  en: ['pregnancy articles', 'childbirth procedures', 'childcare guide', 'Sprout'],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({
    lang: locale,
    path: '/articles',
    title: `${t(locale, 'content.articlesTitle')} | Sprout`,
    description: t(locale, 'content.articlesDesc'),
    keywords: KEYWORDS[locale],
  });
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const articles = sortedArticleSummaries(ARTICLES, locale);

  return (
    <div className="contents">
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'content.articlesTitle'), path: '/articles' },
        ]}
      />
      <div className="journal-rule mt-6">
        <h1 className="text-[clamp(28px,5vw,44px)] font-normal leading-[1.2]">
          {t(locale, 'content.articlesTitle')}
        </h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">
          {t(locale, 'content.articlesDesc')}
        </p>
      </div>
      <PageIllustration illustration={ARTICLES_INDEX_ILLUSTRATION} locale={locale} className="mt-6" variant="banner" />
      <div className="mt-8">
        <ArticleRows lang={locale} articles={articles} showThumbnails />
      </div>
    </div>
  );
}
