import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { TOKUSHO_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: '特定商取引法に基づく表記 - Sprout 🌱',
  zh: '特定商业交易法标识 - Sprout 🌱',
  en: 'Legal Notice - Sprout 🌱',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/tokusho', title: TITLE[locale], description: TITLE[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={TOKUSHO_COPY} />;
}
