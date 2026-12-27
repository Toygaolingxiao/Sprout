import type { Metadata } from 'next';
import { LegalDocument } from '@/components/content/legal-document';
import { PRIVACY_COPY } from '@/lib/legal-copy';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const TITLE: Record<Locale, string> = {
  ja: 'プライバシーポリシー - Sprout',
  zh: '隐私政策 - Sprout',
  en: 'Privacy Policy - Sprout',
};

const DESCRIPTION: Record<Locale, string> = {
  ja: 'Sproutが取得するアクセス解析・広告に関する情報、端末内に保存される進捗データ、解析を停止する方法について説明します。',
  zh: '说明Sprout收集的访问统计与广告相关信息、保存在本机的进度数据，以及如何停止统计。',
  en: 'What Sprout collects for analytics and advertising, what progress data stays on your device, and how to stop analytics.',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/privacy', title: TITLE[locale], description: DESCRIPTION[locale] });
}

export default function Page() {
  return <LegalDocument copyByLocale={PRIVACY_COPY} />;
}
