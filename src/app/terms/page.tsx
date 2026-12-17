import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { LegalDocument } from '@/components/content/legal-document';
import { TERMS_COPY } from '@/lib/legal-copy';

export const metadata: Metadata = {
  title: '利用規約 - Sprout 🌱',
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: { title: '利用規約 - Sprout 🌱', url: `${SITE_URL}/terms`, type: 'website' },
  twitter: { card: 'summary_large_image', title: '利用規約 - Sprout 🌱' },
};

export default function Page() {
  return <LegalDocument copyByLocale={TERMS_COPY} />;
}
