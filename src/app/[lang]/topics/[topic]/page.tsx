import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPICS, TOPIC_MAP, templatesForTopic, localizeItems, type TopicSlug } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthGuideCta } from '@/components/content/month-guide-cta';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, localePath, t, type Locale, type TranslationKey } from '@/lib/i18n';
import Link from 'next/link';
import { ArrowUpRight, Baby, BookHeart, CalendarClock, CalendarDays, CalendarSearch, Citrus, ClipboardList, Globe, HeartPulse, Home, JapaneseYen, Luggage, ShoppingCart, Sprout, Stethoscope, Syringe, TriangleAlert, UtensilsCrossed } from 'lucide-react';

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
};

const RELATED: Record<Locale, string> = {
  ja: 'ほかのテーマ別ガイド',
  zh: '其他专题指南',
  en: 'More topic guides',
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
      <nav aria-label={RELATED[locale]} className="mt-10">
        <h2 className="border-b border-border pb-2 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
          {RELATED[locale]}
        </h2>
        <ol>
          {TOPICS.filter((topic) => topic.slug !== def.slug).map((topic, i) => (
            <li key={topic.slug} className="border-b border-border">
              <Link
                href={localePath(locale, `/topics/${topic.slug}`)}
                className="group flex min-h-11 items-baseline gap-4 py-3"
              >
                <span className="num text-xs font-bold text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[15px] font-bold tracking-tight group-hover:underline group-hover:underline-offset-4">
                  {t(locale, `topic.${topic.slug}` as TranslationKey)}
                </span>
                <ArrowUpRight size={15} className="ml-auto shrink-0 translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-5">
        <ShareButtons path={`/topics/${def.slug}`} title={locale === 'en' ? `${label} (${items.length} ${ITEMS[locale]})` : `${label}（${items.length}${ITEMS[locale]}）`} />
      </div>
    </div>
  );
}
