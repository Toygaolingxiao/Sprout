'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MONTHS, currentMonthSlug } from '@/lib/content-defs';
import type { ContentIndexProps } from '@/lib/content';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { MONTHS_INDEX_ILLUSTRATION, monthIllustration } from '@/lib/illustrations';
import { PageIllustration } from '@/components/content/page-illustration';
import { ArrowRight } from 'lucide-react';

export function MonthsIndex({ monthIds }: Pick<ContentIndexProps, 'monthIds'>) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-8">
      <div className="journal-rule">
        <h1 className="page-title">{t('content.monthsTitle')}</h1>
        <p className="mt-3 reading-copy text-muted-foreground">{t('content.monthsDesc')}</p>
        {!local.dueDate && (
          <p className="mt-2 text-sm text-muted-foreground">
            <Link href={lp('/settings')} className="inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              {t('content.setDueDate')}
            </Link>
          </p>
        )}
      </div>
      <PageIllustration illustration={MONTHS_INDEX_ILLUSTRATION} locale={locale} variant="banner" className="hidden md:block" />
      <ol className="grid gap-x-8 sm:grid-cols-2">
        {MONTHS.map((month) => {
          const items = monthIds[month.slug] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          const isCurrent = month.slug === currentSlug;
          const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
          const illustration = monthIllustration(month.slug);
          return (
            <li key={month.slug}>
              <Link href={lp(`/months/${month.slug}`)} className="lift group grid grid-cols-[24%_minmax(0,1fr)] items-center gap-x-4 border-b border-dashed border-border py-4">
                <span className="journal-photo journal-photo-plain row-span-2 block">
                  <Image
                    src={illustration.src}
                    alt={illustration.alt[locale]}
                    width={640}
                    height={360}
                    sizes="(max-width: 640px) 24vw, 132px"
                    className="h-16 w-full object-cover sm:h-20"
                  />
                </span>
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className={`font-heading text-xl leading-snug group-hover:underline group-hover:underline-offset-4 ${isCurrent ? 'text-[var(--brand-deep)]' : ''}`}>
                    {t(`month.${month.slug}` as TranslationKey)}
                  </span>
                  <span className="num text-xs text-muted-foreground">{locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}</span>
                  {isCurrent && <span className="bg-[var(--brand-solid)] px-1.5 py-0.5 text-xs font-black text-[var(--paper-solid)]">{t('content.currentMonth')}</span>}
                  <span className="num ml-auto flex items-baseline gap-2 text-right">
                    <span className="text-base font-black leading-none">{items.length}</span>
                    <span className="text-xs text-muted-foreground">{done}/{items.length}</span>
                    <ArrowRight size={14} className="translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
                <span className="col-start-2 mt-2 block h-px w-full bg-border" aria-hidden="true">
                  <span className="block h-[3px] -translate-y-px bg-[var(--brand-leaf)] transition-all duration-500" style={{ width: `${pct}%` }} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
