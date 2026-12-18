'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ShareButtons } from '@/components/content/share-buttons';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS, currentMonthSlug } from '@/lib/content-defs';
import type { ContentIndexProps } from '@/lib/content';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import { SproutLogo, StageIcon } from '@/components/brand/sprout-logo';
import { CalendarDays, CircleCheck, ClipboardList, MapPin, ShoppingCart, TriangleAlert } from 'lucide-react';
import type { TranslationKey } from '@/lib/i18n';

export function HomeContent({ total, stageIds, monthIds, topicCounts }: ContentIndexProps) {
  const { t, lp } = useTranslation();
  const local = useLocalState();
  const done = Object.values(stageIds).flat().filter((id) => local.completed[id]).length;
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        className="rounded-2xl px-5 py-10 sm:px-8 text-center"
        style={{
          background:
            'linear-gradient(to bottom, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))',
        }}
      >
        <Badge variant="secondary" className="mb-3 gap-1.5">
          <SproutLogo size={14} /> {t('content.noLogin')}
        </Badge>
        <h1 className="text-[28px] font-extrabold leading-snug tracking-tight sm:text-4xl">
          {t('content.homeHeroTitle')}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('content.homeHeroDesc')}
        </p>
        {currentSlug ? (
          <Link
            href={lp(`/months/${currentSlug}`)}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[var(--shadow-raised)] transition-transform hover:scale-[1.02]"
          >
            <MapPin size={16} aria-hidden="true" /> {t('content.currentMonth')}：{t(`month.${currentSlug}` as TranslationKey)} ›
          </Link>
        ) : (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href={lp('/months')}
              className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[var(--shadow-raised)] transition-transform hover:scale-[1.02]"
            >
              <CalendarDays size={16} aria-hidden="true" /> {t('content.monthsTitle')}
            </Link>
            <Link
              href={lp('/checklists')}
              className="inline-flex min-h-12 items-center rounded-full border border-primary/40 bg-background/70 px-6 text-sm font-bold text-primary transition-colors hover:bg-background"
            >
              <CircleCheck size={16} aria-hidden="true" /> {t('content.stageListTitle')}
            </Link>
          </div>
        )}
        {done > 0 && (
        <div className="mx-auto mt-5 max-w-sm space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t('content.progressSummary', { done, total })}</span>
            <span>{total > 0 ? Math.round((done / total) * 100) : 0}%</span>
          </div>
          <Progress value={total > 0 ? (done / total) * 100 : 0} className="h-2.5" />
        </div>
        )}
        {!local.dueDate && (
          <p className="mt-4 flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <CalendarDays size={13} aria-hidden="true" />
            <Link href={lp('/settings')} className="font-medium text-primary hover:underline">
              {t('content.setDueDate')}
            </Link>
          </p>
        )}
        <div className="mt-5 flex justify-center">
          <ShareButtons path="/" title={t('content.homeHeroTitle')} />
        </div>
      </section>

      {/* Danger signs strip */}
      <Link href={lp('/topics/danger-signs')} className="block">
        <div className="flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 transition-shadow hover:shadow-md dark:bg-red-950/30">
          <TriangleAlert size={26} className="flex-shrink-0 text-red-600" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-red-700 dark:text-red-300">
              {t('topic.danger-signs')}
            </p>
            <p className="text-xs leading-relaxed text-red-600/80 dark:text-red-300/80">
              {t('content.dangerStrip')}
            </p>
          </div>
          <span className="text-red-400">›</span>
        </div>
      </Link>

      {/* Stages */}
      <section>
        <h2 className="mb-4 text-xl font-bold">{t('content.stageListTitle')}</h2>
        <div className="grid grid-cols-2 gap-3">
          {STAGES.map((stage) => {
            const items = stageIds[stage.id] ?? [];
            const stageDone = items.filter((id) => local.completed[id]).length;
            return (
              <Link key={stage.id} href={lp(`/checklists/${stage.id}`)}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col space-y-1.5">
                    <StageIcon stage={stage.id} size={26} className="text-primary" />
                    <p className="font-bold">{t(`stage.${stage.id}` as TranslationKey)}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t(`stage.${stage.id}.desc` as TranslationKey)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t('content.itemsCount', { n: items.length })} · {stageDone}/{items.length}
                    </p>
                    <Progress
                      value={items.length > 0 ? (stageDone / items.length) * 100 : 0}
                      className="mt-auto h-1.5"
                    />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Months rail */}
      <section>
        <div className="mb-1 flex items-baseline justify-between">
          <h2 className="text-xl font-bold">{t('content.monthsTitle')}</h2>
          <Link href={lp('/months')} className="text-xs font-medium text-primary hover:underline">
            {t('content.viewGuide')} ›
          </Link>
        </div>
        <p className="mb-3 text-xs text-muted-foreground">{t('content.monthsDesc')}</p>
        <div>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map((month) => {
              const isCurrent = month.slug === currentSlug;
              const count = (monthIds[month.slug] ?? []).length;
              return (
                <Link
                  key={month.slug}
                  href={lp(`/months/${month.slug}`)}
                  className={`rounded-xl border px-3 py-2.5 text-center transition-shadow hover:shadow-md ${
                    isCurrent
                      ? 'border-primary bg-primary/10 ring-2 ring-primary/40'
                      : 'bg-card'
                  }`}
                >
                  <p className="text-sm font-bold whitespace-nowrap">
                    {t(`month.${month.slug}` as TranslationKey)}
                  </p>
                  <p className="text-[11px] whitespace-nowrap text-muted-foreground">
                    {isCurrent ? `${t('content.currentMonth')} · ` : ''}
                    {t('content.itemsCount', { n: count })}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section>
        <h2 className="mb-4 text-xl font-bold">{t('content.topicsTitle')}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {TOPICS.map((topic) => (
            <Link key={topic.slug} href={lp(`/topics/${topic.slug}`)}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="space-y-1">
                  <p className="text-[15px] font-bold leading-snug">
                    <span className="flex items-center gap-1.5">
                      {topic.slug === 'danger-signs' ? <TriangleAlert size={17} className="flex-shrink-0 text-red-600" aria-hidden="true" /> : topic.slug === 'shopping' ? <ShoppingCart size={17} className="flex-shrink-0 text-primary" aria-hidden="true" /> : <ClipboardList size={17} className="flex-shrink-0 text-primary" aria-hidden="true" />}
                      {t(`topic.${topic.slug}` as TranslationKey)}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t('content.itemsCount', { n: topicCounts[topic.slug] ?? 0 })}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
