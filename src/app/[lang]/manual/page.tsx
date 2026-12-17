import type { Metadata } from 'next';
import { ManualContent } from '@/components/content/manual-content';
import { FaqJsonLd } from '@/components/content/structured-data';
import { pageMetadata } from '@/lib/seo';
import { isLocale, t, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '利用マニュアル | Sprout 🌱',
    description: '登録不要のSproutの使い方：チェック、月別ガイド、パートナーとの共有、データの保存について。',
  },
  zh: {
    title: '使用手册 | Sprout 🌱',
    description: '无需注册的 Sprout 使用方法：勾选、按月指南、与伴侣分享、数据保存说明。',
  },
  en: {
    title: 'User manual | Sprout 🌱',
    description: 'How to use Sprout without an account: checking items, month guides, sharing with your partner, and where data is stored.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/manual', ...COPY[locale] });
}

export default async function ManualPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  // FAQ entries reuse the manual's own visible section headings and body
  // text verbatim (no invented Q&A).
  const sections = [
    { q: t(locale, 'manual.section.start'), a: ['manual.start.step1', 'manual.start.step2', 'manual.start.step3'] },
    { q: t(locale, 'manual.section.family'), a: ['manual.family.step1', 'manual.family.step2', 'manual.family.step3', 'manual.family.note'] },
    { q: t(locale, 'manual.section.checklist'), a: ['manual.checklist.item1', 'manual.checklist.item2', 'manual.checklist.item3'] },
    { q: t(locale, 'manual.section.troubleshoot'), a: ['manual.troubleshoot.item1', 'manual.troubleshoot.item2', 'manual.troubleshoot.item3'] },
  ].map((s) => ({
    question: s.q,
    answer: s.a.map((k) => t(locale, k as Parameters<typeof t>[1])).join(' '),
  }));
  return (
    <>
      <FaqJsonLd entries={sections} />
      <ManualContent />
    </>
  );
}
