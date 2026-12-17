import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { TERMS_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: '利用規約 - Sprout 🌱',
  zh: '使用条款 - Sprout 🌱',
  en: 'Terms of Use - Sprout 🌱',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/terms', title: TITLE[locale], description: TITLE[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={TERMS_COPY} />;
}
