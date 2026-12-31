'use client';

import Image from 'next/image';
import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS } from '@/lib/content-defs';
import type { ContentIndexProps, DeadlineItemProp } from '@/lib/content';
import { ShareSnapshotCard } from '@/components/content/share-snapshot-card';
import { ShareToHusband } from '@/components/content/share-to-husband';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { DeadlineCard } from '@/components/content/deadline-card';
import { PageIllustration } from '@/components/content/page-illustration';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { CHECKLISTS_INDEX_ILLUSTRATION, STAGE_ILLUSTRATIONS, monthIllustration } from '@/lib/illustrations';

export function ChecklistsIndex({
  stageIds,
  forHerIds,
  deadlineItems,
}: Pick<ContentIndexProps, 'stageIds'> & {
  forHerIds: readonly string[];
  deadlineItems: readonly DeadlineItemProp[];
}) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="journal-rule">
        <h1 className="page-title">{t('checklist.title')}</h1>
        <p className="mt-3 reading-copy text-muted-foreground">{t('content.localNote')}</p>
      </div>

      {/* Husband's own list first: strictly target_gender=male, checkable. */}
      <section className="border border-dashed border-[var(--brand-deep)] bg-[var(--sticky)] px-4 py-4 text-[var(--sticky-ink)] sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Link href={lp('/checklists/for-her')} className="group min-w-0 flex-1">
            <span className="flex items-center gap-2 font-bold [word-break:keep-all] group-hover:underline group-hover:underline-offset-4">
              <HeartHandshake size={18} className="shrink-0" aria-hidden="true" />
              {t('forHer.title')}
              <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-sm leading-relaxed">
              {t('forHer.lead')}
              <span className="num ml-2 font-bold">
                {forHerIds.filter((id) => local.completed[id]).length}/{forHerIds.length}
              </span>
            </span>
          </Link>
          <ShareToHusband />
        </div>
      </section>

      <PageIllustration illustration={CHECKLISTS_INDEX_ILLUSTRATION} locale={locale} variant="banner" className="hidden md:block" />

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
                      sizes="(max-width: 640px) calc(100vw - 32px), 540px"
                      className="h-24 w-full object-cover sm:h-36"
                    />
                  </span>
                )}
                <span className="section-title mt-4 block group-hover:underline group-hover:underline-offset-4">
                  {t(`stage.${stage.id}` as TranslationKey)}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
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

      <DeadlineCard items={deadlineItems} />
      <ShareSnapshotCard allIds={Object.values(stageIds).flat()} />

      <section>
        <h2 className="journal-rule mb-4 section-title">{t('content.monthsTitle')}</h2>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {MONTHS.map((month) => {
            const illustration = monthIllustration(month.slug);
            return (
              <Link
                key={month.slug}
                href={lp(`/months/${month.slug}`)}
                className="group grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 border-b border-dashed border-[var(--line)] py-2.5"
              >
                <span className="journal-photo journal-photo-plain block">
                  <Image
                    src={illustration.src}
                    alt=""
                    width={176}
                    height={99}
                    sizes="88px"
                    className="h-auto w-full"
                  />
                </span>
                <span className="block text-sm font-semibold group-hover:underline group-hover:underline-offset-4">
                  {t(`month.${month.slug}` as TranslationKey)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="journal-rule mb-4 section-title">{t('content.topicsTitle')}</h2>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <Link
              key={topic.slug}
              href={lp(`/topics/${topic.slug}`)}
              className="group flex min-h-11 items-center border-b border-dashed border-[var(--line)] py-2"
            >
              <span className="block text-sm font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">
                {t(`topic.${topic.slug}` as TranslationKey)}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
