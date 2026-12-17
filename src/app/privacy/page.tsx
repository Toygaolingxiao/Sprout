import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { LegalDocument } from '@/components/content/legal-document';
import { PRIVACY_COPY } from '@/lib/legal-copy';

export const metadata: Metadata = {
  title: 'プライバシーポリシー - Sprout 🌱',
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: { title: 'プライバシーポリシー - Sprout 🌱', url: `${SITE_URL}/privacy`, type: 'website' },
  twitter: { card: 'summary_large_image', title: 'プライバシーポリシー - Sprout 🌱' },
};

export default function Page() {
  return <LegalDocument copyByLocale={PRIVACY_COPY} />;
}
