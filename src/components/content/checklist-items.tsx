'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CategoryFilter } from '@/components/checklists/category-filter';
import { GenderFilter } from '@/components/checklists/gender-filter';
import { SponsorLinks } from '@/components/checklists/sponsor-links';
import { ProgressOverview } from '@/components/checklists/progress-overview';
import { CalendarDays, ChevronDown, ChevronRight, Download, HeartHandshake, Mars, PartyPopper, TriangleAlert, Venus } from 'lucide-react';
import { ShareButtons } from '@/components/content/share-buttons';
import Image from 'next/image';
import { EMPTY_DONE_ILLUSTRATION, EMPTY_SEARCH_ILLUSTRATION } from '@/lib/illustrations';
import { CATEGORIES, CATEGORY_MAP } from '@/data/seed/categories';
import { DANGER_SIGN_IDS, monthSlugForOffset } from '@/lib/content-defs';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { useLocalState, toggleCompleted } from '@/lib/local-progress';
import { recordAccess } from '@/lib/analytics/access-client';
import { SITE_URL, dateForOffset, itemAnchorId, stagePathForItem } from '@/lib/item-utils';
import { DEADLINE_BY_ITEM_ID, buildIcs, downloadIcs } from '@/lib/deadlines';
import type { DisplayItem } from '@/lib/content';
import type { CategoryId, TargetGender } from '@/types';

interface ChecklistItemsProps {
  items: DisplayItem[];
  /** Show stage badge + link to the stage page anchor (month/topic pages). */
  showStage?: boolean;
  showSponsorLinks?: boolean;
  /** Topic pages: keep the curated timeline order instead of regrouping by
   *  category (grouping pushed e.g. water-breaking to the bottom of
   *  danger-signs and disagreed with the ItemList JSON-LD order). */
  preserveOrder?: boolean;
  /** Danger-signs: no search/filter UI between the intro and the first item. */
  hideFilters?: boolean;
  /** Topic/stage pages: collapse search/filters so items start above the fold. */
  collapsibleFilters?: boolean;
  /** Postpartum month 1: group by hard deadlines / recovery / other paperwork. */
  groupPostpartum?: boolean;
  /** Danger-signs: no progress box above the first sign. */
  hideProgress?: boolean;
  /** Item title heading level: 2 on flat (preserveOrder) pages where no
   *  h2 group heading precedes items, so headings never skip a level. */
  itemHeadingLevel?: 2 | 3;
}

export function ChecklistItems({
  items,
  showStage = false,
  showSponsorLinks = false,
  preserveOrder = false,
  hideFilters = false,
  collapsibleFilters = false,
  groupPostpartum = false,
  hideProgress = false,
  itemHeadingLevel = 3,
}: ChecklistItemsProps) {
  const { locale, t, lp } = useTranslation();
  const lpDanger = lp('/topics/danger-signs');
  const local = useLocalState();
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [genderFilter, setGenderFilter] = useState<TargetGender | 'all'>('all');
  const [onlyIncomplete, setOnlyIncomplete] = useState(false);
  // 「为她做的事」: strictly target_gender === 'male' (the husband's own
  // tasks), unlike the gender filter's "for men" which also keeps 'both'.
  // Shared links can land pre-filtered (?for=her); the toggle overrides it.
  const [forHerOnly, setForHerOnly] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('for') !== 'her') return;
    const timer = setTimeout(() => setForHerOnly(true), 0);
    return () => clearTimeout(timer);
  }, []);
  const [query, setQuery] = useState('');

  // Shared item links (#item-<id>) must land on the item even when hydration
  // shifts layout after the browser's initial anchor jump.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#item-')) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      const timer = setTimeout(() => el.scrollIntoView({ block: 'start' }), 50);
      return () => clearTimeout(timer);
    }
  }, []);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (categoryFilter !== 'all' && item.category_id !== categoryFilter) return false;
        if (forHerOnly && item.target_gender !== 'male') return false;
        if (
          !forHerOnly &&
          genderFilter !== 'all' &&
          item.target_gender !== genderFilter &&
          item.target_gender !== 'both'
        ) {
          return false;
        }
        if (onlyIncomplete && local.completed[item.id]) return false;
        const q = query.trim().toLowerCase();
        if (q) {
          const hay = `${item.title} ${item.description ?? ''} ${item.tips ?? ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    [items, categoryFilter, genderFilter, forHerOnly, onlyIncomplete, query, local.completed],
  );

  const grouped = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        groupItems: filtered.filter((item) => item.category_id === cat.id),
      })).filter((g) => g.groupItems.length > 0),
    [filtered],
  );
  // Anonymous search event, debounced: term truncated, contact-like input
  // (email / long digit runs) never leaves the device.
  const lastSearch = useRef('');
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2 || q === lastSearch.current) return;
    const timer = setTimeout(() => {
      if (/[@]/.test(q) || /\d{7,}/.test(q)) return;
      lastSearch.current = q;
      recordAccess('search', { query: q.slice(0, 40), results: filtered.length });
    }, 1200);
    return () => clearTimeout(timer);
  }, [query, filtered.length]);

  const hasDangerItem = items.some((item) =>
    (DANGER_SIGN_IDS as readonly string[]).includes(item.id),
  );
  // On the danger-signs page itself the CTA would link to itself.
  const isDangerPage =
    items.length > 0 &&
    items.every((item) => (DANGER_SIGN_IDS as readonly string[]).includes(item.id));

  const progressItems = items.map((item) => ({
    category_id: item.category_id,
    completed: Boolean(local.completed[item.id]),
  }));

  const forHerItems = items.filter((item) => item.target_gender === 'male');
  const forHerDone = forHerItems.filter((item) => local.completed[item.id]).length;
  // Hidden when there is nothing to narrow to (no male items on this page,
  // or the page already is the for-her list).
  const showForHerToggle =
    !hideFilters && forHerItems.length > 0 && forHerItems.length < items.length;

  const filterControls = (
    <>
      <search>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('content.searchPlaceholder')}
        aria-label={t('content.searchPlaceholder')}
        className="h-11 w-full rounded-none border-0 border-b border-input bg-transparent px-1 text-sm outline-none focus:border-primary"
      />
      </search>
      <CategoryFilter value={categoryFilter} onChange={setCategoryFilter} />
      <div className="flex flex-wrap items-center gap-2">
        <GenderFilter value={genderFilter} onChange={setGenderFilter} />
        <Button
          type="button"
          variant={onlyIncomplete ? 'default' : 'outline'}
          size="sm"
          className="min-h-11 text-xs"
          aria-pressed={onlyIncomplete}
          onClick={() => setOnlyIncomplete((v) => !v)}
        >
          {t('content.onlyIncomplete')}
        </Button>
      </div>
    </>
  );

  return (
    // display:contents so the sticky filter bar's containing block is the
    // page <main> (which includes ad + footer); otherwise the bar gets
    // pushed up under the fixed header when scrolled to the page bottom.
    <div className="contents">
      {!hideProgress && (
        <div className="mt-4 border-y border-border py-3 max-[22.5rem]:mt-2 max-[22.5rem]:py-2">
          <ProgressOverview items={progressItems} compact />
          <p className="mt-2 hidden reading-note text-muted-foreground sm:block">{t('content.localNote')}</p>
        </div>
      )}

      {showForHerToggle && (
        <div className="mt-4">
          <button
            type="button"
            aria-pressed={forHerOnly}
            onClick={() => setForHerOnly((v) => !v)}
            className={`flex min-h-11 w-full flex-wrap items-center gap-x-3 gap-y-1 border border-dashed px-4 py-2.5 text-left ${
              forHerOnly
                ? 'border-[var(--brand-solid)] bg-[var(--brand-solid)] text-[var(--paper-solid)]'
                : 'border-[var(--brand-deep)] bg-[var(--sticky)] text-[var(--sticky-ink)]'
            }`}
          >
            <HeartHandshake size={18} className="shrink-0" aria-hidden="true" />
            <span className="font-bold [word-break:keep-all]">{t('forHer.title')}</span>
            <span className="num text-sm font-bold">
              {forHerDone}/{forHerItems.length}
            </span>
            <span className="ml-auto text-sm font-semibold [word-break:keep-all]">
              {forHerOnly ? t('forHer.showAll') : t('forHer.onlyNote')}
            </span>
          </button>
        </div>
      )}

      {!hideFilters &&
        (collapsibleFilters ? (
          <details className="mt-2 border-b border-border">
            <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-primary">
              {t('content.filterToggle')}
            </summary>
            <div className="space-y-2 pb-3">{filterControls}</div>
          </details>
        ) : (
          <div className="sticky top-14 z-30 -mx-4 mt-4 space-y-2 bg-background/90 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6">
            {filterControls}
          </div>
        ))}

      {hasDangerItem && !isDangerPage && (
        <Link
          href={lpDanger}
          className="mt-5 flex min-h-11 items-center gap-2 border-l-2 border-[var(--warm)] py-1 pl-4 text-sm font-bold text-[#A03A1E] hover:underline hover:underline-offset-4 dark:text-orange-200 max-[22.5rem]:mt-2"
        >
          <TriangleAlert size={17} className="flex-shrink-0 text-[#C23B22]" aria-hidden="true" /> {t('content.dangerCta')} ›
        </Link>
      )}

      {items.length > 0 && progressItems.every((i) => i.completed) && (
        <div className="mt-5">
          <figure className="journal-photo mx-auto block max-w-md">
            <Image src={EMPTY_DONE_ILLUSTRATION.src} alt={EMPTY_DONE_ILLUSTRATION.alt[locale]} width={1280} height={720} sizes="(max-width: 640px) 100vw, 448px" className="h-auto w-full" loading="lazy" />
          </figure>
          <p className="mt-4 border-y border-primary/30 py-3 text-center text-sm font-semibold">
            <PartyPopper size={16} className="mr-1.5 inline align-[-2px] text-primary" aria-hidden="true" />{t('content.completed')} {items.length}/{items.length}
          </p>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-8">
          <figure className="journal-photo mx-auto block max-w-md">
            <Image src={EMPTY_SEARCH_ILLUSTRATION.src} alt={EMPTY_SEARCH_ILLUSTRATION.alt[locale]} width={1280} height={720} sizes="(max-width: 640px) 100vw, 448px" className="h-auto w-full" loading="lazy" />
          </figure>
          <p className="mt-4 text-center text-sm text-muted-foreground">{t('checklist.noTasks')}</p>
        </div>
      ) : preserveOrder ? (
        <ul className="mt-2">
          {filtered.map((item) => (
            <li key={item.id} className="list-none">
              <ChecklistItemCard
                item={item}
                completed={Boolean(local.completed[item.id])}
                dueDate={local.dueDate}
                showStage={showStage}
                headingLevel={itemHeadingLevel}
              />
            </li>
          ))}
        </ul>
      ) : groupPostpartum ? (
        postpartumGroups(filtered, t).map(({ key, title, groupItems }) => (
          <section key={key} className="mt-6 max-[22.5rem]:mt-3">
            <h2 className="flex items-baseline gap-3 border-t border-foreground/70 pt-3 section-title font-extrabold">
              {title}
              <span className="num ml-auto text-sm font-bold text-muted-foreground">{groupItems.length}</span>
            </h2>
            <ul>
              {groupItems.map((item) => (
                <li key={item.id} className="list-none">
                  <ChecklistItemCard
                    item={item}
                    completed={Boolean(local.completed[item.id])}
                    dueDate={local.dueDate}
                    showStage={showStage}
                    headingLevel={itemHeadingLevel}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        grouped.map(({ cat, groupItems }) => (
          <section key={cat.id} className="mt-6 max-[22.5rem]:mt-3">
            <h2 className="flex items-baseline gap-3 border-t border-foreground/70 pt-3 section-title">
              <span aria-hidden className="size-2 shrink-0 translate-y-[-1px]" style={{ backgroundColor: cat.color }} />
              {t(`category.${cat.id}` as TranslationKey)}
              <span className="num ml-auto text-sm font-bold text-muted-foreground">{groupItems.length}</span>
            </h2>
            <ul>
              {groupItems.map((item) => (
                <li key={item.id} className="list-none">
                  <ChecklistItemCard
                    item={item}
                    completed={Boolean(local.completed[item.id])}
                    dueDate={local.dueDate}
                    showStage={showStage}
                    headingLevel={itemHeadingLevel}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      {(showSponsorLinks || categoryFilter === 'shopping') && (
        <div className="mt-5">
          <SponsorLinks categoryFilter={showSponsorLinks ? 'shopping' : categoryFilter} />
        </div>
      )}
    </div>
  );
}

function ChecklistItemCard({
  item,
  completed,
  dueDate,
  showStage,
  headingLevel = 3,
}: {
  item: DisplayItem;
  completed: boolean;
  dueDate: string | null;
  showStage: boolean;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const { locale, t, lp } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  // Title/description/tips arrive pre-localized from the server page.
  const { title, description, tips } = item;
  const category = CATEGORY_MAP[item.category_id];
  const isDanger = (DANGER_SIGN_IDS as readonly string[]).includes(item.id);
  const monthSlug = monthSlugForOffset(item.days_offset);
  const targetDate =
    dueDate && item.days_offset !== null && item.days_offset !== undefined
      ? dateForOffset(dueDate, item.days_offset)
      : null;
  // Hard deadline (distinct from the 目安日 above): only for curated items
  // whose deadline date follows from the due date. See src/lib/deadlines.ts.
  const deadlineDef = DEADLINE_BY_ITEM_ID.get(item.id);
  const deadlineDate = dueDate && deadlineDef ? deadlineDef.dateForDueDate(dueDate) : null;

  function handleDeadlineExport() {
    if (!deadlineDef || !deadlineDate) return;
    downloadIcs(
      `sprout-deadline-${item.id}.ics`,
      buildIcs([
        {
          event: { def: deadlineDef, date: deadlineDate },
          locale,
          itemUrl: `${SITE_URL}${lp(stagePathForItem(item))}`,
          caveat: t('deadline.icsCaveat'),
        },
      ]),
    );
  }

  function handleToggle() {
    toggleCompleted(item.id);
    // Anonymous usage event: template id + dimensions + new state only.
    recordAccess('checklist_toggle', {
      item: item.id,
      stage: item.stage_id,
      month: monthSlug,
      category: item.category_id,
      checked: !completed,
    });
  }

  return (
    <article
      id={itemAnchorId(item.id)}
      className={`checklist-item scroll-mt-56 border-b border-border transition-colors target:bg-primary/5 ${
        isDanger && !completed ? 'border-l-2 border-l-[var(--warm)] pl-3' : ''
      }`}
    >
      <div className="flex items-start gap-3 py-4">
        <Checkbox
          checked={completed}
          onCheckedChange={handleToggle}
          className={`relative mt-0.5 size-6 rounded-none after:absolute after:-inset-[11px] after:content-[''] ${completed ? "check-pop" : ""}`}
          aria-label={title}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <Heading className="py-1 text-[15px] font-bold leading-snug">
              <button
                type="button"
                onClick={handleToggle}
                aria-pressed={completed}
                className={`cursor-pointer text-left ${completed ? 'text-muted-foreground line-through' : ''}`}
              >
                {title}
              </button>
            </Heading>
            {category && (
              <span className="inline-flex items-center text-xs font-bold text-muted-foreground">
                {t(`category.${category.id}` as TranslationKey)}
              </span>
            )}
            {item.target_gender !== 'both' && (
              <Badge variant="outline" className="px-1.5 py-0 text-xs">
                {item.target_gender === 'female' ? <Venus size={11} aria-hidden="true" /> : <Mars size={11} aria-hidden="true" />}
                {item.target_gender === 'female' ? t('gender.femaleLabel') : t('gender.maleLabel')}
              </Badge>
            )}
            {showStage && (
              <Link href={lp(stagePathForItem(item))} className="inline-flex min-h-11 items-center">
                <Badge variant="secondary" className="px-2 py-1 text-xs">
                  {t(`stage.${item.stage_id}` as TranslationKey)}
                </Badge>
              </Link>
            )}
          </div>
          {description && <p className="reading-copy mt-2 text-muted-foreground">{description}</p>}
          {targetDate && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays size={12} aria-hidden="true" /> {t('content.targetDate')}: {targetDate}
            </p>
          )}
          {deadlineDate && (
            <p className="num mt-1 flex flex-wrap items-center gap-x-2 text-xs font-bold text-[#A03A1E] dark:text-orange-200">
              <span className="inline-flex items-center gap-1">
                <TriangleAlert size={12} aria-hidden="true" />
                {t('deadline.chip', { date: deadlineDate })}
              </span>
              <button
                type="button"
                onClick={handleDeadlineExport}
                aria-label={`${t('deadline.exportOne')}: ${title}`}
                className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline hover:underline-offset-4"
              >
                <Download size={12} aria-hidden="true" /> .ics
              </button>
            </p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-1">
            {tips && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="flex min-h-11 items-center gap-1 px-1 text-xs font-medium text-primary transition-colors hover:underline hover:underline-offset-4"
              >
                {expanded ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                <span>{expanded ? t('checklist.hideTip') : t('checklist.showTip')}</span>
              </button>
            )}
            <ShareButtons compact path={stagePathForItem(item)} title={title} />
            {monthSlug && (
              <Link
                href={lp(`/months/${monthSlug}#${itemAnchorId(item.id)}`)}
                className="flex min-h-11 items-center px-1 text-xs font-medium text-primary transition-colors hover:underline hover:underline-offset-4"
              >
                <CalendarDays size={13} className="mr-1" aria-hidden="true" /> {t(`month.${monthSlug}` as TranslationKey)} · {t('content.viewInMonth')} ›
              </Link>
            )}
          </div>
        </div>
      </div>
      {tips && (
        <div
          hidden={!expanded}
          className="mb-5 ml-9 border-l border-border py-1 pl-4 sm:ml-9"
        >
          <p className="mb-2 text-xs font-bold tracking-wide" style={{ color: 'var(--theme-tip-title)' }}>
            {t('checklist.tipTitle')}
          </p>
          <TipsList text={tips} />
          {item.source && (
            <p className="pt-1 text-xs leading-relaxed text-muted-foreground">{item.source}</p>
          )}
        </div>
      )}
    </article>
  );
}


/** Render tips as a structured list: one line per point in the source text.
 *  【見出し】 lines become sub-headings, 出典/来源/Source lines become a
 *  small source note, other lines become bullets (leading ・/- stripped). */
function TipsList({ text }: { text: string }) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  return (
    <div style={{ color: 'var(--theme-tip-text)' }}>
      <ul className="reading-copy space-y-2">
        {lines.map((line, i) => {
          if (/^【.+】/.test(line)) {
            return (
              <li key={i} className="list-none pt-1.5 font-bold first:pt-0">
                <Linkify text={line} />
              </li>
            );
          }
          if (/^(出典|来源|Source)[:：]/.test(line)) {
            return (
              <li key={i} className="list-none pt-1 text-xs leading-relaxed text-muted-foreground">
                <Linkify text={line} />
              </li>
            );
          }
          const body = line.replace(/^[・\-•]\s*/, '');
          return (
            <li key={i} className="relative pl-4">
              <span aria-hidden className="absolute left-0 top-0 opacity-60">・</span>
              <Linkify text={body} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function postpartumGroups(
  items: DisplayItem[],
  t: (key: TranslationKey) => string,
): { key: string; title: string; groupItems: DisplayItem[] }[] {
  const deadlineIds = new Set(DEADLINE_BY_ITEM_ID.keys());
  const deadlines = items.filter((item) => deadlineIds.has(item.id));
  const recovery = items.filter(
    (item) => !deadlineIds.has(item.id) && item.category_id === 'health',
  );
  const paperwork = items.filter(
    (item) =>
      !deadlineIds.has(item.id) &&
      (item.category_id === 'procedure' || item.category_id === 'money'),
  );
  const other = items.filter(
    (item) =>
      !deadlineIds.has(item.id) &&
      item.category_id !== 'health' &&
      item.category_id !== 'procedure' &&
      item.category_id !== 'money',
  );
  return [
    { key: 'deadlines', title: t('content.monthGroupDeadlines'), groupItems: deadlines },
    { key: 'recovery', title: t('content.monthGroupRecovery'), groupItems: recovery },
    { key: 'paperwork', title: t('content.monthGroupPaperwork'), groupItems: paperwork },
    { key: 'other', title: t('content.monthGroupOther'), groupItems: other },
  ].filter((group) => group.groupItems.length > 0);
}

const URL_SPLIT_REGEX = /(https?:\/\/[^\s]+)/g;
const URL_EXACT_REGEX = /^https?:\/\/[^\s]+$/;

function getLinkLabel(url: string) {
  try {
    const parsed = new URL(url);
    return decodeURIComponent(parsed.pathname.replace(/^\/search\//, '') || url);
  } catch {
    return url;
  }
}

function Linkify({ text }: { text: string }) {
  const parts = text.split(URL_SPLIT_REGEX);
  return (
    <>
      {parts.map((part, i) =>
        URL_EXACT_REGEX.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:underline hover:underline-offset-4"
          >
            {getLinkLabel(part)}
          </a>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
