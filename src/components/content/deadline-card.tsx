'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarPlus, Check, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocalState } from '@/lib/local-progress';
import { buildIcs, deadlineEvents, downloadIcs, type DeadlineEvent } from '@/lib/deadlines';
import { SITE_URL, itemAnchorId } from '@/lib/item-utils';
import { useTranslation } from '@/lib/i18n/context';
import type { DeadlineItemProp } from '@/lib/content';

/** Weekday label for a YYYY-MM-DD date, computed in UTC so it never shifts. */
function weekdayLabel(dateStr: string, locale: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/**
 * Hard-deadline calendar export. Dates derive from the locally stored due
 * date only; the .ics is generated on-device (all-day floating dates).
 */
export function DeadlineCard({ items }: { items: readonly DeadlineItemProp[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const events = useMemo(() => deadlineEvents(local.dueDate), [local.dueDate]);
  const itemById = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  // null = all selected (default); a Set once the user toggles anything.
  const [selected, setSelected] = useState<ReadonlySet<string> | null>(null);
  const isSelected = (itemId: string) => selected === null || selected.has(itemId);
  const selectedEvents = events.filter((e) => isSelected(e.def.itemId));

  function toggle(itemId: string, checked: boolean) {
    const next = new Set(selected ?? events.map((e) => e.def.itemId));
    if (checked) next.add(itemId);
    else next.delete(itemId);
    setSelected(next);
  }

  function exportEvents(list: readonly DeadlineEvent[], filename: string) {
    const ics = buildIcs(
      list.map((event) => {
        const item = itemById.get(event.def.itemId);
        return {
          event,
          locale,
          itemUrl: item
            ? `${SITE_URL}${lp(`/checklists/${item.stage_id}`)}#${itemAnchorId(item.id)}`
            : `${SITE_URL}${lp('/checklists')}`,
          caveat: t('deadline.icsCaveat'),
        };
      }),
    );
    downloadIcs(filename, ics);
  }

  return (
    <section id="deadlines" className="scroll-mt-20 border-y border-border py-5">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <CalendarPlus size={18} className="text-primary" aria-hidden="true" />
        {t('deadline.title')}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t('deadline.desc')}</p>

      {!local.dueDate ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted-foreground">{t('deadline.noDue')}</p>
          <Link
            href={lp('/settings')}
            className="inline-flex min-h-11 items-center bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t('deadline.setDue')}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3 border-l-2 border-[var(--warm)] py-0.5 pl-3 text-xs leading-relaxed text-muted-foreground">
            {t('deadline.basisNote')}
          </p>
          <ul className="mt-2 divide-y divide-border">
            {events.map((event) => {
              const item = itemById.get(event.def.itemId);
              const done = Boolean(local.completed[event.def.itemId]);
              return (
                <li key={event.def.itemId} className="flex items-start gap-3 py-3">
                  <Checkbox
                    checked={isSelected(event.def.itemId)}
                    onCheckedChange={(checked) => toggle(event.def.itemId, checked === true)}
                    className="mt-1 size-5 shrink-0 rounded-[3px]"
                    aria-label={event.def.label[locale]}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug">
                      {item ? (
                        <Link
                          href={`${lp(`/checklists/${item.stage_id}`)}#${itemAnchorId(item.id)}`}
                          className="hover:text-primary hover:underline hover:underline-offset-4"
                        >
                          {event.def.label[locale]}
                        </Link>
                      ) : (
                        event.def.label[locale]
                      )}
                      {done && (
                        <span className="ml-2 inline-flex items-center gap-0.5 align-middle text-xs font-bold text-primary">
                          <Check size={13} aria-hidden="true" />
                          {t('deadline.done')}
                        </span>
                      )}
                    </p>
                    <p className="num mt-0.5 text-sm font-bold">
                      {event.date}
                      <span className="ml-1 text-xs font-medium text-muted-foreground">
                        ({weekdayLabel(event.date, locale)})
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {event.def.basis[locale]}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {event.def.reminderLeadDays
                        .map((days) =>
                          days === 0
                            ? t('deadline.reminderDayOf')
                            : t('deadline.reminder', { days }),
                        )
                        .join(' · ')}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-11 shrink-0 px-3"
                    aria-label={`${t('deadline.exportOne')}: ${event.def.label[locale]}`}
                    onClick={() => exportEvents([event], `sprout-deadline-${event.def.itemId}.ics`)}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span className="hidden sm:inline">.ics</span>
                  </Button>
                </li>
              );
            })}
          </ul>
          <Button
            type="button"
            className="mt-4 min-h-11 px-5 font-bold"
            disabled={selectedEvents.length === 0}
            onClick={() => exportEvents(selectedEvents, 'sprout-deadlines.ics')}
          >
            <CalendarPlus size={15} aria-hidden="true" />
            {t('deadline.exportAll', { n: selectedEvents.length })}
          </Button>
        </>
      )}

      <details className="mt-4">
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-primary">
          {t('deadline.excludedTitle')}
        </summary>
        <p className="pb-2 text-xs leading-relaxed text-muted-foreground">
          {t('deadline.excludedBody')}
        </p>
      </details>
    </section>
  );
}
