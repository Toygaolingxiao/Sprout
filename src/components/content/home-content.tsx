'use client';

import Image from 'next/image';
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
import { ARTICLE_ILLUSTRATIONS, TOPIC_ILLUSTRATIONS, monthIllustration } from '@/lib/illustrations';

/**
 * Home as a Xiaohongshu journal: cream paper, handwritten headings,
 * washi-taped illustrations, and the three post-birth deadlines in rose.
 * Vermillion stays reserved for danger.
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
    <div className="journal-rule flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
      <h2 className="text-[32px] font-normal leading-tight sm:text-[42px]">{title}</h2>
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
      {/* ── Cover: journal headline + illustration, then stamp deadlines ── */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="order-2 lg:order-1">
            <p className="font-heading text-lg text-[var(--brand-deep)]">{t('content.journalScribble')}</p>
            <h1
              className={`mt-2 font-heading font-normal ${
                locale === 'en'
                  ? 'text-[clamp(32px,4.6vw,52px)] leading-[1.2]'
                  : 'text-[clamp(30px,4.6vw,48px)] leading-[1.35]'
              }`}
            >
              {t('content.coverTitle').split('|').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.9] text-foreground/85">
              {t('content.coverLead', { n: total })}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {local.dueDate && currentSlug ? (
                <Link
                  href={lp(`/months/${currentSlug}`)}
                  className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[var(--brand-deep)] font-bold text-[var(--brand-deep)]"
                >
                  {t('content.currentMonth')}：{t(`month.${currentSlug}` as TranslationKey)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href={lp('/months')}
                  className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[var(--brand-deep)] font-bold text-[var(--brand-deep)]"
                >
                  {t('content.coverCtaMonths')}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              <Link
                href={lp('/topics/postpartum-deadlines')}
                className="inline-flex min-h-11 items-center border-b border-dashed border-[var(--ink-soft)] font-bold"
              >
                {t('content.coverCtaDeadlines')}
              </Link>
              <div className="ml-auto">
                <ShareButtons path="/" title={t('content.homeHeroTitle')} />
              </div>
            </div>

            {!local.dueDate && (
              <div className="mt-7 max-w-md border-t border-dashed border-[var(--line)] pt-5">
                <DueDateInline />
              </div>
            )}

            {done > 0 && (
              <div className="mt-6 flex max-w-xl items-baseline gap-4">
                <p className="num shrink-0 text-sm text-muted-foreground">
                  {t('content.progressSummary', { done, total })}
                  <span className="ml-2 font-bold text-foreground">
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

          <div className="journal-photo order-1 block lg:order-2">
            <Image
              src="/illustrations/journal-hero.jpg"
              alt={t('content.journalHeroAlt')}
              width={1152}
              height={864}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="h-auto w-full"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <aside className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 pb-8 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="journal-photo block">
            <Image
              src="/illustrations/journal-stamps.jpg"
              alt={t('content.journalStampsAlt')}
              width={1280}
              height={720}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="h-auto w-full"
            />
          </div>
          <div>
            <h2 className="font-heading text-xl font-normal leading-snug sm:text-2xl">{t('content.deadlineBlockTitle')}</h2>
            <div className="mt-3">
              {deadlines.map((d, i) => (
                <Link
                  key={d.n}
                  href={lp('/topics/postpartum-deadlines')}
                  className={`group flex items-baseline gap-3 border-b border-dashed border-[var(--line)] py-2 ${i === 0 ? 'rise-once' : i === 1 ? 'rise-once-2' : 'rise-once-3'}`}
                >
                  <span className="num shrink-0 whitespace-nowrap text-[52px] font-normal leading-none text-[var(--brand-deep)] sm:text-[64px]">
                    {d.n}
                    <small className="ml-1 text-lg text-[var(--ink-soft)]">{t('content.dayUnit')}</small>
                  </span>
                  <span className="ml-auto min-w-0 text-right text-base font-bold [word-break:keep-all] leading-snug group-hover:underline group-hover:underline-offset-4">
                    {d.label}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm leading-[1.9] text-muted-foreground">{t('content.deadlineBlockNote')}</p>
          </div>
        </aside>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Link href={lp('/topics/danger-signs')} className="group mt-10 grid items-center gap-6 border-y border-dashed border-[var(--line)] py-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <span className="journal-photo block">
            <Image
              src={TOPIC_ILLUSTRATIONS['danger-signs'].src}
              alt={TOPIC_ILLUSTRATIONS['danger-signs'].alt[locale]}
              width={640}
              height={360}
              sizes="(max-width: 640px) 100vw, 420px"
              className="h-auto w-full"
            />
          </span>
          <span>
            <span className="flex items-center gap-2 font-heading text-[26px] font-normal leading-snug text-[var(--shu)] [word-break:keep-all] sm:text-[32px]">
              <TriangleAlert size={22} className="shrink-0" aria-hidden="true" />
              {t('topic.danger-signs')}
            </span>
            <span className="mt-3 block text-sm leading-[1.9] text-muted-foreground group-hover:underline group-hover:underline-offset-4">
              {t('content.dangerStrip')}
            </span>
          </span>
        </Link>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* ── Personal: this week (7) + next deadline (5) ── */}
        {local.dueDate && (
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <ThisWeek dueDate={local.dueDate} weekItems={weekItems} completed={local.completed} currentSlug={currentSlug} />
            </div>
            {nextDeadline && (
              <section className="lg:col-span-5" aria-label={t('content.nextHardDeadline')}>
                <div className="border border-dashed border-[var(--line)] p-6">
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
          className="group mt-14 grid items-center gap-6 border-y border-dashed border-[var(--line)] py-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
        >
          <span className="journal-photo block">
            <Image
              src={TOPIC_ILLUSTRATIONS['foreign-residents-japan'].src}
              alt={TOPIC_ILLUSTRATIONS['foreign-residents-japan'].alt[locale]}
              width={640}
              height={360}
              sizes="(max-width: 640px) 100vw, 420px"
              className="h-auto w-full"
            />
          </span>
          <span>
            <span className="block font-heading text-[26px] font-normal leading-snug [word-break:keep-all] group-hover:underline group-hover:underline-offset-4">
              {t('content.foreignPath')}
            </span>
            <span className="mt-3 block max-w-[62ch] text-sm leading-[1.85] text-muted-foreground">
              {t('content.foreignPathDesc')}
            </span>
          </span>
        </Link>

        {/* ── Stages: four-cell strong grid, unequal columns ── */}
        <section className="mt-20 sm:mt-28">
          <SectionHead title={t('content.stagesMagTitle')} href={lp('/checklists')} linkLabel={t('content.stageListTitle')} />
          <div className="journal-photo mt-8 block">
            <Image
              src="/illustrations/journal-stages.jpg"
              alt={t('content.journalStagesAlt')}
              width={1280}
              height={720}
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="h-auto w-full"
            />
          </div>
          <ol className="mt-4 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => {
              const items = stageIds[stage.id] ?? [];
              const stageDone = items.filter((id) => local.completed[id]).length;
              const pct = items.length > 0 ? Math.round((stageDone / items.length) * 100) : 0;
              return (
                <li key={stage.id} className="border-b border-dashed border-[var(--line)] lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <Link href={lp(`/checklists/${stage.id}`)} className="lift group flex h-full flex-col px-2 py-6 sm:px-5">
                    <span className="font-heading text-[28px] font-normal leading-tight group-hover:underline group-hover:underline-offset-4">
                      {t(`stage.${stage.id}` as TranslationKey)}
                    </span>
                    <span className="mt-3 text-sm leading-[1.9] text-muted-foreground">
                      {t(`stage.${stage.id}.period` as TranslationKey)}
                    </span>
                    <span className="mt-auto pt-5">
                      <span className="block h-px w-full bg-border" aria-hidden="true">
                        <span
                          className="block h-[3px] -translate-y-px bg-[var(--brand-leaf)] transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </span>
                      <span className="num mt-3 flex items-baseline justify-between text-xs text-muted-foreground">
                        <span>{t('content.itemsCount', { n: items.length })}</span>
                        <span className="font-bold">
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

        <section className="mt-16 grid items-center gap-8 sm:mt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="journal-photo block">
            <Image
              src="/illustrations/journal-check.jpg"
              alt={t('content.journalCheckAlt')}
              width={1280}
              height={720}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="font-heading text-2xl leading-snug sm:text-[32px]">{t('content.deadline14')}</p>
            <p className="mt-3 max-w-[42ch] text-sm leading-[1.9] text-muted-foreground">{t('content.deadlineBlockNote')}</p>
            <Link
              href={lp('/topics/postpartum-deadlines')}
              className="mt-3 inline-flex min-h-11 items-center gap-1 font-bold text-[var(--brand-deep)] hover:underline hover:underline-offset-4"
            >
              {t('content.coverCtaDeadlines')}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── Months: left anchor head, right two-column index ── */}
        <section className="mt-20 grid gap-8 sm:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="journal-rule lg:sticky lg:top-20">
              <h2 className="text-[32px] font-normal leading-tight sm:text-[42px]">{t('content.monthsTitle')}</h2>
              <p className="mt-4 max-w-[42ch] text-sm leading-[1.9] text-muted-foreground">{t('content.monthsDesc')}</p>
              <Link
                href={lp('/months')}
                className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-black hover:underline hover:underline-offset-4"
              >
                {t('content.viewGuide')} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {MONTHS.map((month) => {
              const isCurrent = month.slug === currentSlug;
              const count = (monthIds[month.slug] ?? []).length;
              const illustration = monthIllustration(month.slug);
              return (
                <li key={month.slug}>
                  <Link href={lp(`/months/${month.slug}`)} className="lift group grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4">
                    <span className="journal-photo block">
                      <Image
                        src={illustration.src}
                        alt=""
                        width={176}
                        height={99}
                        sizes="88px"
                        className="h-auto w-full"
                      />
                    </span>
                    <span>
                      <span
                        className={`block font-heading text-lg leading-snug group-hover:underline group-hover:underline-offset-4 ${
                          isCurrent ? 'text-[var(--brand-deep)]' : ''
                        }`}
                      >
                        {t(`month.${month.slug}` as TranslationKey)}
                      </span>
                      <span className="num mt-1 flex flex-wrap items-baseline gap-x-3 text-xs text-muted-foreground">
                        <span>{locale === 'zh' ? month.weeksZh : locale === 'en' ? month.weeksEn : month.weeksJa}</span>
                        <span className="font-black text-foreground/70">{count}</span>
                        {isCurrent && (
                          <span className="bg-[var(--brand-solid)] px-1.5 py-0.5 text-[11px] font-black text-[var(--paper-solid)]">
                            {t('content.currentMonth')}
                          </span>
                        )}
                      </span>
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
                className="lift journal-rule group block"
              >
                {TOPIC_ILLUSTRATIONS[topic.slug] && (
                  <span className="journal-photo mb-4 block">
                    <Image
                      src={TOPIC_ILLUSTRATIONS[topic.slug].src}
                      alt={TOPIC_ILLUSTRATIONS[topic.slug].alt[locale]}
                      width={480}
                      height={270}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-auto w-full"
                    />
                  </span>
                )}
                <span className="block font-heading text-[24px] font-normal leading-[1.45] [word-break:keep-all] group-hover:underline group-hover:underline-offset-4">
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
          <h3 className="journal-rule mt-14 text-xl font-normal">{t('content.topicsIndexTitle')}</h3>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {indexTopics.map((topic) => (
              <li key={topic.slug}>
                <Link href={lp(`/topics/${topic.slug}`)} className="lift group block">
                  {TOPIC_ILLUSTRATIONS[topic.slug] && (
                    <span className="journal-photo block">
                      <Image
                        src={TOPIC_ILLUSTRATIONS[topic.slug].src}
                        alt=""
                        width={480}
                        height={270}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="h-auto w-full"
                      />
                    </span>
                  )}
                  <span className="mt-3 flex items-baseline gap-3">
                    <span className="min-w-0 text-[15px] font-bold leading-snug [word-break:keep-all] group-hover:underline group-hover:underline-offset-4">
                      {t(`topic.${topic.slug}` as TranslationKey)}
                    </span>
                    <span className="num ml-auto shrink-0 text-xs text-muted-foreground">
                      {topicCounts[topic.slug] ?? 0}
                    </span>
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
                {ARTICLE_ILLUSTRATIONS[leadArticle.slug] && (
                  <span className="journal-photo mb-5 block">
                    <Image
                      src={ARTICLE_ILLUSTRATIONS[leadArticle.slug].src}
                      alt={ARTICLE_ILLUSTRATIONS[leadArticle.slug].alt[locale]}
                      width={800}
                      height={450}
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="h-auto w-full"
                    />
                  </span>
                )}
                <time dateTime={leadArticle.publishedAt} className="num block text-xs font-bold text-muted-foreground">
                  {formatArticleDate(locale, leadArticle.publishedAt)}
                </time>
                <span className="mt-3 block font-heading text-[32px] font-normal leading-[1.3] group-hover:underline group-hover:underline-offset-4 sm:text-[42px]">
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
                <ArticleRows lang={locale} articles={restArticles} showThumbnails />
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
      <div className="journal-rule">
        <h2 className="text-[28px] font-normal leading-tight sm:text-[36px]">{t('content.thisWeek')}</h2>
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
