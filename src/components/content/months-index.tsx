'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MONTHS, currentMonthSlug } from '@/lib/content-defs';
import type { ContentIndexProps } from '@/lib/content';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { CalendarDays, MapPin } from 'lucide-react';

export function MonthsIndex({ monthIds }: Pick<ContentIndexProps, 'monthIds'>) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="flex items-center gap-2 text-[26px] font-bold leading-snug"><CalendarDays size={26} className="text-primary" aria-hidden="true" />{t('content.monthsTitle')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('content.monthsDesc')}</p>
        {!local.dueDate && (
          <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays size={13} aria-hidden="true" />
            <Link href={lp('/settings')} className="font-medium text-primary hover:underline">
              {t('content.setDueDate')}
            </Link>
          </p>
        )}
      </div>
      <div className="grid gap-3">
        {MONTHS.map((month) => {
          const items = monthIds[month.slug] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          const isCurrent = month.slug === currentSlug;
          return (
            <Link key={month.slug} href={lp(`/months/${month.slug}`)}>
              <Card
                className={`transition-shadow hover:shadow-md ${
                  isCurrent ? 'ring-2 ring-primary/50' : ''
                }`}
              >
                <CardContent className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">
                        {t(`month.${month.slug}` as TranslationKey)}
                      </p>
                      <span className="text-xs text-muted-foreground">{locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}</span>
                      {isCurrent && <Badge className="h-4 gap-0.5 px-1.5 text-[10px]"><MapPin size={10} aria-hidden="true" />{t('content.currentMonth')}</Badge>}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress
                        value={items.length > 0 ? (done / items.length) * 100 : 0}
                        className="h-1.5 flex-1"
                      />
                      <span className="w-14 text-right text-xs text-muted-foreground">
                        {done}/{items.length}
                      </span>
                    </div>
                  </div>
                  <span className="text-lg text-muted-foreground">›</span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
