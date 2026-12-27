'use client';

import { usePersistFailed } from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';

/**
 * Shown only after a localStorage write failed (private mode / quota), so
 * progress never disappears on reload without the user being told.
 */
export function PersistWarning() {
  const { t } = useTranslation();
  const failed = usePersistFailed();
  if (!failed) return null;
  return (
    <p
      role="alert"
      className="border border-dashed border-[var(--shu)] bg-[var(--paper-deep)] px-3 py-2 text-sm font-semibold text-[var(--shu)]"
    >
      {t('content.persistFail')}
    </p>
  );
}
