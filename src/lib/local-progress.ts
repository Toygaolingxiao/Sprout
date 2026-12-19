'use client';

import { useSyncExternalStore } from 'react';
import { isValidDateString } from '@/lib/item-utils';

/**
 * Local-only progress store (content-first redesign).
 *
 * - 勾选状態と出産予定日は localStorage のみに保存する。サーバー送信なし。
 * - キーはテンプレートの安定 id（タイトル変更・並び替えで壊れない）。
 * - useSyncExternalStore + サーバースナップショット空状態で SSR/SSG と hydration を一致させ、
 *   マウント後に localStorage の値へ切り替える。
 */

export interface LocalState {
  version: 1;
  /** templateId -> completed date (YYYY-MM-DD) */
  completed: Record<string, string>;
  /** 出産予定日 YYYY-MM-DD */
  dueDate: string | null;
}

const STORAGE_KEY = 'sprout-local-v1';
const EMPTY_STATE: LocalState = { version: 1, completed: {}, dueDate: null };

let cached: LocalState = EMPTY_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function isValidState(value: unknown): value is LocalState {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  if (v.version !== 1) return false;
  if (typeof v.completed !== 'object' || v.completed === null || Array.isArray(v.completed)) {
    return false;
  }
  if (!Object.values(v.completed).every(isValidDateString)) return false;
  if (v.dueDate !== null && !isValidDateString(v.dueDate)) return false;
  return true;
}

function readFromStorage(): LocalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed: unknown = JSON.parse(raw);
    return isValidState(parsed) ? parsed : EMPTY_STATE;
  } catch {
    return EMPTY_STATE;
  }
}

function ensureLoaded(): void {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  cached = readFromStorage();
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

function persist(next: LocalState): void {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode / quota: keep in-memory state for this session.
  }
  emit();
}

function subscribe(listener: () => void): () => void {
  ensureLoaded();
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cached = readFromStorage();
      emit();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): LocalState {
  ensureLoaded();
  return cached;
}

function getServerSnapshot(): LocalState {
  return EMPTY_STATE;
}

export function useLocalState(): LocalState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleCompleted(templateId: string): void {
  ensureLoaded();
  const completed = { ...cached.completed };
  if (completed[templateId]) {
    delete completed[templateId];
  } else {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    completed[templateId] =
      `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }
  persist({ ...cached, completed });
}

export function setDueDate(dueDate: string | null): void {
  ensureLoaded();
  persist({ ...cached, dueDate });
}

export function resetLocalState(): void {
  ensureLoaded();
  persist({ version: 1, completed: {}, dueDate: null });
}

export function exportLocalStateJson(): string {
  ensureLoaded();
  return JSON.stringify(
    { app: 'sprout', exportedAt: new Date().toISOString(), ...cached },
    null,
    2,
  );
}

/** Import a previously exported JSON. Returns true on success. Unknown ids are kept
 *  (they may belong to templates added later) but malformed shapes are rejected. */
export function importLocalStateJson(text: string): boolean {
  try {
    const parsed: unknown = JSON.parse(text);
    if (!isValidState(parsed)) return false;
    ensureLoaded();
    persist({ version: 1, completed: { ...parsed.completed }, dueDate: parsed.dueDate });
    return true;
  } catch {
    return false;
  }
}

/**
 * Merge a shared snapshot into local progress (explicit user confirmation
 * only — opening a snapshot link never calls this).
 *
 * Union semantics: snapshot items are added as done; nothing is ever
 * unchecked, so a stale or tampered link cannot erase local progress.
 * The due date is applied only when `applyDueDate` is set and the snapshot
 * carries one. Returns how many items were newly added.
 */
export function mergeSnapshotProgress(input: {
  completedIds: readonly string[];
  /** Date recorded for newly added items (the snapshot's creation date). */
  completedDate: string;
  dueDate: string | null;
  applyDueDate: boolean;
}): number {
  ensureLoaded();
  if (!isValidDateString(input.completedDate)) return 0;
  const completed = { ...cached.completed };
  let added = 0;
  for (const id of input.completedIds.slice(0, 1000)) {
    if (!/^[a-z_]+-\d+$/.test(id)) continue;
    if (!completed[id]) {
      completed[id] = input.completedDate;
      added += 1;
    }
  }
  const dueDate =
    input.applyDueDate && input.dueDate && isValidDateString(input.dueDate)
      ? input.dueDate
      : cached.dueDate;
  persist({ ...cached, completed, dueDate });
  return added;
}
