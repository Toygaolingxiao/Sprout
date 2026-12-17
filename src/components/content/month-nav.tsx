'use client';

import Link from 'next/link';
import { MONTHS } from '@/lib/content-defs';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';

export function MonthNav({ slug }: { slug: string }) {
  const { t, lp } = useTranslation();
  const index = MONTHS.findIndex((m) => m.slug === slug);
  const prev = index > 0 ? MONTHS[index - 1] : null;
  const next = index >= 0 && index < MONTHS.length - 1 ? MONTHS[index + 1] : null;
  return (
    <nav className="flex items-center justify-between gap-2 text-sm">
      {prev ? (
        <Link
          href={lp(`/months/${prev.slug}`)}
          className="flex min-h-11 items-center rounded-md border bg-card px-3 font-medium transition-shadow hover:shadow-md"
        >
          ‹ {t(`month.${prev.slug}` as TranslationKey)}
        </Link>
      ) : (
        <span />
      )}
      <Link href={lp('/months')} className="inline-flex min-h-11 items-center text-xs font-medium text-primary hover:underline">
        {t('content.monthsTitle')}
      </Link>
      {next ? (
        <Link
          href={lp(`/months/${next.slug}`)}
          className="flex min-h-11 items-center rounded-md border bg-card px-3 font-medium transition-shadow hover:shadow-md"
        >
          {t(`month.${next.slug}` as TranslationKey)} ›
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
