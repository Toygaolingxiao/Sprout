import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/lib/i18n/shared';
import type { Article } from '@/lib/articles';

/**
 * Slim per-locale article summary. Server pages assemble these from
 * src/lib/articles.ts so the full trilingual article bodies never enter a
 * client bundle (home-content receives summaries as props).
 */
export interface ArticleSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
}

/** Pick one locale's summary fields off a full article record. */
export function articleSummary(article: Article, lang: Locale): ArticleSummary {
  const copy = article.locales[lang];
  return {
    slug: article.slug,
    title: copy.title,
    description: copy.description,
    publishedAt: article.publishedAt,
  };
}

/** Summaries newest-first (publishedAt is an ISO date, so string order works). */
export function sortedArticleSummaries(articles: Article[], lang: Locale): ArticleSummary[] {
  return [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug))
    .map((article) => articleSummary(article, lang));
}

/** Format an ISO date (YYYY-MM-DD) or datetime for display in JST. */
export function formatArticleDate(lang: Locale, iso: string): string {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso);
  const date = new Date(dateOnly ? `${iso}T00:00:00+09:00` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Tokyo',
  }).format(date);
}

/**
 * Editorial article rows (date + title + description), shared by the
 * articles index, the home Articles section, and related/more lists.
 * Same hairline-row language as the home Topics index.
 */
export function ArticleRows({
  lang,
  articles,
  numbered = false,
}: {
  lang: Locale;
  articles: ArticleSummary[];
  numbered?: boolean;
}) {
  return (
    <ol>
      {articles.map((article, i) => (
        <li key={article.slug} className="border-b border-border">
          <Link
            href={localePath(lang, `/articles/${article.slug}`)}
            className="group flex items-baseline gap-4 py-4"
          >
            {numbered && (
              <span className="num text-xs font-bold text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <time
                dateTime={article.publishedAt}
                className="num block text-xs font-bold tracking-[0.14em] text-muted-foreground"
              >
                {formatArticleDate(lang, article.publishedAt)}
              </time>
              <span className="mt-1.5 block font-heading text-[19px] font-black leading-snug group-hover:underline group-hover:underline-offset-4">
                {article.title}
              </span>
              <span className="mt-1.5 block max-w-[65ch] text-[13px] leading-[1.85] text-muted-foreground">
                {article.description}
              </span>
            </span>
            <ArrowUpRight
              size={15}
              className="shrink-0 translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
