'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS } from '@/lib/content-defs';
import type { ContentIndexProps, DeadlineItemProp } from '@/lib/content';
import { ShareSnapshotCard } from '@/components/content/share-snapshot-card';
import { DeadlineCard } from '@/components/content/deadline-card';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { StageIcon } from '@/components/brand/sprout-logo';

export function ChecklistsIndex({
  stageIds,
  deadlineItems,
}: Pick<ContentIndexProps, 'stageIds'> & { deadlineItems: readonly DeadlineItemProp[] }) {
  const { t, lp } = useTranslation();
  const local = useLocalState();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold">{t('checklist.title')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('content.localNote')}</p>
      </div>

      <ShareSnapshotCard allIds={Object.values(stageIds).flat()} />

      <DeadlineCard items={deadlineItems} />

      <section className="grid gap-3">
        {STAGES.map((stage) => {
          const items = stageIds[stage.id] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          return (
            <Link key={stage.id} href={lp(`/checklists/${stage.id}`)}>
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex items-center gap-3 py-4">
                  <StageIcon stage={stage.id} size={30} className="text-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{t(`stage.${stage.id}` as TranslationKey)}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t(`stage.${stage.id}.desc` as TranslationKey)}
                    </p>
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
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">{t('content.monthsTitle')}</h2>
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
        <h2 className="mb-3 text-lg font-bold">{t('content.topicsTitle')}</h2>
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
