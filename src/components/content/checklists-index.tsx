'use client';

import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS } from '@/lib/content-defs';
import type { ContentIndexProps, DeadlineItemProp } from '@/lib/content';
import { ShareSnapshotCard } from '@/components/content/share-snapshot-card';
import { DeadlineCard } from '@/components/content/deadline-card';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';

export function ChecklistsIndex({
  stageIds,
  deadlineItems,
}: Pick<ContentIndexProps, 'stageIds'> & { deadlineItems: readonly DeadlineItemProp[] }) {
  const { t, lp } = useTranslation();
  const local = useLocalState();

  return (
    <div className="space-y-10">
      <div className="border-t border-foreground pt-6">
        <h1 className="text-[clamp(28px,5vw,44px)] font-black leading-[1.2]">{t('checklist.title')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{t('content.localNote')}</p>
      </div>

      <ShareSnapshotCard allIds={Object.values(stageIds).flat()} />

      <DeadlineCard items={deadlineItems} />

      <section>
        <ol className="border-t border-foreground/60">
        {STAGES.map((stage, i) => {
          const items = stageIds[stage.id] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          return (
            <li key={stage.id} className="border-b border-border">
              <Link href={lp(`/checklists/${stage.id}`)} className="group flex items-center gap-4 py-5">
                <span className="num text-sm font-black tracking-[0.2em] text-[var(--brand-deep)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[22px] font-black leading-tight group-hover:underline group-hover:underline-offset-4">
                    {t(`stage.${stage.id}` as TranslationKey)}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {t(`stage.${stage.id}.desc` as TranslationKey)}
                  </span>
                  <span className="mt-3 flex items-center gap-3">
                    <span className="block h-px flex-1 bg-border" aria-hidden="true">
                      <span
                        className="block h-[3px] -translate-y-px bg-[var(--brand-leaf)] transition-all duration-500"
                        style={{ width: `${items.length > 0 ? (done / items.length) * 100 : 0}%` }}
                      />
                    </span>
                    <span className="num w-14 text-right text-xs font-bold text-muted-foreground">
                      {done}/{items.length}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="text-lg text-muted-foreground transition-transform group-hover:translate-x-0.5">›</span>
              </Link>
            </li>
          );
        })}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 border-t border-foreground pt-5 text-[26px] font-black">{t('content.monthsTitle')}</h2>
        <div className="flex flex-wrap gap-2">
          {MONTHS.map((month) => (
            <Link
              key={month.slug}
              href={lp(`/months/${month.slug}`)}
              className="inline-flex min-h-11 items-center border-b border-border px-1 text-sm font-semibold hover:border-primary"
            >
              {t(`month.${month.slug}` as TranslationKey)}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 border-t border-foreground pt-5 text-[26px] font-black">{t('content.topicsTitle')}</h2>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <Link
              key={topic.slug}
              href={lp(`/topics/${topic.slug}`)}
              className="inline-flex min-h-11 items-center border-b border-border px-1 text-sm font-semibold hover:border-primary"
            >
              {t(`topic.${topic.slug}` as TranslationKey)}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
