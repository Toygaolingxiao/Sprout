'use client';

import { setDueDate, useLocalState } from '@/lib/local-progress';
import { PersistWarning } from '@/components/content/persist-warning';
import { DueDateField } from '@/components/content/due-date-field';

/** Inline due-date setter so visitors can set a date without opening Settings. */
export function DueDateInline({ compact = false }: { compact?: boolean }) {
  const local = useLocalState();
  return (
    <div className={`flex flex-wrap items-end gap-2 ${compact ? '' : 'w-full'}`}>
      <DueDateField
        savedValue={local.dueDate}
        onSave={(value) => setDueDate(value)}
        showLabel
      />
      <PersistWarning />
    </div>
  );
}
