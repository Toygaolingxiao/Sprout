import type { Metadata } from 'next';
import { HomeContent } from '@/components/content/home-content';
import { SITE_URL } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト（登録不要）',
  description:
    '妊活から育児まで132項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日から目安日も自動計算。危険サイン・手続きとお金・買い物タイムラインのガイド付き。',
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト',
    description: '132項目をステージ別・妊娠月数別に公開。登録不要でチェックできます。',
    url: SITE_URL,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト', description: '132項目をステージ別・妊娠月数別に公開。登録不要でチェックできます。' },
};

export default function HomePage() {
  return <HomeContent />;
}
