import type { Metadata } from 'next';
import { SettingsContent } from '@/components/content/settings-content';

export const metadata: Metadata = {
  title: '設定 | Sprout 🌱',
  description: '言語・表示・出産予定日・進捗のエクスポート/インポート。登録不要、データは端末のみに保存されます。',
  robots: { index: false },
};

export default function SettingsPage() {
  return <SettingsContent />;
}
