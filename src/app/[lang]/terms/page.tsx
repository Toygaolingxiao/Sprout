import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { TERMS_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: '利用規約 - Sprout',
  zh: '使用条款 - Sprout',
  en: 'Terms of Use - Sprout',
};

const DESCRIPTION: Record<Locale, string> = {
  ja: 'Sproutの利用条件。無料・登録不要の情報サイトであること、端末内データの扱い、医療情報と免責について定めます。',
  zh: 'Sprout的使用条款：免费、无需注册的信息网站，本机数据的处理，以及医疗信息与免责说明。',
  en: 'Terms for using Sprout: a free, no-sign-up information site, on-device data, medical information, and disclaimers.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/terms', title: TITLE[locale], description: DESCRIPTION[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={TERMS_COPY} />;
}
