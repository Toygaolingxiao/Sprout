'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Import, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { PageIllustration } from '@/components/content/page-illustration';
import { STAGES } from '@/data/seed/stages';
import { decodeSnapshot, type SnapshotDecodeResult } from '@/lib/snapshot';
import { mergeSnapshotProgress, useLocalState } from '@/lib/local-progress';
import { itemAnchorId } from '@/lib/item-utils';
import { SNAPSHOT_ILLUSTRATION } from '@/lib/illustrations';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import type { LifeStage } from '@/types';

export interface SnapshotItemProp {
  id: string;
  stage_id: LifeStage;
  title: string;
}

type Tab = 'remaining' | 'done' | 'all';

/**
 * Read-only view of a shared progress snapshot.
 *
 * Opening this page never writes local progress: the snapshot lives in the
 * URL fragment, is decoded in memory, and only the explicit import flow
 * (confirm dialog, union-only merge) touches localStorage.
 */
export function SnapshotView({ items }: { items: readonly SnapshotItemProp[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const [result, setResult] = useState<SnapshotDecodeResult | null>(null);
  const [tab, setTab] = useState<Tab>('remaining');
  const [confirming, setConfirming] = useState(false);
  const [applyDue, setApplyDue] = useState(false);
  const [importedAdded, setImportedAdded] = useState<number | null>(null);

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash;
      const code = hash.startsWith('#s=') ? hash.slice(3) : '';
      setResult(decodeSnapshot(code));
      setConfirming(false);
      setImportedAdded(null);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const knownIds = useMemo(() => new Set(items.map((i) => i.id)), [items]);
  const data = result?.ok ? result.data : null;
  const doneSet = useMemo(
    () => new Set((data?.completedIds ?? []).filter((id) => knownIds.has(id))),
    [data, knownIds],
  );
  const unknownCount = data
    ? data.unknownCount + data.completedIds.filter((id) => !knownIds.has(id)).length
    : 0;

  if (result === null) {
    return (
      <div>
        <div className="journal-rule">
          <h1 className="page-title">{t('snapshot.title')}</h1>
        </div>
        <p className="py-10 text-center text-sm text-muted-foreground" role="status">…</p>
      </div>
    );
  }

  if (!data) {
    const reason = result.ok ? 'empty' : result.reason;
    return (
      <div className="space-y-6">
        <div className="journal-rule">
          <h1 className="page-title">{t('snapshot.title')}</h1>
        </div>
        <PageIllustration illustration={SNAPSHOT_ILLUSTRATION} locale={locale} />
        <p className="flex items-start gap-2 border-l-2 border-[var(--shu)] py-1 pl-4 text-sm leading-relaxed">
          <TriangleAlert size={17} className="mt-0.5 shrink-0 text-[var(--shu)]" aria-hidden="true" />
          {t(
            reason === 'unsupported-version'
              ? 'snapshot.unsupported'
              : reason === 'empty'
                ? 'snapshot.empty'
                : 'snapshot.invalid',
          )}
        </p>
        <Link
          href={lp('/checklists')}
          className="inline-flex min-h-11 items-center bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:underline hover:underline-offset-4"
        >
          {t('snapshot.goChecklists')}
        </Link>
      </div>
    );
  }

  const doneCount = doneSet.size;
  const total = items.length;
  const remainingCount = total - doneCount;
  const newlyAdded = [...doneSet].filter((id) => !local.completed[id]).length;
  const alreadyDone = doneCount - newlyAdded;
  const dueDiffers = data.dueDate !== null && data.dueDate !== local.dueDate;

  const visibleItems = items.filter((item) =>
    tab === 'all' ? true : tab === 'done' ? doneSet.has(item.id) : !doneSet.has(item.id),
  );

  function handleImport() {
    if (!data) return;
    const added = mergeSnapshotProgress({
      completedIds: [...doneSet],
      completedDate: data.snapshotDate,
      dueDate: data.dueDate,
      applyDueDate: applyDue && dueDiffers,
    });
    setImportedAdded(added);
    setConfirming(false);
  }

  return (
    <div>
      <div className="journal-rule">
        <h1 className="page-title">
          {t('snapshot.title')}
        </h1>
        <p className="mt-3 reading-copy text-muted-foreground">
          {t('snapshot.readonlyNote')}
        </p>
      </div>
      <PageIllustration illustration={SNAPSHOT_ILLUSTRATION} locale={locale} className="mt-6" />
      <p className="num mt-2 text-xs text-muted-foreground">
        {t('snapshot.asOf', { date: data.snapshotDate })}
        {data.dueDate && <> · {t('snapshot.dueIncluded', { date: data.dueDate })}</>}
      </p>

      <div className="mt-5 border-y border-border py-4">
        <div className="flex items-baseline justify-between">
          <span className="num text-2xl font-extrabold">
            {doneCount}
            <span className="text-base font-medium text-muted-foreground"> / {total}</span>
          </span>
          <span className="num text-sm font-bold text-muted-foreground">
            {total > 0 ? Math.round((doneCount / total) * 100) : 0}%
          </span>
        </div>
        <Progress value={total > 0 ? (doneCount / total) * 100 : 0} className="mt-2 h-2" />
        <div className="mt-3 grid grid-cols-4 gap-2">
          {STAGES.map((stage) => {
            const stageItems = items.filter((i) => i.stage_id === stage.id);
            const stageDone = stageItems.filter((i) => doneSet.has(i.id)).length;
            return (
              <div key={stage.id} className="text-center">
                <p className="num text-sm font-bold">
                  {stageDone}
                  <span className="font-medium text-muted-foreground">/{stageItems.length}</span>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t(`stage.${stage.id}` as TranslationKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {unknownCount > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {t('snapshot.unknownNote', { n: unknownCount })}
        </p>
      )}

      {/* Import (explicit confirm, union-only) */}
      <div className="mt-5">
        {importedAdded !== null ? (
          <p
            role="status"
            className="flex items-center gap-2 border border-primary/30 bg-primary/5 px-3 py-2.5 text-sm font-medium"
          >
            <Check size={16} className="text-primary" aria-hidden="true" />
            {t('snapshot.importDone', { added: importedAdded })}
          </p>
        ) : confirming ? (
          <div className="border border-border p-4">
            <h2 className="text-base">{t('snapshot.importTitle')}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {t('snapshot.importDesc', { added: newlyAdded, already: alreadyDone })}
            </p>
            {dueDiffers && data.dueDate && (
              <div className="mt-2">
                <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
                  <Checkbox
                    checked={applyDue}
                    onCheckedChange={(checked) => setApplyDue(checked === true)}
                    className="size-5 rounded-none"
                  />
                  {t('snapshot.importDueLabel', { date: data.dueDate })}
                </label>
                {local.dueDate && (
                  <p className="num pl-8 text-xs text-muted-foreground">
                    {t('snapshot.importDueCurrent', { date: local.dueDate })}
                  </p>
                )}
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button type="button" className="min-h-11 px-5 font-bold" onClick={handleImport}>
                {t('snapshot.importConfirm')}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-11 px-4"
                onClick={() => setConfirming(false)}
              >
                {t('snapshot.importCancel')}
              </Button>
            </div>
          </div>
        ) : (
          <Button
            type="button"
            className="min-h-11 px-5 font-bold"
            onClick={() => {
              setApplyDue(!local.dueDate);
              setConfirming(true);
            }}
          >
            <Import size={15} aria-hidden="true" /> {t('snapshot.importButton')}
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="mt-7 flex gap-1 border-b border-border" role="tablist">
        {(
          [
            ['remaining', t('snapshot.remainingTab', { n: remainingCount })],
            ['done', t('snapshot.doneTab', { n: doneCount })],
            ['all', t('snapshot.allTab', { n: total })],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`min-h-11 px-3 text-sm font-semibold transition-colors ${
              tab === key
                ? 'border-b-2 border-primary text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {tab === 'done' ? t('snapshot.doneNone') : t('snapshot.remainingNone')}
        </p>
      ) : (
        STAGES.map((stage) => {
          const stageItems = visibleItems.filter((i) => i.stage_id === stage.id);
          if (stageItems.length === 0) return null;
          return (
            <section key={stage.id} className="mt-7">
              <h2 className="journal-rule section-title flex items-baseline gap-3">
                {t(`stage.${stage.id}` as TranslationKey)}
                <span className="num ml-auto text-sm font-bold text-muted-foreground">
                  {stageItems.length}
                </span>
              </h2>
              <ul>
                {stageItems.map((item) => {
                  const done = doneSet.has(item.id);
                  return (
                    <li key={item.id} className="border-b border-border">
                      <Link
                        href={`${lp(`/checklists/${item.stage_id}`)}#${itemAnchorId(item.id)}`}
                        className="flex min-h-11 items-center gap-2.5 py-2.5 text-sm leading-snug hover:text-primary"
                      >
                        <span
                          aria-hidden
                          className={`flex size-5 shrink-0 items-center justify-center rounded-none border ${
                            done
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-input text-transparent'
                          }`}
                        >
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <span className={done ? 'text-muted-foreground line-through' : ''}>
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })
      )}

      <Link
        href={lp('/checklists')}
        className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
      >
        {t('snapshot.goChecklists')} ›
      </Link>
    </div>
  );
}
