'use client';

import { useId, useState } from 'react';
import { isDueDateWithinSoftRange } from '@/lib/local-progress';
import { parseDueDateInput } from '@/lib/item-utils';
import { useTranslation } from '@/lib/i18n/context';

/**
 * Due-date text field shared by the inline setter and Settings.
 *
 * Deliberately not <input type="date">: the native control's placeholder
 * language follows the browser/OS locale, not the page language, so an
 * English page on a Chinese system showed 年/月/日 (Issue #12). A plain
 * text field with a localized placeholder renders the same in every
 * browser; inputMode="numeric" still gives phones a number keyboard, and
 * parseDueDateInput accepts -, / or . separators and unpadded month/day.
 * The saved value stays canonical YYYY-MM-DD.
 */
export function DueDateField({
  savedValue,
  onSave,
  allowClear = false,
  showLabel = false,
}: {
  /** Currently saved due date (YYYY-MM-DD) or null. */
  savedValue: string | null;
  /** Called with the canonical date, or null when cleared (allowClear). */
  onSave: (value: string | null) => void;
  /** Empty input + save clears the date (Settings); otherwise it errors. */
  allowClear?: boolean;
  showLabel?: boolean;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(savedValue ?? '');
  const [invalid, setInvalid] = useState(false);
  const errorId = useId();

  // Follow the saved value when it changes outside this field: hydration
  // from localStorage, import/reset in Settings, another inline setter.
  // (Adjusting state during render, per React docs, instead of an effect.)
  const [prevSavedValue, setPrevSavedValue] = useState(savedValue);
  if (savedValue !== prevSavedValue) {
    setPrevSavedValue(savedValue);
    setDraft(savedValue ?? '');
    setInvalid(false);
  }

  function save() {
    if (!draft.trim()) {
      if (allowClear) {
        setInvalid(false);
        onSave(null);
      } else {
        setInvalid(true);
      }
      return;
    }
    const value = parseDueDateInput(draft);
    if (!value) {
      setInvalid(true);
      return;
    }
    // Soft range check: confirm a date far outside any real pregnancy
    // (usually a mistyped year) before building a schedule from it.
    // Cancelling keeps the typed text so it can be fixed in place.
    if (
      !isDueDateWithinSoftRange(value) &&
      !window.confirm(t('content.dueDateRangeConfirm', { date: value }))
    ) {
      return;
    }
    setInvalid(false);
    setDraft(value);
    onSave(value);
  }

  const input = (
    <input
      type="text"
      name="dueDate"
      inputMode="numeric"
      autoComplete="off"
      maxLength={12}
      placeholder={t('content.dueDatePlaceholder')}
      value={draft}
      onChange={(event) => {
        setDraft(event.target.value);
        setInvalid(false);
      }}
      className="h-11 w-44 rounded-none border border-input bg-background px-3 text-base text-foreground placeholder:text-muted-foreground placeholder:opacity-100"
      aria-label={t('settings.dueDate')}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? errorId : undefined}
    />
  );

  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      {showLabel ? (
        <label className="flex min-w-0 flex-col gap-1 text-xs font-medium text-muted-foreground">
          {t('settings.dueDate')}
          {input}
        </label>
      ) : (
        input
      )}
      <button
        type="submit"
        className="inline-flex min-h-11 items-center bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:underline hover:underline-offset-4"
      >
        {t('deadline.setDue')}
      </button>
      {invalid && (
        <p id={errorId} role="alert" className="w-full text-sm font-medium text-destructive">
          {t('content.dueDateInvalid')}
        </p>
      )}
    </form>
  );
}
