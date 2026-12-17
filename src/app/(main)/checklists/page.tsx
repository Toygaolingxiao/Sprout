import type { Metadata } from 'next';
import { ChecklistsIndex } from '@/components/content/checklists-index';
import { SITE_URL } from '@/lib/content';

export const metadata: Metadata = {
  title: 'チェックリスト一覧（妊活・妊娠・産後・育児）| Sprout 🌱',
  description:
    '妊活・妊娠・産後・育児の132項目チェックリスト。妊娠月数別ガイドと、危険サイン・手続きとお金・買い物タイムラインのテーマ別ガイドも。登録不要。',
  alternates: { canonical: `${SITE_URL}/checklists` },
  openGraph: {
    title: 'チェックリスト一覧 | Sprout 🌱',
    description: '妊活・妊娠・産後・育児の132項目。登録不要でチェックできます。',
    url: `${SITE_URL}/checklists`,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'チェックリスト一覧 | Sprout 🌱', description: '妊活・妊娠・産後・育児の132項目。登録不要でチェックできます。' },
};

export default function ChecklistsIndexPage() {
  return <ChecklistsIndex />;
}
