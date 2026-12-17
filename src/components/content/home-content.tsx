'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ShareButtons } from '@/components/content/share-buttons';
import { STAGES } from '@/data/seed/stages';
import { CHECKLIST_TEMPLATES } from '@/data/seed/templates';
import { MONTHS, TOPICS, currentMonthSlug, templatesForMonth, templatesForTopic } from '@/lib/content';
import { useLocalState } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';

export function HomeContent() {
  const { t } = useTranslation();
  const local = useLocalState();
  const total = CHECKLIST_TEMPLATES.length;
  const done = CHECKLIST_TEMPLATES.filter((item) => local.completed[item.id]).length;
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        className="rounded-2xl px-5 py-8 text-center"
        style={{
          background:
            'linear-gradient(to bottom, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))',
        }}
      >
        <Badge variant="secondary" className="mb-3">
          🌱 {t('content.noLogin')}
        </Badge>
        <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {t('content.homeHeroTitle')}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('content.homeHeroDesc')}
        </p>
        {currentSlug ? (
          <Link
            href={`/months/${currentSlug}`}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[var(--shadow-raised)] transition-transform hover:scale-[1.02]"
          >
            📍 {t('content.currentMonth')}：{t(`month.${currentSlug}` as TranslationKey)} ›
          </Link>
        ) : (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              href="/months"
              className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[var(--shadow-raised)] transition-transform hover:scale-[1.02]"
            >
              🗓️ {t('content.monthsTitle')}
            </Link>
            <Link
              href="/checklists"
              className="inline-flex min-h-12 items-center rounded-full border border-primary/40 bg-background/70 px-6 text-sm font-bold text-primary transition-colors hover:bg-background"
            >
              ✅ {t('content.stageListTitle')}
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
          <p className="mt-4 text-xs text-muted-foreground">
            📅{' '}
            <Link href="/settings" className="font-medium text-primary hover:underline">
              {t('content.setDueDate')}
            </Link>
          </p>
        )}
        <div className="mt-5 flex justify-center">
          <ShareButtons path="/" title={t('content.homeHeroTitle')} />
        </div>
      </section>

      {/* Danger signs strip */}
      <Link href="/topics/danger-signs" className="block">
        <div className="flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 transition-shadow hover:shadow-md dark:bg-red-950/30">
          <span className="text-2xl">⚠️</span>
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
        <h2 className="mb-3 text-lg font-bold">{t('content.stageListTitle')}</h2>
        <div className="grid grid-cols-2 gap-3">
          {STAGES.map((stage) => {
            const items = CHECKLIST_TEMPLATES.filter((i) => i.stage_id === stage.id);
            const stageDone = items.filter((i) => local.completed[i.id]).length;
            return (
              <Link key={stage.id} href={`/checklists/${stage.id}`}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="space-y-1.5 py-4">
                    <span className="text-3xl">{stage.emoji}</span>
                    <p className="font-bold">{t(`stage.${stage.id}` as TranslationKey)}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t(`stage.${stage.id}.desc` as TranslationKey)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t('content.itemsCount', { n: items.length })} · {stageDone}/{items.length}
                    </p>
                    <Progress
                      value={items.length > 0 ? (stageDone / items.length) * 100 : 0}
                      className="h-1.5"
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
          <h2 className="text-lg font-bold">{t('content.monthsTitle')}</h2>
          <Link href="/months" className="text-xs font-medium text-primary hover:underline">
            {t('content.viewGuide')} ›
          </Link>
        </div>
        <p className="mb-3 text-xs text-muted-foreground">{t('content.monthsDesc')}</p>
        <div className="scroll-fade-right">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
            {MONTHS.map((month) => {
              const isCurrent = month.slug === currentSlug;
              const count = templatesForMonth(month.slug).length;
              return (
                <Link
                  key={month.slug}
                  href={`/months/${month.slug}`}
                  className={`flex-shrink-0 rounded-xl border px-3 py-2.5 text-center transition-shadow hover:shadow-md ${
                    isCurrent
                      ? 'border-primary bg-primary/10 ring-2 ring-primary/40'
                      : 'bg-card'
                  }`}
                >
                  <p className="text-sm font-bold whitespace-nowrap">
                    {t(`month.${month.slug}` as TranslationKey)}
                  </p>
                  <p className="text-[11px] whitespace-nowrap text-muted-foreground">
                    {isCurrent ? `📍 ${t('content.currentMonth')} · ` : ''}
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
        <h2 className="mb-3 text-lg font-bold">{t('content.topicsTitle')}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {TOPICS.map((topic) => (
            <Link key={topic.slug} href={`/topics/${topic.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="space-y-1 py-4">
                  <p className="text-sm font-bold">
                    {topic.slug === 'danger-signs' ? '⚠️ ' : topic.slug === 'shopping' ? '🛒 ' : '📋 '}
                    {t(`topic.${topic.slug}` as TranslationKey)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t('content.itemsCount', { n: templatesForTopic(topic.slug).length })}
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
