import type { Metadata } from 'next';
import { ObservatoryDashboard } from '@/components/analytics/observatory-dashboard';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { description: string; intro: string }> = {
  ja: {
    description: '運営用のアクセス集計。一般公開していません。',
    intro: '運営用のアクセス集計画面です。一般公開していません。',
  },
  zh: {
    description: '运营用访问汇总，不对公众开放。',
    intro: '这是运营用的访问汇总页，不对公众开放。',
  },
  en: {
    description: 'Operator traffic summary. This page is not public.',
    intro: 'Operator traffic summary. This page is not public.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({
    lang: locale,
    path: '/ops',
    title: 'Observatory | Sprout',
    description: COPY[locale].description,
    noIndex: true,
  });
}

export default async function OpsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return (
    <div>
      <h1 className="page-title">Observatory</h1>
      <p className="mt-3 reading-copy text-muted-foreground">{COPY[locale].intro}</p>
      <div className="mt-6">
        <ObservatoryDashboard />
      </div>
    </div>
  );
}
