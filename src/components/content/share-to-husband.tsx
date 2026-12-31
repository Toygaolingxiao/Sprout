'use client';

import { useState } from 'react';
import { Check, HeartHandshake } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import { SITE_URL } from '@/lib/item-utils';
import { recordAccess } from '@/lib/analytics/access-client';

/**
 * Share-to-husband entry: sends the husband straight to his own list
 * (/checklists/for-her, target_gender=male only) instead of the home page,
 * so the first thing he sees is what he can do for her.
 * Web Share where available, clipboard copy otherwise.
 */
export function ShareToHusband({ className = '' }: { className?: string }) {
  const { t, lp } = useTranslation();
  const [copied, setCopied] = useState(false);
  const path = '/checklists/for-her';
  const url = `${SITE_URL}${lp(path)}`;

  async function handleShare() {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: t('forHer.title'), text: t('forHer.shareText'), url });
        recordAccess('share_click', { method: 'native', target: path });
        return;
      } catch {
        // User cancelled or share failed: fall through to copy.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      recordAccess('share_click', { method: 'copy', target: path });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (permissions): nothing else to fall back to here.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className={`inline-flex min-h-11 items-center gap-2 bg-[var(--brand-solid)] px-4 py-2 text-sm font-bold text-[var(--paper-solid)] [word-break:keep-all] hover:underline hover:underline-offset-4 ${className}`}
    >
      {copied ? (
        <>
          <Check size={16} aria-hidden="true" /> {t('content.copied')}
        </>
      ) : (
        <>
          <HeartHandshake size={16} aria-hidden="true" /> {t('forHer.shareCta')}
        </>
      )}
    </button>
  );
}
