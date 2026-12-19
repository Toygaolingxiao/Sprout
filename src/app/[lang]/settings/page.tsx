import type { Metadata } from 'next';
import { SettingsContent } from '@/components/content/settings-content';
import { pageMetadata } from '@/lib/seo';
import { deadlineItemProps } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '設定 | Sprout ',
    description: '言語・表示・出産予定日・進捗のエクスポート/インポート。登録不要、データは端末のみに保存されます。',
  },
  zh: {
    title: '设置 | Sprout ',
    description: '语言、显示、预产期、进度的导出/导入。无需注册，数据仅保存在本机。',
  },
  en: {
    title: 'Settings | Sprout ',
    description: 'Language, display, due date, and progress export/import. No sign-up; data stays on your device.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/settings', ...COPY[locale], noIndex: true });
}

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return <SettingsContent deadlineItems={deadlineItemProps(locale)} />;
}
