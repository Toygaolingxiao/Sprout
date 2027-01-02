import { SITE_URL, stagePathForItem } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n/shared';
import { translateTaskField } from '@/lib/i18n/task-translations';
import type { TemplateItem } from '@/data/seed/templates';

/** ItemList structured data for checklist pages (SEO), locale-aware. */
export function ItemListJsonLd({
  lang,
  name,
  path,
  items,
}: {
  lang: Locale;
  name: string;
  path: string;
  items: TemplateItem[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    inLanguage: lang === 'zh' ? 'zh-CN' : lang,
    url: `${SITE_URL}${localePath(lang, path)}`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: translateTaskField(lang, item.stage_id, item.title, 'title', undefined, item.sort_order),
      url: `${SITE_URL}${localePath(lang, stagePathForItem(item))}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** ItemList for index pages whose entries are links, not checklist rows. */
export function LinkListJsonLd({
  lang,
  name,
  path,
  items,
}: {
  lang: Locale;
  name: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    inLanguage: lang === 'zh' ? 'zh-CN' : lang,
    url: `${SITE_URL}${localePath(lang, path)}`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}${localePath(lang, item.path)}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** FAQPage structured data; entries must mirror visible page text. */
export function FaqJsonLd({ entries }: { entries: { question: string; answer: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((e) => ({
      '@type': 'Question',
      name: e.question,
      acceptedAnswer: { '@type': 'Answer', text: e.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** BreadcrumbList structured data; trail must mirror the visible breadcrumb. */
export function BreadcrumbJsonLd({
  lang,
  trail,
}: {
  lang: Locale;
  trail: { name: string; path: string }[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${localePath(lang, item.path)}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Home entity signals: WebSite + Organization. No invented claims. */
export function HomeJsonLd({
  lang,
  name,
  description,
}: {
  lang: Locale;
  name: string;
  description: string;
}) {
  const url = `${SITE_URL}${localePath(lang, '/')}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name,
        url,
        description,
        inLanguage: lang === 'zh' ? 'zh-CN' : lang,
        publisher: { '@id': `${SITE_URL}#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}#organization`,
        name: 'Sprout',
        url: SITE_URL,
        logo: `${SITE_URL}/icons/icon-192.png`,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Article structured data for /articles/[slug]; fields mirror visible text. */
export function ArticleJsonLd({
  lang,
  path,
  headline,
  description,
  datePublished,
  dateModified,
}: {
  lang: Locale;
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = `${SITE_URL}${localePath(lang, path)}`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified,
    inLanguage: lang === 'zh' ? 'zh-CN' : lang,
    author: { '@type': 'Organization', name: 'Sprout', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Sprout', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
