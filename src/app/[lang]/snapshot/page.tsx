import type { Metadata } from 'next';
import { SnapshotView } from '@/components/content/snapshot-view';
import { snapshotItemProps } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '共有された進捗 | Sprout ',
    description: 'パートナーから共有されたチェックリスト進捗の読み取り専用ビュー。',
  },
  zh: {
    title: '分享的进度 | Sprout ',
    description: '伴侣分享的清单进度的只读视图。',
  },
  en: {
    title: 'Shared progress | Sprout ',
    description: 'A read-only view of checklist progress shared by your partner.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  // Personal snapshot links must never be indexed.
  return pageMetadata({ lang: locale, path: '/snapshot', ...COPY[locale], noIndex: true });
}

export default async function SnapshotPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return <SnapshotView items={snapshotItemProps(locale)} />;
}
