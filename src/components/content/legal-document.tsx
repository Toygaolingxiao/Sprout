'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/context';
import type { LegalDocumentCopy, LegalLocale } from '@/lib/legal-copy';

export function LegalDocument({
  copyByLocale,
}: {
  copyByLocale: Record<LegalLocale, LegalDocumentCopy>;
}) {
  const { locale, t, lp } = useTranslation();
  const copy = copyByLocale[locale] ?? copyByLocale.ja;

  return (
    <div>
      <div className="journal-rule">
        <h1 className="text-[clamp(28px,5vw,44px)] font-normal leading-[1.28]">{copy.heading}</h1>
        <p className="mt-3 text-xs text-muted-foreground">
          {copy.updatedAtLabel}: {copy.updatedAt}
        </p>
      </div>
      <div className="mt-8 space-y-8 text-sm leading-[1.9] text-foreground/90">
        {copy.sections.map((section) => (
          <section key={section.title} className="journal-panel">
            <h2 className="mb-2 font-heading text-[22px] font-normal">{section.title}</h2>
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
      <div className="mt-10 flex flex-wrap gap-4 border-t border-dashed border-[var(--line)] pt-5 text-xs text-muted-foreground">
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
  );
}
