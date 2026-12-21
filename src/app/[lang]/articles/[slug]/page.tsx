import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ARTICLES, ARTICLE_MAP } from '@/lib/articles';
import {
  ArticleRows,
  formatArticleDate,
  sortedArticleSummaries,
} from '@/components/content/article-list';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { RelatedTopics } from '@/components/content/related-topics';
import { ShareButtons } from '@/components/content/share-buttons';
import { ArticleJsonLd } from '@/components/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale } from '@/lib/i18n';

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => ARTICLES.map((article) => ({ lang, slug: article.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const article = ARTICLE_MAP[slug];
  if (!article) return {};
  const copy = article.locales[locale];
  return pageMetadata({
    lang: locale,
    path: `/articles/${article.slug}`,
    title: `${copy.title} | Sprout`,
    description: copy.description,
    keywords: copy.keywords,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const article = ARTICLE_MAP[slug];
  if (!article) notFound();
  const copy = article.locales[locale];
  const moreArticles = sortedArticleSummaries(
    ARTICLES.filter((a) => a.slug !== article.slug),
    locale,
  );

  return (
    <div className="contents">
      <ArticleJsonLd
        lang={locale}
        path={`/articles/${article.slug}`}
        headline={copy.title}
        description={copy.description}
        datePublished={article.publishedAt}
        dateModified={article.updatedAt}
      />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'content.articlesTitle'), path: '/articles' },
          { name: copy.title, path: `/articles/${article.slug}` },
        ]}
      />
      <article className="mt-6 border-t-2 border-foreground/80 pt-4">
        <p className="eyebrow">Articles</p>
        <h1 className="mt-1.5 text-[28px] font-extrabold leading-tight tracking-tight [word-break:keep-all] [line-break:strict]">
          {copy.title}
        </h1>
        <p className="num mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>
            {t(locale, 'content.articlePublished')}{' '}
            <time dateTime={article.publishedAt}>
              {formatArticleDate(locale, article.publishedAt)}
            </time>
          </span>
          {article.updatedAt !== article.publishedAt && (
            <span>
              {t(locale, 'content.articleUpdated')}{' '}
              <time dateTime={article.updatedAt}>
                {formatArticleDate(locale, article.updatedAt)}
              </time>
            </span>
          )}
        </p>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.9] text-muted-foreground">
          {copy.description}
        </p>

        {copy.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-bold leading-snug tracking-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-3 max-w-2xl text-[15px] leading-[1.9]">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-[15px] leading-[1.85]">
                {section.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {copy.sources.length > 0 && (
          <section className="mt-10">
            <h2 className="border-b border-border pb-2 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
              {t(locale, 'content.articleSources')}
            </h2>
            <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-muted-foreground">
              {copy.sources.map((source, i) => (
                <li key={i}>
                  {/^https?:\/\//.test(source) ? (
                    <a
                      href={source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all underline decoration-border underline-offset-4 hover:text-foreground"
                    >
                      {source}
                    </a>
                  ) : (
                    source
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
          {t(locale, 'content.disclaimer')}
        </p>
        <div className="mt-5">
          <ShareButtons path={`/articles/${article.slug}`} title={copy.title} />
        </div>
      </article>

      <RelatedTopics lang={locale} slugs={article.relatedTopics} />

      {moreArticles.length > 0 && (
        <nav aria-label={t(locale, 'content.moreArticles')} className="mt-10">
          <h2 className="border-b border-border pb-2 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
            {t(locale, 'content.moreArticles')}
          </h2>
          <ArticleRows lang={locale} articles={moreArticles} />
        </nav>
      )}
    </div>
  );
}
