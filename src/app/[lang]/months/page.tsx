import type { Metadata } from 'next';
import { MonthsIndex } from '@/components/content/months-index';
import { contentIndexProps } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '妊娠月数別ガイド（妊娠1〜10ヶ月・産後1ヶ月）| Sprout 🌱',
    description:
      '妊娠1〜2ヶ月から妊娠10ヶ月、産後1ヶ月まで、月数ごとに「今やること・買うもの・手続き」をチェックリストで確認できます。登録不要。',
  },
  zh: {
    title: '按怀孕月份指南（怀孕1〜10个月·产后1个月）| Sprout 🌱',
    description: '从怀孕1〜2个月到怀孕10个月、产后1个月，按月份确认“现在要做的事·要买的东西·手续”清单。无需注册。',
  },
  en: {
    title: 'Pregnancy month-by-month guide (months 1–10 & postpartum) | Sprout 🌱',
    description:
      'What to do, buy, and file each month from pregnancy months 1–2 through month 10 and the first postpartum month. No sign-up.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/months', ...COPY[locale] });
}

export default function MonthsIndexPage() {
  return <MonthsIndex monthIds={contentIndexProps().monthIds} />;
}
