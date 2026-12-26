'use client';

import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS, currentMonthSlug, gestationalWeek, monthSlugForOffset, weekWindow } from '@/lib/content-defs';
import type { ContentIndexProps, DeadlineItemProp } from '@/lib/content';
import { useLocalState, toggleCompleted } from '@/lib/local-progress';
import { Checkbox } from '@/components/ui/checkbox';
import { dateForOffset, itemAnchorId, stagePathForItem } from '@/lib/item-utils';
import { recordAccess } from '@/lib/analytics/access-client';
import { useTranslation } from '@/lib/i18n/context';
import { ShareButtons } from '@/components/content/share-buttons';
import { ArticleRows, formatArticleDate, type ArticleSummary } from '@/components/content/article-list';
import { DueDateInline } from '@/components/content/due-date-inline';
import { deadlineEvents } from '@/lib/deadlines';
import { ArrowRight, ArrowUpRight, CalendarDays, TriangleAlert } from 'lucide-react';
import type { TranslationKey } from '@/lib/i18n';

/**
 * Home as a city-office form: white paper with hairline cells, a vertical
 * 母子健康手帳 strip, one plain headline, and the three post-birth deadline
 * numerals set large enough to be the picture. Green is the only accent;
 * vermillion appears only on deadlines and danger.
 */

function SectionHead({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t-[6px] border-foreground pt-5">
      <h2 className="text-[34px] font-black leading-none sm:text-[48px]">{title}</h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold hover:underline hover:underline-offset-4"
        >
          {linkLabel} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function todayLocal(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const FEATURED_TOPIC_SLUGS = ['postpartum-deadlines', 'childbirth-cost', 'omutsu-teikibin-tokyo'] as const;

export function HomeContent({
  total,
  stageIds,
  monthIds,
  topicCounts,
  weekItems,
  articles,
  deadlineItems,
}: ContentIndexProps & { articles: ArticleSummary[]; deadlineItems: DeadlineItemProp[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const done = Object.values(stageIds).flat().filter((id) => local.completed[id]).length;
  const currentSlug = local.dueDate ? currentMonthSlug(local.dueDate) : null;
  const events = deadlineEvents(local.dueDate);
  const today = todayLocal();
  const nextDeadline = events.find((event) => event.date >= today) ?? events[events.length - 1];
  const nextItem = nextDeadline
    ? deadlineItems.find((item) => item.id === nextDeadline.def.itemId)
    : undefined;

  const featuredTopics = FEATURED_TOPIC_SLUGS.map((slug) => TOPICS.find((topic) => topic.slug === slug)).filter(
    (topic): topic is (typeof TOPICS)[number] => Boolean(topic),
  );
  const indexTopics = TOPICS.filter((topic) => !FEATURED_TOPIC_SLUGS.includes(topic.slug as (typeof FEATURED_TOPIC_SLUGS)[number]));
  const [leadArticle, ...restArticles] = articles;

  const deadlines = [
    { n: 14, label: t('content.deadline14') },
    { n: 15, label: t('content.deadline15') },
    { n: 30, label: t('content.deadline30') },
  ];

  return (
    <div className="magazine-wide">
      {/* ── Cover: vertical strip / headline / deadline block (≈6:4) ── */}
      <section className="border-b-2 border-foreground">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[60px_minmax(0,1fr)] lg:grid-cols-[72px_minmax(0,1fr)_380px]">
          <div aria-hidden="true" className="flex items-start justify-center border-r border-border bg-[var(--brand-solid)] py-10 text-[var(--paper-solid)]">
            <span className="vert-strip font-heading text-lg font-black sm:text-2xl">{t('content.vertStrip')}</span>
          </div>

          <div className="form-grid relative px-5 py-12 sm:px-10 sm:py-16">
            <h1
              className={`font-heading font-black ${
                locale === 'en'
                  ? 'text-[clamp(38px,5vw,68px)] leading-[1.05]'
                  : 'text-[clamp(36px,5vw,68px)] leading-[1.18]'
              }`}
            >
              {t('content.coverTitle').split('|').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-[62ch] text-[17px] leading-[1.95] text-foreground/85">
              {t('content.coverLead', { n: total })}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {local.dueDate && currentSlug ? (
                <Link
                  href={lp(`/months/${currentSlug}`)}
                  className="inline-flex min-h-[52px] items-center gap-2 bg-[var(--ink-solid)] px-7 font-black text-[var(--paper-solid)] transition-colors hover:bg-[var(--brand-solid)] dark:bg-[var(--paper-solid)] dark:text-[#402E22] dark:hover:bg-[#93E5A4]"
                >
                  {t('content.currentMonth')}：{t(`month.${currentSlug}` as TranslationKey)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={lp('/months')}
                  className="inline-flex min-h-[52px] items-center gap-2 bg-[var(--ink-solid)] px-7 font-black text-[var(--paper-solid)] transition-colors hover:bg-[var(--brand-solid)] dark:bg-[var(--paper-solid)] dark:text-[#402E22] dark:hover:bg-[#93E5A4]"
                >
                  {t('content.coverCtaMonths')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              <Link
                href={lp('/topics/postpartum-deadlines')}
                className="inline-flex min-h-[52px] items-center border-2 border-foreground bg-background px-6 font-black transition-colors hover:bg-[var(--paper-deep)]"
              >
                {t('content.coverCtaDeadlines')}
              </Link>
              <div className="ml-auto">
                <ShareButtons path="/" title={t('content.homeHeroTitle')} />
              </div>
            </div>

            {!local.dueDate && (
              <div className="mt-9 max-w-md border-t border-border pt-5">
                <DueDateInline />
              </div>
            )}

            {done > 0 && (
              <div className="mt-7 flex max-w-xl items-baseline gap-4">
                <p className="num shrink-0 text-sm text-muted-foreground">
                  {t('content.progressSummary', { done, total })}
                  <span className="ml-2 font-black text-foreground">
                    {total > 0 ? Math.round((done / total) * 100) : 0}%
                  </span>
                </p>
                <div className="h-px flex-1 bg-border" aria-hidden="true">
                  <div
                    className="h-[3px] -translate-y-px bg-[var(--brand-leaf)] transition-all duration-500"
                    style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            )}

          </div>

          <aside className="tape-top relative col-span-2 bg-[var(--brand-solid)] px-6 py-9 text-[var(--paper-solid)] sm:px-9 lg:col-span-1 lg:py-11">
            <h2 className="text-lg font-black leading-snug">{t('content.deadlineBlockTitle')}</h2>
            <div className="mt-3">
              {deadlines.map((d, i) => (
                <Link
                  key={d.n}
                  href={lp('/topics/postpartum-deadlines')}
                  className={`group flex items-baseline gap-3 border-b border-[var(--paper-solid)]/25 py-1 ${i === 0 ? 'rise-once' : i === 1 ? 'rise-once-2' : 'rise-once-3'}`}
                >
                  <span className="num shrink-0 whitespace-nowrap text-[84px] font-black leading-none tracking-tight sm:text-[112px]">
                    {d.n}
                    <small className="ml-1 text-2xl font-black text-[#FFC531]">{t('content.dayUnit')}</small>
                  </span>
                  <span className="ml-auto min-w-0 text-right text-base font-bold [word-break:keep-all] sm:text-lg leading-snug group-hover:underline group-hover:underline-offset-4">
                    {d.label}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-sm leading-[1.9] text-[var(--paper-solid)]/75">{t('content.deadlineBlockNote')}</p>
          </aside>
        </div>
      </section>

      {/* ── Danger strip: full-bleed vermillion ── */}
      <Link href={lp('/topics/danger-signs')} className="group block bg-[var(--shu-solid)] text-[var(--paper-solid)]">
        <span className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="flex items-center gap-2 text-base font-black sm:text-xl">
            <TriangleAlert size={20} className="shrink-0" aria-hidden="true" />
            {t('topic.danger-signs')}
          </span>
          <span className="text-right text-[13px] font-bold leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-base">
            {t('content.dangerStrip')}
          </span>
        </span>
      </Link>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* ── Personal: this week (7) + next deadline (5) ── */}
        {local.dueDate && (
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <ThisWeek dueDate={local.dueDate} weekItems={weekItems} completed={local.completed} currentSlug={currentSlug} />
            </div>
            {nextDeadline && (
              <section className="lg:col-span-5" aria-label={t('content.nextHardDeadline')}>
                <div className="border border-foreground/60 p-6">
                  <p className="text-sm font-black text-[var(--shu)]">{t('content.nextHardDeadline')}</p>
                  <p className="mt-3 font-heading text-[24px] font-black leading-snug">
                    {nextItem ? (
                      <Link
                        href={`${lp(`/checklists/${nextItem.stage_id}`)}#${itemAnchorId(nextItem.id)}`}
                        className="hover:underline hover:underline-offset-4"
                      >
                        {nextDeadline.def.label[locale]}
                      </Link>
                    ) : (
                      nextDeadline.def.label[locale]
                    )}
                  </p>
                  <p className="num mt-3 text-[32px] font-black leading-none">{nextDeadline.date}</p>
                  <p className="mt-3 max-w-[62ch] text-[13px] leading-relaxed text-muted-foreground">
                    {nextDeadline.def.basis[locale]}
                  </p>
                  <Link
                    href={lp('/topics/postpartum-deadlines')}
                    className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-black text-[var(--shu)] hover:underline hover:underline-offset-4"
                  >
                    {t('content.viewDeadlines')}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ── Foreign-residents path: editorial row ── */}
        <Link
          href={lp('/topics/foreign-residents-japan')}
          className="group mt-14 grid items-baseline gap-2 border-y border-foreground/60 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] sm:gap-8"
        >
          <span className="font-heading text-[26px] font-black leading-tight group-hover:underline group-hover:underline-offset-4">
            {t('content.foreignPath')}
          </span>
          <span className="max-w-[62ch] text-sm leading-[1.85] text-muted-foreground">
            {t('content.foreignPathDesc')}
          </span>
          <ArrowUpRight
            size={22}
            className="hidden shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
            aria-hidden="true"
          />
        </Link>

        {/* ── Stages: four-cell strong grid, unequal columns ── */}
        <section className="mt-20 sm:mt-28">
          <SectionHead title={t('content.stagesMagTitle')} href={lp('/checklists')} linkLabel={t('content.stageListTitle')} />
          <ol className="mt-8 grid gap-px border border-foreground/60 bg-foreground/25 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_0.95fr]">
            {STAGES.map((stage, i) => {
              const items = stageIds[stage.id] ?? [];
              const stageDone = items.filter((id) => local.completed[id]).length;
              const pct = items.length > 0 ? Math.round((stageDone / items.length) * 100) : 0;
              const dark = i === STAGES.length - 1;
              return (
                <li key={stage.id} className={dark ? 'bg-[var(--ink-solid)] text-[var(--paper-solid)]' : i === 0 ? 'bg-[var(--brand-solid)] text-[var(--paper-solid)]' : 'bg-background'}>
                  <Link href={lp(`/checklists/${stage.id}`)} className="lift group flex h-full flex-col p-6 sm:min-h-[248px] sm:p-7">
                    <span className="font-heading text-[38px] font-black leading-tight group-hover:underline group-hover:underline-offset-4">
                      {t(`stage.${stage.id}` as TranslationKey)}
                    </span>
                    <span className={`mt-3 text-sm leading-[1.85] ${dark || i === 0 ? 'text-[var(--paper-solid)]/80' : 'text-muted-foreground'}`}>
                      {t(`stage.${stage.id}.period` as TranslationKey)}
                    </span>
                    <span className="mt-auto pt-6">
                      <span className={`block h-px w-full ${dark || i === 0 ? 'bg-[var(--paper-solid)]/30' : 'bg-border'}`} aria-hidden="true">
                        <span
                          className={`block h-[3px] -translate-y-px transition-all duration-500 ${i === 0 ? 'bg-[var(--paper-solid)]' : 'bg-[var(--brand-leaf)]'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className={`num mt-3 flex items-baseline justify-between text-xs ${dark || i === 0 ? 'text-[var(--paper-solid)]/80' : 'text-muted-foreground'}`}>
                        <span>{t('content.itemsCount', { n: items.length })}</span>
                        <span className="font-black">
                          {stageDone}/{items.length}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Months: left anchor head, right two-column index ── */}
        <section className="mt-20 grid gap-8 sm:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="border-t-[6px] border-foreground pt-5 lg:sticky lg:top-20">
              <h2 className="text-[34px] font-black leading-none sm:text-[48px]">{t('content.monthsTitle')}</h2>
              <p className="mt-4 max-w-[42ch] text-sm leading-[1.9] text-muted-foreground">{t('content.monthsDesc')}</p>
              <Link
                href={lp('/months')}
                className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-black hover:underline hover:underline-offset-4"
              >
                {t('content.viewGuide')} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ol className="sm:columns-2 sm:gap-12 lg:col-span-8">
            {MONTHS.map((month) => {
              const isCurrent = month.slug === currentSlug;
              const count = (monthIds[month.slug] ?? []).length;
              return (
                <li key={month.slug} className="break-inside-avoid border-b border-border">
                  <Link href={lp(`/months/${month.slug}`)} className="group flex min-h-11 items-baseline gap-3 py-3">
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 translate-y-[-1px] ${isCurrent ? 'bg-[var(--brand-solid)]' : 'bg-border'}`}
                    />
                    <span
                      className={`font-heading text-lg leading-snug group-hover:underline group-hover:underline-offset-4 ${
                        isCurrent ? 'font-black text-[var(--brand-deep)]' : 'font-bold'
                      }`}
                    >
                      {t(`month.${month.slug}` as TranslationKey)}
                    </span>
                    {isCurrent && (
                      <span className="shrink-0 bg-[var(--brand-solid)] px-1.5 py-0.5 text-[11px] font-black text-[var(--paper-solid)]">
                        {t('content.currentMonth')}
                      </span>
                    )}
                    <span className="num ml-auto shrink-0 text-xs text-muted-foreground">
                      {locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}
                      <span className="ml-3 font-black text-foreground/70">{count}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Topics: featured three + index ── */}
        <section id="topics" className="mt-20 scroll-mt-20 sm:mt-28">
          <SectionHead title={t('content.topicsMagTitle')} />
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {featuredTopics.map((topic) => (
              <Link
                key={topic.slug}
                href={lp(`/topics/${topic.slug}`)}
                className="lift group block border-t-[6px] border-foreground pt-5"
              >
                <span className="block font-heading text-[24px] font-black leading-[1.45] group-hover:underline group-hover:underline-offset-4">
                  {t(`topic.${topic.slug}` as TranslationKey)}
                </span>
                <span className="mt-3 line-clamp-3 block text-sm leading-[1.85] text-muted-foreground">
                  {locale === 'zh' ? topic.introZh : locale === 'en' ? topic.introEn : topic.introJa}
                </span>
                <span className="num mt-4 block text-xs font-bold text-muted-foreground">
                  {t('content.itemsCount', { n: topicCounts[topic.slug] ?? 0 })}
                </span>
              </Link>
            ))}
          </div>
          <h3 className="mt-14 text-xl font-black">{t('content.topicsIndexTitle')}</h3>
          <ol className="mt-3 grid gap-x-12 border-t border-foreground/60 sm:grid-cols-2 lg:grid-cols-3">
            {indexTopics.map((topic) => (
              <li key={topic.slug} className="border-b border-border">
                <Link href={lp(`/topics/${topic.slug}`)} className="group flex min-h-11 items-baseline gap-3 py-3">
                  <span className="min-w-0 text-[15px] font-bold leading-snug group-hover:underline group-hover:underline-offset-4">
                    {t(`topic.${topic.slug}` as TranslationKey)}
                  </span>
                  <span className="num ml-auto shrink-0 text-xs text-muted-foreground">
                    {topicCounts[topic.slug] ?? 0}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Articles: lead story (7) + rows (5) ── */}
        {leadArticle && (
          <section className="mt-20 sm:mt-28">
            <SectionHead title={t('content.articlesTitle')} href={lp('/articles')} linkLabel={t('content.viewAllArticles')} />
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
              <Link href={lp(`/articles/${leadArticle.slug}`)} className="group relative block lg:col-span-7">
                <time dateTime={leadArticle.publishedAt} className="num block text-xs font-bold text-muted-foreground">
                  {formatArticleDate(locale, leadArticle.publishedAt)}
                </time>
                <span className="mt-3 block font-heading text-[32px] font-black leading-[1.3] group-hover:underline group-hover:underline-offset-4 sm:text-[42px]">
                  {leadArticle.title}
                </span>
                <span className="mt-4 block max-w-[62ch] text-[15px] leading-[1.9] text-muted-foreground">
                  {leadArticle.description}
                </span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-black text-[var(--brand-deep)]">
                  {t('content.viewGuide')}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
              <div className="lg:col-span-5">
                <ArticleRows lang={locale} articles={restArticles} />
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

type WeekItem = ContentIndexProps['weekItems'][number];
const WEEK_VISIBLE = 6;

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
      <li key={item.id} className="flex items-start gap-3 border-b border-border py-3">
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
          className="relative mt-0.5 size-6 shrink-0 rounded-none after:absolute after:-inset-2.5 after:content-['']"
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
    <section aria-label={t('content.thisWeek')}>
      <div className="border-t-[6px] border-foreground pt-5">
        <h2 className="text-[30px] font-black leading-none sm:text-[40px]">{t('content.thisWeek')}</h2>
      </div>
      <p className="mb-1 mt-3 text-[13px] leading-relaxed text-muted-foreground">
        {week !== null && (
            <span className="mr-2 font-black text-[var(--brand-deep)]">
            {t('content.gestationalWeek', { w: week })}
          </span>
        )}
        {t('content.thisWeekNote')}
      </p>
      {cohort.length === 0 && next ? (
        <p className="border-b border-border py-3 text-[15px] font-semibold">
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
              className="flex min-h-11 items-center gap-1 text-sm font-black hover:underline hover:underline-offset-4"
            >
              {t('content.thisWeekMore', { n: hiddenCount })}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
          {doneItems.length > 0 && (
            <details className="border-b border-border">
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
