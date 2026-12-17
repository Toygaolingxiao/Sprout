import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { ManualContent } from '@/components/content/manual-content';

export const metadata: Metadata = {
  title: '利用マニュアル | Sprout 🌱',
  description: '登録不要のSproutの使い方：チェック、月別ガイド、パートナーとの共有、データの保存について。',
  alternates: { canonical: `${SITE_URL}/manual` },
  openGraph: {
    title: '利用マニュアル | Sprout 🌱',
    description: '登録不要のSproutの使い方：チェック、月別ガイド、共有、データの保存について。',
    url: `${SITE_URL}/manual`,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: '利用マニュアル | Sprout 🌱' },
};

export default function ManualPage() {
  return <ManualContent />;
}
