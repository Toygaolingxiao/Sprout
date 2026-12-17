import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { LOCALES, OG_LOCALE, localePath, type Locale } from '@/lib/i18n';

/**
 * Per-locale metadata with canonical + hreflang alternates.
 * `path` is the locale-less path ('/months/pregnancy-8', '/' for home).
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  keywords,
  noIndex,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${localePath(lang, path)}`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l === 'zh' ? 'zh-CN' : l] = `${SITE_URL}${localePath(l, path)}`;
  }
  languages['x-default'] = `${SITE_URL}${localePath('ja', path)}`;
  return {
    title,
    description,
    keywords,
    alternates: noIndex ? { canonical: url } : { canonical: url, languages },
    openGraph: { title, description, url, type: 'website', locale: OG_LOCALE[lang], siteName: 'Sprout' },
    twitter: { card: 'summary_large_image', title, description },
    robots: noIndex ? { index: false } : undefined,
  };
}
