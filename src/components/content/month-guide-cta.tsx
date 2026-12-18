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
    <nav aria-label={t('content.monthsTitle')} className="mt-5 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3">
      <Link href={lp('/months')} className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
        <CalendarDays size={16} aria-hidden="true" /> {t('content.monthGuideCta')} ›
      </Link>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {MONTHS.map((m) => (
          <Link
            key={m.slug}
            href={lp(`/months/${m.slug}`)}
            className="inline-flex min-h-9 items-center rounded-full border bg-card px-2.5 text-xs font-medium transition-shadow hover:shadow-md"
          >
            {t(`month.${m.slug}` as TranslationKey)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
