import type { Metadata } from 'next';
import { ChecklistsIndex } from '@/components/content/checklists-index';
import { contentIndexProps, deadlineItemProps, templatesForHer } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';
import { TOTAL_ITEMS } from '@/lib/total-items';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: 'チェックリスト一覧（妊活・妊娠・産後・育児）| Sprout',
    description:
      `妊活・妊娠・産後・育児の${TOTAL_ITEMS}項目チェックリスト。妊娠月数別ガイドと、危険サイン・手続きとお金・買い物タイムライン・入院バッグ・無痛分娩・産休育休・出産費用・保活のテーマ別ガイドも。登録不要。`,
  },
  zh: {
    title: '清单一览（备孕·怀孕·产后·育儿）| Sprout',
    description: `备孕、怀孕、产后、育儿共${TOTAL_ITEMS}项清单。附按怀孕月份的指南，以及危险信号、手续与费用、购物时间线、住院包、无痛分娩、产假育儿假、分娩费用、找保育园（保活）专题。无需注册。`,
  },
  en: {
    title: 'All checklists (fertility, pregnancy, postpartum, childcare) | Sprout',
    description:
      `${TOTAL_ITEMS} checklist items across fertility, pregnancy, postpartum and childcare, plus month-by-month guides and topics on danger signs, paperwork & money, shopping, hospital bag, painless delivery, parental leave, childbirth cost, and nursery applications. No sign-up.`,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/checklists', ...COPY[locale] });
}

export default async function ChecklistsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return (
    <ChecklistsIndex
      stageIds={contentIndexProps().stageIds}
      forHerIds={templatesForHer().map((item) => item.id)}
      deadlineItems={deadlineItemProps(locale)}
    />
  );
}
