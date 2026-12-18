import type { Metadata } from 'next';
import { HomeContent } from '@/components/content/home-content';
import { contentIndexProps } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: 'Sprout - 妊活・妊娠・産後・育児のチェックリスト（登録不要）',
    description:
      '妊活から育児まで164項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日から目安日も自動計算。危険サイン・手続きとお金・買い物タイムライン・入院バッグ・無痛分娩の費用・産休育休・出産費用・保活のガイド付き。',
  },
  zh: {
    title: 'Sprout - 备孕·怀孕·产后·育儿清单（无需注册）',
    description:
      '从备孕到育儿的164项清单，按阶段与怀孕月份公开。无需注册即可勾选，进度保存在本机；填写预产期后自动计算参考日期。附危险信号、手续与费用、购物时间线、住院包、无痛分娩费用、产假育儿假、分娩费用、保活指南。',
  },
  en: {
    title: 'Sprout - Fertility, pregnancy, postpartum & childcare checklists (no sign-up)',
    description:
      '164 checklist items from trying to conceive through childcare, by stage and pregnancy month. No sign-up: check items off and keep progress on your device. Due-date based target dates, danger signs, paperwork & money, shopping timeline, hospital bag, painless delivery cost, parental leave, childbirth cost, and nursery application guides included.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/', ...COPY[locale] });
}

export default function HomePage() {
  return <HomeContent {...contentIndexProps()} />;
}
