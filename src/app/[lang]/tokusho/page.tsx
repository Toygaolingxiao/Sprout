import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { TOKUSHO_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: '特定商取引法に基づく表記 - Sprout',
  zh: '特定商业交易法标识 - Sprout',
  en: 'Legal Notice - Sprout',
};

const DESCRIPTION: Record<Locale, string> = {
  ja: 'Sproutは有料プラン・有料コンテンツの販売を行っておらず、すべてのチェックリストを無料で提供しています。広告・アフィリエイト経由の購入条件についても記載します。',
  zh: 'Sprout不销售付费方案或付费内容，全部清单免费提供；并说明通过广告、联盟链接购买时的条件。',
  en: 'Sprout sells no paid plans or content; all checklists are free. Also covers purchases via advertising and affiliate links.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/tokusho', title: TITLE[locale], description: DESCRIPTION[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={TOKUSHO_COPY} />;
}
