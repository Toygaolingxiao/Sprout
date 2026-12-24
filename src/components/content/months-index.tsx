'use client';

import Link from 'next/link';
import { MONTHS, currentMonthSlug } from '@/lib/content-defs';
import type { ContentIndexProps } from '@/lib/content';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { ArrowRight } from 'lucide-react';

export function MonthsIndex({ monthIds }: Pick<ContentIndexProps, 'monthIds'>) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-5">
      <div className="border-t-[6px] border-foreground pt-6">
        <h1 className="text-[clamp(32px,5.5vw,52px)] font-black leading-[1.18]">{t('content.monthsTitle')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{t('content.monthsDesc')}</p>
        {!local.dueDate && (
          <p className="mt-2 text-xs text-muted-foreground">
            <Link href={lp('/settings')} className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              {t('content.setDueDate')}
            </Link>
          </p>
        )}
      </div>
      <ol>
        {MONTHS.map((month) => {
          const items = monthIds[month.slug] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          const isCurrent = month.slug === currentSlug;
          const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
          return (
            <li key={month.slug} className="border-b border-border">
              <Link href={lp(`/months/${month.slug}`)} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-4 sm:gap-x-6">
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className={`font-heading text-[22px] group-hover:underline group-hover:underline-offset-4 ${isCurrent ? 'font-black text-[var(--brand-deep)]' : 'font-bold'}`}>
                      {t(`month.${month.slug}` as TranslationKey)}
                    </span>
                    <span className="num text-xs text-muted-foreground">{locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}</span>
                    {isCurrent && <span className="bg-[var(--brand-solid)] px-1.5 py-0.5 text-[11px] font-black text-[var(--paper-solid)]">{t('content.currentMonth')}</span>}
                  </span>
                  <span className="mt-2.5 block h-px w-full bg-border" aria-hidden="true">
                    <span className="block h-[3px] -translate-y-px bg-[var(--brand-leaf)] transition-all duration-500" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="num flex items-baseline gap-2 text-right">
                  <span className="text-base font-black leading-none">{items.length}</span>
                  <span className="text-[11px] text-muted-foreground">{done}/{items.length}</span>
                  <ArrowRight size={14} className="translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
