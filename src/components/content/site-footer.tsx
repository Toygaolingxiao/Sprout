'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import { APP_VERSION } from '@/data/release-notes';
import { FeedbackForm } from '@/components/content/feedback-form';
import { TriangleAlert } from 'lucide-react';

/**
 * Journal footer: cream paper, handwritten wordmark, disclaimer,
 * sources, feedback, legal links. Shown on every content page (E-E-A-T).
 */
export function SiteFooter() {
  const { locale, t, lp } = useTranslation();
  const LEGAL_LABEL = { ja: '規約と設定', zh: '条款与设置', en: 'Terms and settings' }[locale];
  const legal = [
    { href: '/terms', label: t('lp.terms') },
    { href: '/privacy', label: t('lp.privacy') },
    { href: '/tokusho', label: t('lp.tokusho') },
    { href: '/manual', label: t('settings.manual') },
    { href: '/settings', label: t('nav.settings') },
  ];
  return (
    <footer className="mt-20 border-t border-dashed border-[var(--line)] bg-[var(--paper-deep)] text-foreground">
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pb-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-heading text-[32px] font-normal leading-none">
              Sprout<span className="text-[var(--brand-decor)]">.</span>
            </p>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
              {t('content.footerTagline')}
            </p>
            <p className="num mt-4 text-xs text-muted-foreground">Sprout v{APP_VERSION}</p>
          </div>
          <div className="space-y-3 reading-note text-muted-foreground lg:col-span-7">
            <p className="flex gap-1.5">
              <TriangleAlert size={14} className="mt-0.5 shrink-0 text-[var(--shu)]" aria-hidden="true" />
              <span>{t('content.disclaimer')}</span>
            </p>
            <p>{t('content.sources')}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-dashed border-[var(--line)] pt-8">
          <FeedbackForm />
        </div>
        <nav aria-label={LEGAL_LABEL} className="mt-10 border-t border-dashed border-[var(--line)] pt-2 text-sm">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {legal.map((item) => (
            <li key={item.href} className="list-none">
            <Link
              href={lp(item.href)}
              className="inline-flex min-h-11 min-w-11 items-center font-semibold hover:underline hover:underline-offset-4"
            >
              {item.label}
            </Link>
            </li>
          ))}
          <li className="list-none">
          <a
            href="https://sommeatlas.com"
            className="inline-flex min-h-11 min-w-11 items-center font-semibold hover:underline hover:underline-offset-4"
          >
            Somme Atlas
          </a>
          </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
