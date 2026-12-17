import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content';
import { LegalDocument } from '@/components/content/legal-document';
import { TOKUSHO_COPY } from '@/lib/legal-copy';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記 - Sprout 🌱',
  alternates: { canonical: `${SITE_URL}/tokusho` },
  openGraph: { title: '特定商取引法に基づく表記 - Sprout 🌱', url: `${SITE_URL}/tokusho`, type: 'website' },
  twitter: { card: 'summary_large_image', title: '特定商取引法に基づく表記 - Sprout 🌱' },
};

export default function Page() {
  return <LegalDocument copyByLocale={TOKUSHO_COPY} />;
}
