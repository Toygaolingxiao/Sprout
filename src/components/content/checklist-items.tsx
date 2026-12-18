'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CategoryFilter } from '@/components/checklists/category-filter';
import { GenderFilter } from '@/components/checklists/gender-filter';
import { SponsorLinks } from '@/components/checklists/sponsor-links';
import { ProgressOverview } from '@/components/checklists/progress-overview';
import { CalendarDays, ChevronDown, ChevronRight, Mars, PartyPopper, TriangleAlert, Venus } from 'lucide-react';
import { ShareButtons } from '@/components/content/share-buttons';
import { CATEGORIES, CATEGORY_MAP } from '@/data/seed/categories';
import { DANGER_SIGN_IDS, monthSlugForOffset } from '@/lib/content-defs';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { useLocalState, toggleCompleted } from '@/lib/local-progress';
import { recordAccess } from '@/lib/analytics/access-client';
import { dateForOffset, itemAnchorId, stagePathForItem } from '@/lib/item-utils';
import type { DisplayItem } from '@/lib/content';
import type { CategoryId, TargetGender } from '@/types';

interface ChecklistItemsProps {
  items: DisplayItem[];
  /** Show stage badge + link to the stage page anchor (month/topic pages). */
  showStage?: boolean;
  showSponsorLinks?: boolean;
}

export function ChecklistItems({ items, showStage = false, showSponsorLinks = true }: ChecklistItemsProps) {
  const { t, lp } = useTranslation();
  const lpDanger = lp('/topics/danger-signs');
  const local = useLocalState();
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [genderFilter, setGenderFilter] = useState<TargetGender | 'all'>('all');
  const [onlyIncomplete, setOnlyIncomplete] = useState(false);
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
        if (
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
    [items, categoryFilter, genderFilter, onlyIncomplete, query, local.completed],
  );

  const grouped = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        cat,
        groupItems: filtered.filter((item) => item.category_id === cat.id),
      })).filter((g) => g.groupItems.length > 0),
    [filtered],
  );
  const hasDangerItem = items.some((item) =>
    (DANGER_SIGN_IDS as readonly string[]).includes(item.id),
  );

  const progressItems = items.map((item) => ({
    category_id: item.category_id,
    completed: Boolean(local.completed[item.id]),
  }));

  return (
    // display:contents so the sticky filter bar's containing block is the
    // page <main> (which includes ad + footer); otherwise the bar gets
    // pushed up under the fixed header when scrolled to the page bottom.
    <div className="contents">
      <Card className="mt-5">
        <CardContent className="pt-4 pb-3">
          <ProgressOverview items={progressItems} compact />
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{t('content.localNote')}</p>
        </CardContent>
      </Card>

      <div className="sticky top-14 z-30 -mx-4 mt-4 space-y-2 bg-background/90 px-4 py-2 backdrop-blur-md sm:-mx-6 sm:px-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('content.searchPlaceholder')}
          aria-label={t('content.searchPlaceholder')}
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
        />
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
      </div>

      {hasDangerItem && (
        <Link
          href={lpDanger}
          className="card-lift mt-4 flex items-center gap-2 rounded-2xl border border-[#e5c4ae] bg-[var(--warm-soft)] px-4 py-3 text-sm font-semibold text-[#8a3b22] dark:border-orange-900/60 dark:text-orange-200"
        >
          <TriangleAlert size={17} className="flex-shrink-0 text-[#b34a2e]" aria-hidden="true" /> {t('content.dangerCta')} ›
        </Link>
      )}

      {items.length > 0 && progressItems.every((i) => i.completed) && (
        <p className="mt-4 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-center text-sm font-medium">
          <PartyPopper size={16} className="mr-1.5 inline align-[-2px] text-primary" aria-hidden="true" />{t('content.completed')} {items.length}/{items.length}
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">{t('checklist.noTasks')}</p>
      ) : (
        grouped.map(({ cat, groupItems }) => (
          <section key={cat.id} className="mt-8">
            <h2 className="mb-3 flex items-center gap-2.5 text-base font-bold">
              <span
                aria-hidden
                className="h-5 w-1.5 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              {t(`category.${cat.id}` as TranslationKey)}
              <span className="num rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                {groupItems.length}
              </span>
            </h2>
            <div className="space-y-3">
              {groupItems.map((item) => (
                <ChecklistItemCard
                  key={item.id}
                  item={item}
                  completed={Boolean(local.completed[item.id])}
                  dueDate={local.dueDate}
                  showStage={showStage}
                />
              ))}
            </div>
          </section>
        ))
      )}

      {showSponsorLinks && (
        <div className="mt-5">
          <SponsorLinks categoryFilter={categoryFilter} />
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
}: {
  item: DisplayItem;
  completed: boolean;
  dueDate: string | null;
  showStage: boolean;
}) {
  const { t, lp } = useTranslation();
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

  function handleToggle() {
    toggleCompleted(item.id);
    // Anonymous usage event: template id + new state only, no personal data.
    recordAccess('checklist_toggle', { item: item.id, checked: !completed });
  }

  return (
    <article
      id={itemAnchorId(item.id)}
      className={`scroll-mt-56 rounded-xl border transition-all target:ring-2 target:ring-primary/60 ${
        isDanger && !completed
          ? 'border-[#e5c4ae] bg-[var(--warm-soft)]/60 shadow-[var(--shadow-card)] dark:border-orange-900/60'
          : completed
            ? 'border-primary/15'
            : 'bg-card shadow-[var(--shadow-card)]'
      }`}
      style={
        completed
          ? { background: 'var(--theme-completed-bg)', borderColor: 'var(--theme-completed-border)' }
          : undefined
      }
    >
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <Checkbox
          checked={completed}
          onCheckedChange={handleToggle}
          className={`mt-0.5 size-6 rounded-lg ${completed ? "check-pop" : ""}`}
          aria-label={title}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3
              onClick={handleToggle}
              className={`cursor-pointer py-1 text-base font-semibold leading-snug ${completed ? 'text-muted-foreground line-through' : ''}`}
            >
              {title}
            </h3>
            {category && (
              <Badge variant="outline" className="gap-1 border-transparent px-2 py-0.5 text-[11px] font-semibold text-foreground" style={{ backgroundColor: `color-mix(in srgb, ${category.color} 13%, transparent)` }}>
                <span
                  aria-hidden
                  className="size-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {t(`category.${category.id}` as TranslationKey)}
              </Badge>
            )}
            {item.target_gender !== 'both' && (
              <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
                {item.target_gender === 'female' ? <Venus size={11} aria-hidden="true" /> : <Mars size={11} aria-hidden="true" />}
                {item.target_gender === 'female' ? t('gender.femaleLabel') : t('gender.maleLabel')}
              </Badge>
            )}
            {showStage && (
              <Link href={lp(stagePathForItem(item))} className="inline-flex min-h-11 items-center">
                <Badge variant="secondary" className="px-2 py-1 text-[11px]">
                  {t(`stage.${item.stage_id}` as TranslationKey)}
                </Badge>
              </Link>
            )}
          </div>
          {description && <p className="mt-1.5 text-sm leading-[1.75] text-muted-foreground">{description}</p>}
          {targetDate && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays size={12} aria-hidden="true" /> {t('content.targetDate')}: {targetDate}
            </p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-1">
            {tips && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="flex min-h-11 items-center gap-1 px-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
              >
                {expanded ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                <span>{expanded ? t('checklist.hideTip') : t('checklist.showTip')}</span>
              </button>
            )}
            <ShareButtons compact path={stagePathForItem(item)} title={title} />
            {monthSlug && (
              <Link
                href={lp(`/months/${monthSlug}#${itemAnchorId(item.id)}`)}
                className="flex min-h-11 items-center px-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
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
          className="mx-3 mb-4 ml-8 rounded-lg p-4 sm:mx-5 sm:ml-14"
          style={{
            background: 'var(--theme-tip-bg)',
            borderColor: 'var(--theme-tip-border)',
            borderWidth: '1px',
            borderStyle: 'solid',
          }}
        >
          <p className="mb-2 text-xs font-bold tracking-wide" style={{ color: 'var(--theme-tip-title)' }}>
            {t('checklist.tipTitle')}
          </p>
          <TipsList text={tips} />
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
      <ul className="space-y-1.5 text-sm leading-[1.8]">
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
              <li key={i} className="list-none pt-1 text-xs leading-relaxed opacity-80">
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
            className="text-primary underline underline-offset-2 hover:text-primary/80"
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
