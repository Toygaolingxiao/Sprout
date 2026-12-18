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

const STAGE_COLOR: Record<string, string> = {
  prenatal_care: 'var(--stage-prenatal)',
  pregnancy: 'var(--stage-pregnancy)',
  postpartum: 'var(--stage-postpartum)',
  childcare: 'var(--stage-childcare)',
};

function LeafDecor() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice">
      <path d="M-40 420 C120 300 180 180 150 40 C260 150 240 320 120 420 Z" fill="var(--brand-leaf)" opacity="0.10" />
      <path d="M840 420 C700 320 640 200 680 60 C570 170 590 330 700 420 Z" fill="var(--warm)" opacity="0.10" />
      <path d="M60 420 C140 340 150 260 120 190 C190 260 180 360 130 420 Z" fill="var(--brand-deep)" opacity="0.08" />
      <circle cx="712" cy="70" r="34" fill="var(--warm)" opacity="0.14" />
      <circle cx="92" cy="64" r="20" fill="var(--brand-leaf)" opacity="0.16" />
    </svg>
  );
}

export function HomeContent({ total, stageIds, monthIds, topicCounts }: ContentIndexProps) {
  const { t, lp } = useTranslation();
  const local = useLocalState();
  const done = Object.values(stageIds).flat().filter((id) => local.completed[id]).length;
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-3xl border border-primary/10 px-5 py-12 shadow-[var(--shadow-card)] sm:px-8 sm:py-14 text-center"
        style={{
          background:
            'linear-gradient(to bottom, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))',
        }}
      >
        <LeafDecor />
        <div className="relative">
        <Badge variant="secondary" className="mb-3 gap-1.5">
          <SproutLogo size={14} /> {t('content.noLogin')}
        </Badge>
        <h1 className="mx-auto max-w-2xl text-[30px] font-extrabold leading-[1.3] tracking-tight text-[var(--brand-deep)] dark:text-foreground sm:text-[40px]">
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
        <div className="mt-6 flex justify-center opacity-90">
          <ShareButtons path="/" title={t('content.homeHeroTitle')} />
        </div>
        </div>
      </section>

      {/* Danger signs strip */}
      <Link href={lp('/topics/danger-signs')} className="block">
        <div className="flex items-center gap-3 card-lift rounded-2xl border border-[#e5c4ae] bg-[var(--warm-soft)] px-4 py-3.5 dark:border-orange-900/60">
          <span className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-white/70 dark:bg-black/20"><TriangleAlert size={20} className="text-[#b34a2e]" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#8a3b22] dark:text-orange-200">
              {t('topic.danger-signs')}
            </p>
            <p className="text-xs leading-relaxed text-[#a05236] dark:text-orange-200/80">
              {t('content.dangerStrip')}
            </p>
          </div>
          <span className="text-[#c96f4a]">›</span>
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
                <Card className="card-lift h-full border-t-4" style={{ borderTopColor: STAGE_COLOR[stage.id] }}>
                  <CardContent className="flex h-full flex-col space-y-1.5">
                    <span className="mb-1 flex size-11 items-center justify-center rounded-2xl" style={{ backgroundColor: `color-mix(in srgb, ${STAGE_COLOR[stage.id]} 14%, transparent)`, color: STAGE_COLOR[stage.id] }}>
                      <StageIcon stage={stage.id} size={24} />
                    </span>
                    <p className="font-bold">{t(`stage.${stage.id}` as TranslationKey)}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t(`stage.${stage.id}.desc` as TranslationKey)}
                    </p>
                    <p className="num text-xs font-medium text-muted-foreground">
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
                  className={`card-lift rounded-2xl border px-3.5 py-2.5 text-center ${
                    isCurrent
                      ? 'border-[var(--warm)] bg-[var(--warm-soft)] ring-2 ring-[var(--warm)]/40'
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
              <Card className="card-lift h-full">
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
