import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { LOCALES, OG_LOCALE, localePath, type Locale } from '@/lib/i18n';

/**
 * OG/Twitter image alt by page kind and locale. The file-convention
 * `export const alt` in each opengraph-image.tsx is a single static string
 * (Japanese), so pageMetadata passes explicit `images` with a localized alt
 * pointing at the same prerendered image route; Next then skips the
 * file-convention alt (mergeStaticMetadata only applies file metadata when
 * the page metadata has no `images` of its own). Using
 * generateImageMetadata instead would localize the alt too, but in this
 * Next version it drops build-time prerendering of the image routes
 * (verified with a minimal build, 2026-12-27), so explicit images win.
 * Every path passed to pageMetadata must have opengraph-image.tsx and
 * twitter-image.tsx in its segment (settings/snapshot included).
 */
const OG_IMAGE_ALT: Record<'checklist' | 'topic' | 'article' | 'month', Record<Locale, string>> = {
  checklist: { ja: 'Sprout チェックリスト', zh: 'Sprout 清单', en: 'Sprout checklist' },
  topic: { ja: 'Sprout テーマ別ガイド', zh: 'Sprout 主题指南', en: 'Sprout topic guide' },
  article: { ja: 'Sprout 記事', zh: 'Sprout 文章', en: 'Sprout article' },
  month: { ja: 'Sprout 月別ガイド', zh: 'Sprout 按月指南', en: 'Sprout month-by-month guide' },
};

function ogImageAlt(lang: Locale, path: string): string {
  const kind = path.startsWith('/topics')
    ? 'topic'
    : path.startsWith('/articles')
      ? 'article'
      : path.startsWith('/months')
        ? 'month'
        : 'checklist';
  return OG_IMAGE_ALT[kind][lang];
}

/**
 * Per-locale metadata with canonical + hreflang alternates.
 * `path` is the locale-less path ('/months/pregnancy-8', '/' for home).
 * `type` is 'website' except article pages, which pass 'article' with the
 * article's published/updated dates for og:article:* tags.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  keywords,
  noIndex,
  type = 'website',
  publishedTime,
  modifiedTime,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = `${SITE_URL}${localePath(lang, path)}`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l === 'zh' ? 'zh-CN' : l] = `${SITE_URL}${localePath(l, path)}`;
  }
  languages['x-default'] = `${SITE_URL}${localePath('ja', path)}`;
  const alt = ogImageAlt(lang, path);
  return {
    title,
    description,
    keywords,
    alternates: noIndex ? { canonical: url } : { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      type,
      locale: OG_LOCALE[lang],
      siteName: 'Sprout',
      images: [{ url: `${url}/opengraph-image`, width: 1200, height: 630, alt, type: 'image/png' }],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: `${url}/twitter-image`, alt }],
    },
    robots: noIndex ? { index: false } : undefined,
  };
}
