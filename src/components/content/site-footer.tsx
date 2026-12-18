'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { APP_VERSION } from '@/data/release-notes';
import { FeedbackForm } from '@/components/content/feedback-form';
import { TriangleAlert, Wheat } from 'lucide-react';

/** Medical disclaimer + sources + legal links. Shown on every content page (E-E-A-T). */
export function SiteFooter() {
  const { t, lp } = useTranslation();
  return (
    <footer className="mt-10 space-y-3 border-t border-border/60 pt-5 pb-2 text-xs leading-relaxed text-muted-foreground">
      <p className="flex gap-1.5"><TriangleAlert size={14} className="mt-0.5 flex-shrink-0" aria-hidden="true" /><span>{t('content.disclaimer')}</span></p>
      <p>{t('content.sources')}</p>
      <FeedbackForm />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link href={lp('/terms')} className="inline-flex min-h-11 items-center hover:text-foreground">
          {t('lp.terms')}
        </Link>
        <Link href={lp('/privacy')} className="inline-flex min-h-11 items-center hover:text-foreground">
          {t('lp.privacy')}
        </Link>
        <Link href={lp('/tokusho')} className="inline-flex min-h-11 items-center hover:text-foreground">
          {t('lp.tokusho')}
        </Link>
        <Link href={lp('/manual')} className="inline-flex min-h-11 items-center hover:text-foreground">
          {t('settings.manual')}
        </Link>
        <a
          href="https://komesomme.jp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center hover:text-foreground"
        >
          <Wheat size={14} className="mr-1" aria-hidden="true" /> {t('content.sisterSite')}
        </a>
        <span className="ml-auto">Sprout v{APP_VERSION}</span>
      </div>
    </footer>
  );
}
