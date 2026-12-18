import type { Metadata } from 'next';
import { ChecklistsIndex } from '@/components/content/checklists-index';
import { contentIndexProps } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: 'チェックリスト一覧（妊活・妊娠・産後・育児）| Sprout 🌱',
    description:
      '妊活・妊娠・産後・育児の132項目チェックリスト。妊娠月数別ガイドと、危険サイン・手続きとお金・買い物タイムラインのテーマ別ガイドも。登録不要。',
  },
  zh: {
    title: '清单一览（备孕·怀孕·产后·育儿）| Sprout 🌱',
    description: '备孕、怀孕、产后、育儿共132项清单。附按怀孕月份的指南，以及危险信号、手续与费用、购物时间线专题。无需注册。',
  },
  en: {
    title: 'All checklists (fertility, pregnancy, postpartum, childcare) | Sprout 🌱',
    description:
      '132 checklist items across fertility, pregnancy, postpartum and childcare, plus month-by-month guides and danger-sign, paperwork & money, and shopping topics. No sign-up.',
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

export default function ChecklistsIndexPage() {
  return <ChecklistsIndex stageIds={contentIndexProps().stageIds} />;
}
