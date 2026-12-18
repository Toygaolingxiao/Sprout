import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPICS, TOPIC_MAP, templatesForTopic, localizeItems, type TopicSlug } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthGuideCta } from '@/components/content/month-guide-cta';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale, type TranslationKey } from '@/lib/i18n';
import { ClipboardList, ShoppingCart, TriangleAlert } from 'lucide-react';

interface Props {
  params: Promise<{ lang: string; topic: string }>;
}

const TOPIC_ICONS: Record<TopicSlug, typeof TriangleAlert> = {
  'danger-signs': TriangleAlert,
  'procedures-money': ClipboardList,
  shopping: ShoppingCart,
};

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TOPICS.map((topic) => ({ lang, topic: topic.slug })));
}

export const dynamicParams = false;

const NOTE: Record<Locale, string> = {
  ja: '登録不要でそのままチェックできます。',
  zh: '无需注册即可勾选。',
  en: 'No sign-up needed to check items off.',
};
const ITEMS: Record<Locale, string> = { ja: '項目', zh: '项', en: 'items' };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return {};
  const items = templatesForTopic(def.slug);
  const label = t(locale, `topic.${def.slug}` as TranslationKey);
  const intro = locale === 'zh' ? def.introZh : locale === 'en' ? def.introEn : def.introJa;
  return pageMetadata({
    lang: locale,
    path: `/topics/${def.slug}`,
    title: locale === 'en' ? `${label} (${items.length} ${ITEMS[locale]}) | Sprout` : `${label}（${items.length}${ITEMS[locale]}）| Sprout`,
    description: `${intro} ${NOTE[locale]}`,
    keywords: locale === 'ja' ? def.keywordsJa : undefined,
  });
}

export default async function TopicPage({ params }: Props) {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) notFound();
  const items = templatesForTopic(def.slug);
  const label = t(locale, `topic.${def.slug}` as TranslationKey);

  return (
    <div className="contents">
      <ItemListJsonLd lang={locale} name={label} path={`/topics/${def.slug}`} items={items} />
      <ContentPageHeader
        icon={(() => { const Icon = TOPIC_ICONS[def.slug]; return <Icon size={28} strokeWidth={2} aria-hidden="true" />; })()}
        titleKey={`topic.${def.slug}` as TranslationKey}
        intro={{ ja: def.introJa, zh: def.introZh, en: def.introEn }}
        itemCount={items.length}
      />
      <MonthGuideCta />
      <ChecklistItems items={localizeItems(items, locale)} showStage showSponsorLinks={def.slug === 'shopping'} />
      <div className="mt-5">
        <ShareButtons path={`/topics/${def.slug}`} title={locale === 'en' ? `${label} (${items.length} ${ITEMS[locale]})` : `${label}（${items.length}${ITEMS[locale]}）`} />
      </div>
    </div>
  );
}
