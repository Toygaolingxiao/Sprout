'use client';

import { useRef, useState } from 'react';
import { isDueDateWithinSoftRange, setDueDate, useLocalState } from '@/lib/local-progress';
import { PersistWarning } from '@/components/content/persist-warning';
import { isValidDateString } from '@/lib/item-utils';
import { useTranslation } from '@/lib/i18n/context';

/** Inline due-date setter so visitors can set a date without opening Settings. */
export function DueDateInline({ compact = false }: { compact?: boolean }) {
  const { locale, t } = useTranslation();
  const local = useLocalState();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(local.dueDate ?? '');

  function currentValue(): string {
    return inputRef.current?.value || draft || local.dueDate || '';
  }

  function save() {
    const value = currentValue();
    if (!isValidDateString(value)) return;
    // Soft range check: confirm a date far outside any real pregnancy
    // (usually a mistyped year) before building a schedule from it.
    if (
      !isDueDateWithinSoftRange(value) &&
      !window.confirm(t('content.dueDateRangeConfirm', { date: value }))
    ) {
      return;
    }
    setDueDate(value);
  }

  return (
    <form
      className={`flex flex-wrap items-end gap-2 ${compact ? '' : 'w-full'}`}
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <label className="flex min-w-0 flex-col gap-1 text-xs font-medium text-muted-foreground">
        {t('settings.dueDate')}
        <input
          ref={inputRef}
          type="date"
          lang={locale === 'zh' ? 'zh-CN' : locale}
          value={draft || local.dueDate || ''}
          onChange={(event) => setDraft(event.target.value)}
          onInput={(event) => setDraft(event.currentTarget.value)}
          className="h-11 rounded-none border border-input bg-background px-3 text-sm text-foreground"
          aria-label={t('settings.dueDate')}
        />
      </label>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:underline hover:underline-offset-4"
      >
        {t('deadline.setDue')}
      </button>
      <PersistWarning />
    </form>
  );
}
