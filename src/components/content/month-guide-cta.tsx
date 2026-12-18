'use client';

import Link from 'next/link';
import { MONTHS } from '@/lib/content-defs';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { CalendarDays } from 'lucide-react';

/** Prominent month-guide entry on stage/topic pages (months are canonical). */
export function MonthGuideCta() {
  const { t, lp } = useTranslation();
  return (
    <nav aria-label={t('content.monthsTitle')} className="mt-6 border-y border-border py-3">
      <Link href={lp('/months')} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline">
        <CalendarDays size={16} aria-hidden="true" /> {t('content.monthGuideCta')} ›
      </Link>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {MONTHS.map((m) => (
          <Link
            key={m.slug}
            href={lp(`/months/${m.slug}`)}
            className="inline-flex min-h-11 items-center border-b border-border px-1.5 text-xs font-semibold hover:border-primary"
          >
            {t(`month.${m.slug}` as TranslationKey)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
