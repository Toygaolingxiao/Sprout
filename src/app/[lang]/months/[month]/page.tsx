import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MONTHS, MONTH_MAP, MONTH_RELATED_TOPICS, templatesForMonth, localizeItems } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthNav } from '@/components/content/month-nav';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { RelatedTopics } from '@/components/content/related-topics';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale, type TranslationKey } from '@/lib/i18n';
import { monthIllustration } from '@/lib/illustrations';
import { PageIllustration } from '@/components/content/page-illustration';

interface Props {
  params: Promise<{ lang: string; month: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => MONTHS.map((m) => ({ lang, month: m.slug })));
}

export const dynamicParams = false;

const COPY: Record<
  Locale,
  { title: (label: string, weeks: string, n: number) => string; note: string; share: (label: string, n: number) => string }
> = {
  ja: {
    title: (label, weeks, n) => `${label}（${weeks}）にやること・買うもの・手続き（${n}項目）| Sprout`,
    note: '登録不要でそのままチェックでき、進捗は端末に保存されます。',
    share: (label, n) => `${label}にやること（${n}項目）`,
  },
  zh: {
    title: (label, weeks, n) => `${label}（${weeks}）要做的事·要买的东西·手续（${n}项）| Sprout`,
    note: '无需注册即可勾选，进度保存在本机。',
    share: (label, n) => `${label}要做的事（${n}项）`,
  },
  en: {
    title: (label, weeks, n) => `${label} (${weeks}): what to do, buy & file (${n} items) | Sprout`,
    note: 'No sign-up: check items off and keep progress on your device.',
    share: (label, n) => `${label}: what to do (${n} items)`,
  },
};

function introOf(def: (typeof MONTHS)[number], locale: Locale): string {
  return locale === 'zh' ? def.introZh : locale === 'en' ? def.introEn : def.introJa;
}
function weeksOf(def: (typeof MONTHS)[number], locale: Locale): string {
  return locale === 'zh' ? def.weeksZh : locale === 'en' ? def.weeksEn : def.weeksJa;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, month } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = MONTH_MAP[month];
  if (!def) return {};
  const items = templatesForMonth(def.slug);
  const label = t(locale, `month.${def.slug}` as TranslationKey);
  const c = COPY[locale];
  return pageMetadata({
    lang: locale,
    path: `/months/${def.slug}`,
    title: c.title(label, weeksOf(def, locale), items.length),
    description: `${introOf(def, locale)} ${c.note}`,
    keywords:
      locale === 'ja'
        ? [`${def.labelJa} やること`, `${def.labelJa} 買うもの`, `${def.labelJa} チェックリスト`]
        : undefined,
  });
}

export default async function MonthPage({ params }: Props) {
  const { lang, month } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = MONTH_MAP[month];
  if (!def) notFound();
  const items = templatesForMonth(def.slug);
  const label = t(locale, `month.${def.slug}` as TranslationKey);

  return (
    <div className="contents">
      <ItemListJsonLd
        lang={locale}
        name={`${label} checklist`}
        path={`/months/${def.slug}`}
        items={items}
      />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'content.monthsTitle'), path: '/months' },
          { name: label, path: `/months/${def.slug}` },
        ]}
      />
      <div className="task-heading">
      <ContentPageHeader
        titleKey={`month.${def.slug}` as TranslationKey}
        intro={{
          ja: `${def.weeksJa}。${def.introJa}`,
          zh: `${def.weeksZh}。${def.introZh}`,
          en: `${def.weeksEn}. ${def.introEn}`,
        }}
        itemCount={items.length}
        badge={{ ja: def.weeksJa, zh: def.weeksZh, en: def.weeksEn }}
        compactIntro
      />
      <PageIllustration illustration={monthIllustration(def.slug)} locale={locale} className="hidden md:block" variant="banner" />
      </div>
      <ChecklistItems
        items={localizeItems(items, locale)}
        showStage
        groupPostpartum={def.slug === 'postpartum-1'}
        collapsibleFilters
      />
      <div className="mt-5">
        <ShareButtons path={`/months/${def.slug}`} title={COPY[locale].share(label, items.length)} />
      </div>
      <RelatedTopics lang={locale} slugs={MONTH_RELATED_TOPICS[def.slug] ?? []} />
      <div className="mt-5">
        <MonthNav slug={def.slug} />
      </div>
    </div>
  );
}
