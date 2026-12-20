import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { t, localePath, type Locale, type TranslationKey } from '@/lib/i18n';
import type { TopicSlug } from '@/lib/content-defs';

const HEADING: Record<Locale, string> = {
  ja: '関連するテーマ別ガイド',
  zh: '相关专题指南',
  en: 'Related topic guides',
};

/**
 * Curated related-topic links. Anchor text is each target page's own
 * search-word title; selection lives in RELATED_TOPICS / MONTH_RELATED_TOPICS.
 */
export function RelatedTopics({ lang, slugs }: { lang: Locale; slugs: TopicSlug[] }) {
  if (slugs.length === 0) return null;
  return (
    <nav aria-label={HEADING[lang]} className="mt-10">
      <h2 className="border-b border-border pb-2 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
        {HEADING[lang]}
      </h2>
      <ol>
        {slugs.map((slug, i) => (
          <li key={slug} className="border-b border-border">
            <Link
              href={localePath(lang, `/topics/${slug}`)}
              className="group flex min-h-11 items-baseline gap-4 py-3"
            >
              <span className="num text-xs font-bold text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-[15px] font-bold tracking-tight group-hover:underline group-hover:underline-offset-4">
                {t(lang, `topic.${slug}` as TranslationKey)}
              </span>
              <ArrowUpRight
                size={15}
                className="ml-auto shrink-0 translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
