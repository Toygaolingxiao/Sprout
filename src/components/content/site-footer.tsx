'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { APP_VERSION } from '@/data/release-notes';
import { FeedbackForm } from '@/components/content/feedback-form';
import { TriangleAlert } from 'lucide-react';

/**
 * Ink footer block: wordmark, plain category line, medical disclaimer,
 * sources, feedback, legal links. Shown on every content page (E-E-A-T).
 */
export function SiteFooter() {
  const { t, lp } = useTranslation();
  const legal = [
    { href: '/terms', label: t('lp.terms') },
    { href: '/privacy', label: t('lp.privacy') },
    { href: '/tokusho', label: t('lp.tokusho') },
    { href: '/manual', label: t('settings.manual') },
    { href: '/settings', label: t('nav.settings') },
  ];
  return (
    <footer className="mt-20 bg-[var(--ink-solid)] text-[var(--paper-solid)]">
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pb-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-heading text-[44px] font-black leading-none tracking-[-0.02em]">
              Sprout<span className="text-[#7BD88F]">.</span>
            </p>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-[var(--paper-solid)]/75">
              {t('content.footerTagline')}
            </p>
            <p className="num mt-4 text-xs text-[var(--paper-solid)]/60">Sprout v{APP_VERSION}</p>
          </div>
          <div className="space-y-3 text-xs leading-relaxed text-[var(--paper-solid)]/75 lg:col-span-4">
            <p className="flex gap-1.5">
              <TriangleAlert size={14} className="mt-0.5 shrink-0 text-[#FF9A8A]" aria-hidden="true" />
              <span>{t('content.disclaimer')}</span>
            </p>
            <p>{t('content.sources')}</p>
          </div>
          <div className="text-xs leading-relaxed text-[var(--paper-solid)]/75 lg:col-span-3 [&_button]:border-[var(--paper-solid)]/50 [&_textarea]:border-[var(--paper-solid)]/50 [&_textarea]:bg-transparent [&_textarea]:text-[var(--paper-solid)]">
            <FeedbackForm />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--paper-solid)]/25 pt-2 text-[13px]">
          {legal.map((item) => (
            <Link
              key={item.href}
              href={lp(item.href)}
              className="inline-flex min-h-11 items-center font-semibold hover:underline hover:underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://sommeatlas.com"
            className="inline-flex min-h-11 items-center font-semibold hover:underline hover:underline-offset-4"
          >
            Somme Atlas
          </a>
        </div>
      </div>
    </footer>
  );
}
