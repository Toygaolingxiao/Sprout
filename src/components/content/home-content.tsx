'use client';

import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS, currentMonthSlug, gestationalWeek, monthSlugForOffset, weekWindow } from '@/lib/content-defs';
import type { ContentIndexProps } from '@/lib/content';
import { useLocalState, toggleCompleted } from '@/lib/local-progress';
import { Checkbox } from '@/components/ui/checkbox';
import { dateForOffset, itemAnchorId, stagePathForItem } from '@/lib/item-utils';
import { recordAccess } from '@/lib/analytics/access-client';
import { useTranslation } from '@/lib/i18n/context';
import { ShareButtons } from '@/components/content/share-buttons';
import { ArticleRows, type ArticleSummary } from '@/components/content/article-list';
import { SproutLogo, StageIcon } from '@/components/brand/sprout-logo';
import { ArrowRight, ArrowUpRight, CalendarDays, TriangleAlert } from 'lucide-react';
import type { TranslationKey } from '@/lib/i18n';

const STAGE_COLOR: Record<string, string> = {
  prenatal_care: 'var(--stage-prenatal)',
  pregnancy: 'var(--stage-pregnancy)',
  postpartum: 'var(--stage-postpartum)',
  childcare: 'var(--stage-childcare)',
};

function SectionHead({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-2 flex items-end justify-between gap-4 border-t-2 border-foreground/80 pt-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-1 text-[22px] font-bold leading-tight tracking-tight">{title}</h2>
      </div>
      {href && linkLabel && (
        <Link href={href} className="flex min-h-11 shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
          {linkLabel} <ArrowRight size={13} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function HomeContent({ total, stageIds, monthIds, topicCounts, weekItems, articles }: ContentIndexProps & { articles: ArticleSummary[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const done = Object.values(stageIds).flat().filter((id) => local.completed[id]).length;
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;

  return (
    <div>
      {/* Hero — editorial masthead, left aligned, hairlines instead of a box */}
      <section className="relative pb-8 pt-4 sm:pt-8">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow flex items-center gap-2">
            <SproutLogo size={15} /> Sprout — {t('content.noLogin')}
          </p>
          <p className="num hidden text-xs text-muted-foreground sm:block">{total} items</p>
        </div>
        <h1 className="mt-6 max-w-2xl text-[34px] font-extrabold leading-[1.25] tracking-tight text-[var(--brand-deep)] dark:text-foreground sm:text-[46px] sm:leading-[1.2]">
          {t('content.homeHeroTitle')}
        </h1>
        <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-xl text-[15px] leading-[1.9] text-muted-foreground">
            {t('content.homeHeroDesc')}
          </p>
          <p className="num text-left sm:text-right">
            <span className="block text-[44px] font-extrabold leading-none tracking-tight text-[var(--brand-deep)] dark:text-foreground">{total}</span>
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t('content.itemsCount', { n: total }).replace(String(total), '').trim() || 'items'}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border py-4">
          {currentSlug ? (
            <Link href={lp(`/months/${currentSlug}`)} className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
              {t('content.currentMonth')}：{t(`month.${currentSlug}` as TranslationKey)}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <>
              <Link href={lp('/months')} className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
                {t('content.monthsTitle')} <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href={lp('/checklists')} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                {t('content.stageListTitle')}
              </Link>
            </>
          )}
          {!local.dueDate && (
            <Link href={lp('/settings')} className="inline-flex min-h-11 items-center text-xs font-medium text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary">
              {t('content.setDueDate')}
            </Link>
          )}
          <div className="ml-auto">
            <ShareButtons path="/" title={t('content.homeHeroTitle')} />
          </div>
        </div>

        {done > 0 && (
          <div className="mt-5 flex items-baseline gap-4">
            <p className="num text-sm text-muted-foreground">
              {t('content.progressSummary', { done, total })}
              <span className="ml-2 font-bold text-foreground">{total > 0 ? Math.round((done / total) * 100) : 0}%</span>
            </p>
            <div className="h-px flex-1 bg-border" aria-hidden="true">
              <div className="h-px bg-[var(--brand-leaf)] transition-all duration-500" style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }} />
            </div>
          </div>
        )}
      </section>

      {/* This week — only when a due date is set; new visitors see the
          plain hero entrances above, undisturbed. */}
      {local.dueDate && (
        <ThisWeek dueDate={local.dueDate} weekItems={weekItems} completed={local.completed} currentSlug={currentSlug} />
      )}

      {/* Danger signs — quote-rule note, not a banner box */}
      <Link href={lp('/topics/danger-signs')} className="group block border-l-2 border-[var(--warm)] py-1 pl-4">
        <p className="flex items-center gap-2 text-[15px] font-bold text-[#8a3b22] dark:text-orange-200">
          <TriangleAlert size={16} className="shrink-0 text-[#b34a2e]" aria-hidden="true" />
          {t('topic.danger-signs')}
          <ArrowUpRight size={15} className="text-[var(--warm)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </p>
        <p className="mt-0.5 text-[13px] leading-relaxed text-[#a05236] dark:text-orange-200/80">
          {t('content.dangerStrip')}
        </p>
      </Link>

      {/* Stages — numbered index rows on a hairline timeline */}
      <section className="mt-12">
        <SectionHead eyebrow="Stages" title={t('content.stageListTitle')} />
        <ol>
          {STAGES.map((stage, i) => {
            const items = stageIds[stage.id] ?? [];
            const stageDone = items.filter((id) => local.completed[id]).length;
            const pct = items.length > 0 ? Math.round((stageDone / items.length) * 100) : 0;
            return (
              <li key={stage.id} className="border-b border-border">
                <Link href={lp(`/checklists/${stage.id}`)} className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 py-5 sm:gap-x-6">
                  <span className="num text-sm font-bold" style={{ color: STAGE_COLOR[stage.id] }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span style={{ color: STAGE_COLOR[stage.id] }} className="translate-y-0.5"><StageIcon stage={stage.id} size={18} /></span>
                      <span className="text-xl font-bold tracking-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4" style={{ textDecorationColor: STAGE_COLOR[stage.id] }}>
                        {t(`stage.${stage.id}` as TranslationKey)}
                      </span>
                      <span className="text-[13px] text-muted-foreground">{t(`stage.${stage.id}.desc` as TranslationKey)}</span>
                    </span>
                    <span className="mt-3 block h-px w-full bg-border" aria-hidden="true">
                      <span className="block h-px transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: STAGE_COLOR[stage.id] }} />
                    </span>
                  </span>
                  <span className="num text-right">
                    <span className="block text-2xl font-extrabold leading-none tracking-tight">{items.length}</span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">{stageDone}/{items.length}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Months — magazine contents rows with week ranges */}
      <section className="mt-12">
        <SectionHead eyebrow="Month by month" title={t('content.monthsTitle')} href={lp('/months')} linkLabel={t('content.viewGuide')} />
        <p className="mb-2 text-[13px] text-muted-foreground">{t('content.monthsDesc')}</p>
        <ol className="sm:columns-2 sm:gap-10">
          {MONTHS.map((month) => {
            const isCurrent = month.slug === currentSlug;
            const count = (monthIds[month.slug] ?? []).length;
            return (
              <li key={month.slug} className="break-inside-avoid border-b border-border/70">
                <Link href={lp(`/months/${month.slug}`)} className="group flex min-h-11 items-baseline gap-3 py-2.5">
                  <span aria-hidden="true" className={`size-1.5 shrink-0 translate-y-[-2px] rounded-full ${isCurrent ? 'bg-[var(--warm)]' : 'bg-border'}`} />
                  <span className={`text-[15px] ${isCurrent ? 'font-extrabold text-[#8a3b22] dark:text-orange-200' : 'font-semibold'} group-hover:underline group-hover:underline-offset-4`}>
                    {t(`month.${month.slug}` as TranslationKey)}
                  </span>
                  {isCurrent && <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--warm)]">{t('content.currentMonth')}</span>}
                  <span className="num ml-auto text-xs text-muted-foreground">
                    {locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}
                    <span className="ml-3 font-semibold text-foreground/70">{count}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Topics — index rows */}
      <section className="mt-12">
        <SectionHead eyebrow="Topics" title={t('content.topicsTitle')} />
        <ol>
          {TOPICS.map((topic, i) => (
            <li key={topic.slug} className="border-b border-border">
              <Link href={lp(`/topics/${topic.slug}`)} className="group flex items-baseline gap-4 py-4">
                <span className="num text-xs font-bold text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[17px] font-bold tracking-tight group-hover:underline group-hover:underline-offset-4">
                  {t(`topic.${topic.slug}` as TranslationKey)}
                </span>
                <span className="num ml-auto shrink-0 whitespace-nowrap text-sm text-muted-foreground">
                  {t('content.itemsCount', { n: topicCounts[topic.slug] ?? 0 })}
                </span>
                <ArrowUpRight size={15} className="shrink-0 translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Articles — latest summaries assembled server-side (see [lang]/page) */}
      {articles.length > 0 && (
        <section className="mt-12">
          <SectionHead eyebrow="Articles" title={t('content.articlesTitle')} href={lp('/articles')} linkLabel={t('content.viewAllArticles')} />
          <p className="mb-2 text-[13px] text-muted-foreground">{t('content.articlesDesc')}</p>
          <ArticleRows lang={locale} articles={articles} />
        </section>
      )}
    </div>
  );
}

type WeekItem = ContentIndexProps['weekItems'][number];
const WEEK_VISIBLE = 6;

/**
 * 「今週やること」: the anchor cohort whose target date is within a week
 * either way (see weekWindow in content-defs for why the window is ±7d).
 * Incomplete first (capped, with a view-all path), completed folded into
 * a details element. Checks write to the same local store as every other
 * page, keyed by template id, so state is consistent across topics.
 * Renders nothing for implausible due dates (far future / long past).
 */
function ThisWeek({
  dueDate,
  weekItems,
  completed,
  currentSlug,
}: {
  dueDate: string;
  weekItems: WeekItem[];
  completed: Record<string, string>;
  currentSlug: string | null;
}) {
  const { t, lp } = useTranslation();
  const win = weekWindow(dueDate);
  if (!win) return null;
  const cohort = weekItems.filter(
    (i) => i.days_offset > win.startExclusive && i.days_offset <= win.endInclusive,
  );
  const incomplete = cohort.filter((i) => !completed[i.id]);
  const doneItems = cohort.filter((i) => completed[i.id]);
  const visible = incomplete.slice(0, WEEK_VISIBLE);
  const hiddenCount = incomplete.length - visible.length;
  const next = cohort.length === 0
    ? weekItems.find((i) => i.days_offset > win.endInclusive)
    : undefined;
  if (cohort.length === 0 && !next) return null;
  const week = gestationalWeek(dueDate);
  const viewAllHref = currentSlug ? lp(`/months/${currentSlug}`) : lp('/checklists');

  function row(item: WeekItem, isDone: boolean) {
    const monthSlug = monthSlugForOffset(item.days_offset);
    const href = monthSlug
      ? lp(`/months/${monthSlug}#${itemAnchorId(item.id)}`)
      : lp(stagePathForItem(item));
    return (
      <li key={item.id} className="flex items-start gap-3 border-b border-border/70 py-3">
        <Checkbox
          checked={isDone}
          onCheckedChange={() => {
            toggleCompleted(item.id);
            recordAccess('checklist_toggle', {
              item: item.id,
              stage: item.stage_id,
              month: monthSlug,
              category: item.category_id,
              checked: !isDone,
            });
          }}
          className="relative mt-0.5 size-6 shrink-0 rounded-[3px] after:absolute after:-inset-2.5 after:content-['']"
          aria-label={item.title}
        />
        <span className="min-w-0 flex-1">
          <Link
            href={href}
            className={`block py-0.5 text-[15px] font-semibold leading-snug hover:underline hover:underline-offset-4 ${isDone ? 'text-muted-foreground line-through' : ''}`}
          >
            {item.title}
          </Link>
          <span className="num mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays size={12} aria-hidden="true" />
            {t('content.targetDate')}: {dateForOffset(dueDate, item.days_offset)}
          </span>
        </span>
      </li>
    );
  }

  return (
    <section className="mt-10" aria-label={t('content.thisWeek')}>
      <SectionHead eyebrow="This week" title={t('content.thisWeek')} />
      <p className="mb-1 text-[13px] leading-relaxed text-muted-foreground">
        {week !== null && (
          <span className="mr-2 font-bold text-[#8a3b22] dark:text-orange-200">
            {t('content.gestationalWeek', { w: week })}
          </span>
        )}
        {t('content.thisWeekNote')}
      </p>
      {cohort.length === 0 && next ? (
        <p className="border-b border-border/70 py-3 text-[15px] font-semibold">
          <Link href={viewAllHref} className="hover:underline hover:underline-offset-4">
            {t('content.thisWeekNext', {
              date: dateForOffset(dueDate, next.days_offset),
              title: next.title,
            })}
          </Link>
        </p>
      ) : (
        <>
          {incomplete.length === 0 && (
            <p className="py-3 text-[15px] font-semibold">{t('content.thisWeekAllDone')}</p>
          )}
          <ol>{visible.map((item) => row(item, false))}</ol>
          {hiddenCount > 0 && (
            <Link
              href={viewAllHref}
              className="flex min-h-11 items-center gap-1 text-sm font-bold text-primary hover:underline hover:underline-offset-4"
            >
              {t('content.thisWeekMore', { n: hiddenCount })}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
          {doneItems.length > 0 && (
            <details className="border-b border-border/70">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted-foreground">
                {t('content.thisWeekDone', { n: doneItems.length })}
              </summary>
              <ol>{doneItems.map((item) => row(item, true))}</ol>
            </details>
          )}
        </>
      )}
    </section>
  );
}
