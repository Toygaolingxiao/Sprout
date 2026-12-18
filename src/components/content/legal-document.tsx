'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import type { LegalDocumentCopy, LegalLocale } from '@/lib/legal-copy';
import { SproutLogo } from '@/components/brand/sprout-logo';

export function LegalDocument({
  copyByLocale,
}: {
  copyByLocale: Record<LegalLocale, LegalDocumentCopy>;
}) {
  const { locale, t, lp } = useTranslation();
  const copy = copyByLocale[locale] ?? copyByLocale.ja;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <nav className="mb-6 flex items-center justify-between gap-2 text-sm">
          <Link href={lp('/')} className="flex items-center gap-1.5 font-bold text-primary">
            <SproutLogo size={22} /> Sprout
          </Link>
          <Link
            href={lp('/')}
            className="inline-flex min-h-11 items-center rounded-full border border-border/70 bg-background px-4 text-muted-foreground transition-colors hover:text-foreground"
          >
            {t('nav.home')}
          </Link>
        </nav>
        <h1 className="text-2xl font-bold">{copy.heading}</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          {copy.updatedAtLabel}: {copy.updatedAt}
        </p>
        <div className="mt-6 space-y-6 text-sm leading-7 text-foreground/90">
          {copy.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-base font-bold">{section.title}</h2>
              {section.lead && <p>{section.lead}</p>}
              {section.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.orderedItems && (
                <ol className="list-decimal space-y-1 pl-5">
                  {section.orderedItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
              {section.bulletItems && (
                <ul className="list-disc space-y-1 pl-5">
                  {section.bulletItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4 border-t border-border/60 pt-5 text-xs text-muted-foreground">
          <Link href={lp('/terms')} className="inline-flex min-h-11 items-center hover:text-foreground">
            {t('lp.terms')}
          </Link>
          <Link href={lp('/privacy')} className="inline-flex min-h-11 items-center hover:text-foreground">
            {t('lp.privacy')}
          </Link>
          <Link href={lp('/tokusho')} className="inline-flex min-h-11 items-center hover:text-foreground">
            {t('lp.tokusho')}
          </Link>
        </div>
      </div>
    </div>
  );
}
