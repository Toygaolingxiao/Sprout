import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPICS, TOPIC_MAP, RELATED_TOPICS, templatesForTopic, localizeItems, type TopicSlug } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthGuideCta } from '@/components/content/month-guide-cta';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { RelatedTopics } from '@/components/content/related-topics';
import { RelatedArticles } from '@/components/content/related-articles';
import { sortedArticleSummaries } from '@/components/content/article-list';
import { articlesForTopic } from '@/lib/articles';
import { TopicFaq } from '@/components/content/topic-faq';
import { faqsForTopic } from '@/lib/topic-faqs';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale, type TranslationKey } from '@/lib/i18n';
import { Baby, BookHeart, CalendarClock, CalendarDays, CalendarSearch, Citrus, ClipboardList, Globe, HeartPulse, Home, JapaneseYen, Luggage, ShoppingCart, Sprout, Stethoscope, Syringe, TriangleAlert, UtensilsCrossed, Gift } from 'lucide-react';

interface Props {
  params: Promise<{ lang: string; topic: string }>;
}

const TOPIC_ICONS: Record<TopicSlug, typeof TriangleAlert> = {
  'danger-signs': TriangleAlert,
  'procedures-money': ClipboardList,
  shopping: ShoppingCart,
  'hospital-bag': Luggage,
  'painless-delivery': HeartPulse,
  'parental-leave': CalendarClock,
  'childbirth-cost': JapaneseYen,
  'nursery-application': Baby,
  'early-pregnancy-symptoms': Stethoscope,
  'morning-sickness': Citrus,
  'maternal-health-handbook': BookHeart,
  'nursery-application-timing': CalendarSearch,
  'postpartum-deadlines': CalendarDays,
  'satogaeri-delivery': Home,
  'foreign-residents-japan': Globe,
  'vaccination-schedule': Syringe,
  'trying-to-conceive': Sprout,
  'weaning-food': UtensilsCrossed,
  'omutsu-teikibin-tokyo': Gift,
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
const UNIFIED_NOTE: Record<Locale, string> = {
  ja: '金額・期限・手続きは自治体・施設により異なります。申請・受診の前に最新の公式情報をご確認ください。',
  zh: '金额、期限与手续因自治体和机构而异。申请或就诊前请确认最新官方信息。',
  en: 'Amounts, deadlines and procedures vary by municipality and facility. Check the latest official information before applying or seeking care.',
};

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
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'content.topicsTitle'), path: '/checklists' },
          { name: label, path: `/topics/${def.slug}` },
        ]}
      />
      <ContentPageHeader
        icon={(() => { const Icon = TOPIC_ICONS[def.slug]; return <Icon size={28} strokeWidth={2} aria-hidden="true" />; })()}
        titleKey={`topic.${def.slug}` as TranslationKey}
        intro={{ ja: def.introJa, zh: def.introZh, en: def.introEn }}
        itemCount={items.length}
      />
      <ChecklistItems
        items={localizeItems(items, locale)}
        showStage
        preserveOrder
        hideFilters={def.slug === 'danger-signs'}
        collapsibleFilters={def.slug !== 'danger-signs'}
        showSponsorLinks={def.slug === 'shopping' || def.slug === 'hospital-bag'}
      />
      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{UNIFIED_NOTE[locale]}</p>
      <MonthGuideCta />
      <TopicFaq lang={locale} entries={faqsForTopic(def.slug, locale)} />
      <RelatedTopics lang={locale} slugs={RELATED_TOPICS[def.slug]} />
      <RelatedArticles lang={locale} articles={sortedArticleSummaries(articlesForTopic(def.slug), locale)} />
      <div className="mt-5">
        <ShareButtons path={`/topics/${def.slug}`} title={locale === 'en' ? `${label} (${items.length} ${ITEMS[locale]})` : `${label}（${items.length}${ITEMS[locale]}）`} />
      </div>
    </div>
  );
}
