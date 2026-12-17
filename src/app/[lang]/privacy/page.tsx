import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { PRIVACY_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: 'プライバシーポリシー - Sprout 🌱',
  zh: '隐私政策 - Sprout 🌱',
  en: 'Privacy Policy - Sprout 🌱',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/privacy', title: TITLE[locale], description: TITLE[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={PRIVACY_COPY} />;
}
