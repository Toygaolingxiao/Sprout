'use client';

import { useSyncExternalStore } from 'react';
import { isValidDateString, todayLocalDateString } from '@/lib/item-utils';
import { SNAPSHOT_ID_REGISTRY } from '@/lib/snapshot';

/**
 * Local-only progress store (content-first redesign).
 *
 * - 勾选状態と出産予定日は localStorage のみに保存する。サーバー送信なし。
 * - キーはテンプレートの安定 id（タイトル変更・並び替えで壊れない）。
 * - useSyncExternalStore + サーバースナップショット空状態で SSR/SSG と hydration を一致させ、
 *   マウント後に localStorage の値へ切り替える。
 * - 壊れた保存値は丸ごと捨てず、原文を隔離バックアップキーへ退避したうえで
 *   読める部分だけ救済する。保存失敗（プライベートモード・容量不足）は
 *   usePersistFailed() で UI に知らせる（無言で消えない）。
 */

export interface LocalState {
  version: 1;
  /** templateId -> completed date (YYYY-MM-DD) */
  completed: Record<string, string>;
  /** 出産予定日 YYYY-MM-DD */
  dueDate: string | null;
}

const STORAGE_KEY = 'sprout-local-v1';
/** Quarantine for a corrupted stored value: { backedUpAt, raw }. */
const CORRUPT_BACKUP_KEY = 'sprout-local-v1-corrupt-backup';
const EMPTY_STATE: LocalState = { version: 1, completed: {}, dueDate: null };

/** Template id shape, same rule the snapshot merge uses. */
const TEMPLATE_ID_RE = /^[a-z_]+-\d+$/;
const KNOWN_IDS = new Set(SNAPSHOT_ID_REGISTRY);
/** Import guards: a real export is a few KB; anything bigger is not ours. */
export const MAX_IMPORT_BYTES = 256 * 1024;
const MAX_COMPLETED_ENTRIES = 1000;

let cached: LocalState = EMPTY_STATE;
let loaded = false;
let persistFailed = false;
const listeners = new Set<() => void>();

interface Sanitized {
  state: LocalState;
  /** Entries dropped because the key/date was malformed or the id unknown. */
  dropped: number;
  /** True when the value was not a well-formed v1 state at all. */
  malformed: boolean;
}

/**
 * Salvage what is readable instead of all-or-nothing: keep entries with a
 * well-formed template id and a valid date, keep a valid due date, drop
 * (and count) the rest. Unknown-but-well-formed ids are kept when reading
 * our own storage (they may belong to templates added later); imports pass
 * dropUnknownIds to avoid permanently storing ids this version cannot use.
 */
function sanitizeState(value: unknown, dropUnknownIds: boolean): Sanitized {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return { state: EMPTY_STATE, dropped: 0, malformed: true };
  }
  const v = value as Record<string, unknown>;
  if (
    v.version !== 1 ||
    typeof v.completed !== 'object' ||
    v.completed === null ||
    Array.isArray(v.completed)
  ) {
    return { state: EMPTY_STATE, dropped: 0, malformed: true };
  }
  const completed: Record<string, string> = {};
  let dropped = 0;
  for (const [id, date] of Object.entries(v.completed as Record<string, unknown>)) {
    if (
      !TEMPLATE_ID_RE.test(id) ||
      !isValidDateString(date) ||
      (dropUnknownIds && !KNOWN_IDS.has(id)) ||
      Object.keys(completed).length >= MAX_COMPLETED_ENTRIES
    ) {
      dropped += 1;
      continue;
    }
    completed[id] = date;
  }
  const dueDate = isValidDateString(v.dueDate) ? v.dueDate : null;
  if (v.dueDate !== null && dueDate === null) dropped += 1;
  return { state: { version: 1, completed, dueDate }, dropped, malformed: false };
}

/** Move a corrupted raw value aside so a later save cannot destroy it. */
function quarantineCorrupt(raw: string): void {
  try {
    const existing = window.localStorage.getItem(CORRUPT_BACKUP_KEY);
    if (existing) {
      const parsed = JSON.parse(existing) as { raw?: unknown };
      if (parsed?.raw === raw) return; // already quarantined
    }
    window.localStorage.setItem(
      CORRUPT_BACKUP_KEY,
      JSON.stringify({ backedUpAt: new Date().toISOString(), raw: raw.slice(0, 512 * 1024) }),
    );
  } catch {
    // Storage itself is unavailable; nothing more we can do.
  }
}

function readFromStorage(): LocalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      quarantineCorrupt(raw);
      return EMPTY_STATE;
    }
    const { state, dropped, malformed } = sanitizeState(parsed, false);
    if (malformed || dropped > 0) quarantineCorrupt(raw);
    return state;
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

/** Returns false when the write failed (private mode / quota). */
function persist(next: LocalState): boolean {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    persistFailed = false;
  } catch {
    // Keep in-memory state for this session, but tell the UI: without this
    // flag a check silently vanishes on reload.
    persistFailed = true;
  }
  emit();
  return !persistFailed;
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

/** True after a localStorage write failed; cleared by the next good write. */
export function usePersistFailed(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => persistFailed,
    () => false,
  );
}

export function toggleCompleted(templateId: string): void {
  ensureLoaded();
  const completed = { ...cached.completed };
  if (completed[templateId]) {
    delete completed[templateId];
  } else {
    completed[templateId] = todayLocalDateString();
  }
  persist({ ...cached, completed });
}

export function setDueDate(dueDate: string | null): void {
  ensureLoaded();
  persist({ ...cached, dueDate });
}

/**
 * Soft range for a due date: 60 days ago to 320 days ahead covers every
 * real pregnancy (including a recently delivered baby). Outside it the UI
 * asks for confirmation instead of silently building a wrong schedule
 * from a mistyped year.
 */
export function isDueDateWithinSoftRange(dueDate: string): boolean {
  if (!isValidDateString(dueDate)) return false;
  const toDays = (value: string) => {
    const [y, m, d] = value.split('-').map(Number);
    return Date.UTC(y, m - 1, d) / 86_400_000;
  };
  const diff = toDays(dueDate) - toDays(todayLocalDateString());
  return diff >= -60 && diff <= 320;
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

export interface ImportResult {
  ok: boolean;
  /** Items imported. */
  imported: number;
  /** Entries dropped (malformed key/date, or id unknown to this version). */
  dropped: number;
  /** Why it failed, when ok is false. */
  error?: 'too_large' | 'invalid' | 'persist_failed';
}

/**
 * Import a previously exported JSON. Size-capped, key-shape checked, and
 * ids unknown to this version are dropped (and counted for the UI message)
 * rather than stored forever — importing a newer export into an older
 * version therefore loses only the newer items, visibly. Success is only
 * reported when the write to localStorage actually landed.
 */
export function importLocalStateJson(text: string): ImportResult {
  if (new TextEncoder().encode(text).length > MAX_IMPORT_BYTES) {
    return { ok: false, imported: 0, dropped: 0, error: 'too_large' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, imported: 0, dropped: 0, error: 'invalid' };
  }
  const app = (parsed as Record<string, unknown> | null)?.app;
  if (app !== undefined && app !== 'sprout') {
    return { ok: false, imported: 0, dropped: 0, error: 'invalid' };
  }
  const { state, dropped, malformed } = sanitizeState(parsed, true);
  if (malformed) return { ok: false, imported: 0, dropped: 0, error: 'invalid' };
  ensureLoaded();
  if (!persist(state)) {
    return { ok: false, imported: 0, dropped, error: 'persist_failed' };
  }
  return { ok: true, imported: Object.keys(state.completed).length, dropped };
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
    if (!TEMPLATE_ID_RE.test(id)) continue;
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
