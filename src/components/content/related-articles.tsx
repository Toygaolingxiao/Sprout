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
      <h2 className="journal-rule text-xl font-normal">
        {heading}
      </h2>
      <ArticleRows lang={lang} articles={articles} />
    </nav>
  );
}
