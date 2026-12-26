'use client';

import Image from 'next/image';
import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS } from '@/lib/content-defs';
import type { ContentIndexProps, DeadlineItemProp } from '@/lib/content';
import { ShareSnapshotCard } from '@/components/content/share-snapshot-card';
import { DeadlineCard } from '@/components/content/deadline-card';
import { PageIllustration } from '@/components/content/page-illustration';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { CHECKLISTS_INDEX_ILLUSTRATION, STAGE_ILLUSTRATIONS, TOPIC_ILLUSTRATIONS, monthIllustration } from '@/lib/illustrations';

export function ChecklistsIndex({
  stageIds,
  deadlineItems,
}: Pick<ContentIndexProps, 'stageIds'> & { deadlineItems: readonly DeadlineItemProp[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();

  return (
    <div className="space-y-10">
      <div className="journal-rule">
        <h1 className="text-[clamp(32px,5.5vw,48px)] font-normal leading-[1.28]">{t('checklist.title')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{t('content.localNote')}</p>
      </div>

      <PageIllustration illustration={CHECKLISTS_INDEX_ILLUSTRATION} locale={locale} />

      <ShareSnapshotCard allIds={Object.values(stageIds).flat()} />

      <DeadlineCard items={deadlineItems} />

      <section>
        <ol className="grid gap-8 sm:grid-cols-2">
        {STAGES.map((stage) => {
          const items = stageIds[stage.id] ?? [];
          const done = items.filter((id) => local.completed[id]).length;
          const illustration = STAGE_ILLUSTRATIONS[stage.id];
          return (
            <li key={stage.id}>
              <Link href={lp(`/checklists/${stage.id}`)} className="lift group block">
                {illustration && (
                  <span className="journal-photo block">
                    <Image
                      src={illustration.src}
                      alt={illustration.alt[locale]}
                      width={640}
                      height={360}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="h-auto w-full"
                    />
                  </span>
                )}
                <span className="mt-4 block font-heading text-[26px] font-normal leading-tight group-hover:underline group-hover:underline-offset-4">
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
              </Link>
            </li>
          );
        })}
        </ol>
      </section>

      <section>
        <h2 className="journal-rule mb-6 text-[28px] font-normal">{t('content.monthsTitle')}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {MONTHS.map((month) => {
            const illustration = monthIllustration(month.slug);
            return (
              <Link
                key={month.slug}
                href={lp(`/months/${month.slug}`)}
                className="lift group block"
              >
                <span className="journal-photo block">
                  <Image
                    src={illustration.src}
                    alt=""
                    width={320}
                    height={180}
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="h-auto w-full"
                  />
                </span>
                <span className="mt-2 block text-sm font-semibold group-hover:underline group-hover:underline-offset-4">
                  {t(`month.${month.slug}` as TranslationKey)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="journal-rule mb-6 text-[28px] font-normal">{t('content.topicsTitle')}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => {
            const illustration = TOPIC_ILLUSTRATIONS[topic.slug];
            return (
              <Link
                key={topic.slug}
                href={lp(`/topics/${topic.slug}`)}
                className="lift group block"
              >
                {illustration && (
                  <span className="journal-photo block">
                    <Image
                      src={illustration.src}
                      alt=""
                      width={480}
                      height={270}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="h-auto w-full"
                    />
                  </span>
                )}
                <span className="mt-3 block text-sm font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                  {t(`topic.${topic.slug}` as TranslationKey)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
