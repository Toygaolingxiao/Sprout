import { t, type Locale } from '@/lib/i18n';
import { ArticleRows, type ArticleSummary } from '@/components/content/article-list';

/**
 * Articles related to a topic guide (topic -> article internal links,
 * the reverse of an article's relatedTopics). Renders nothing when the
 * topic has no articles. Heading style mirrors RelatedTopics.
 */
export function RelatedArticles({
  lang,
  articles,
}: {
  lang: Locale;
  articles: ArticleSummary[];
}) {
  if (articles.length === 0) return null;
  const heading = t(lang, 'content.relatedArticles');
  return (
    <nav aria-label={heading} className="mt-10">
      <h2 className="border-t-2 border-foreground pt-4 text-xl font-black">
        {heading}
      </h2>
      <ArticleRows lang={lang} articles={articles} />
    </nav>
  );
}
