import type { Metadata } from 'next';
import { MonthsIndex } from '@/components/content/months-index';
import { SITE_URL } from '@/lib/content';

export const metadata: Metadata = {
  title: '妊娠月数別ガイド（妊娠1〜10ヶ月・産後1ヶ月）| Sprout 🌱',
  description:
    '妊娠1〜2ヶ月から妊娠10ヶ月、産後1ヶ月まで、月数ごとに「今やること・買うもの・手続き」をチェックリストで確認できます。登録不要。',
  alternates: { canonical: `${SITE_URL}/months` },
  openGraph: {
    title: '妊娠月数別ガイド | Sprout 🌱',
    description: '妊娠月数ごとに今やることを確認。登録不要。',
    url: `${SITE_URL}/months`,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: '妊娠月数別ガイド | Sprout 🌱', description: '妊娠月数ごとに今やることを確認。登録不要。' },
};

export default function MonthsIndexPage() {
  return <MonthsIndex />;
}
