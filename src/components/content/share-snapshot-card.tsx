'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocalState } from '@/lib/local-progress';
import { encodeSnapshot } from '@/lib/snapshot';
import { SITE_URL, todayLocalDateString } from '@/lib/item-utils';
import { useTranslation } from '@/lib/i18n/context';
import { recordAccess } from '@/lib/analytics/access-client';

/**
 * Share-card for progress snapshot links. The snapshot code lives in the
 * URL fragment, so it is never sent to the server; analytics only records
 * that a share happened (method), never the link or its contents.
 */
export function ShareSnapshotCard({ allIds }: { allIds: readonly string[] }) {
  const { t, lp } = useTranslation();
  const local = useLocalState();
  const [includeDue, setIncludeDue] = useState(false);
  const [copied, setCopied] = useState(false);
  // Origin of the page the user is actually on (canonical SITE_URL for SSR).
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => SITE_URL,
  );

  const doneIds = useMemo(
    () => allIds.filter((id) => local.completed[id]),
    [allIds, local.completed],
  );
  const dueDate = includeDue ? local.dueDate : null;

  const url = useMemo(() => {
    const code = encodeSnapshot({
      completedIds: doneIds,
      snapshotDate: todayLocalDateString(),
      dueDate,
    });
    return code ? `${origin}${lp('/snapshot')}#s=${code}` : null;
  }, [doneIds, dueDate, origin, lp]);

  const text = t('share.text', { done: doneIds.length, total: allIds.length });

  async function handleShare() {
    if (!url) return;
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: 'Sprout', text, url });
        recordAccess('share_click', { method: 'native', target: 'snapshot' });
        return;
      } catch {
        // Cancelled or failed: fall through to copy.
      }
    }
    await handleCopy();
  }

  async function handleCopy() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      recordAccess('share_click', { method: 'copy', target: 'snapshot' });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: LINE / X links below still work.
    }
  }

  const lineUrl = url
    ? `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
    : '#';
  const xUrl = url
    ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
    : '#';

  return (
    <section id="share-progress" className="scroll-mt-20 border-y border-border py-5">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <Share2 size={18} className="text-primary" aria-hidden="true" />
        {t('share.title')}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t('share.desc')}</p>
      <p className="num mt-3 text-sm">
        <span className="font-bold">{doneIds.length}</span>
        <span className="text-muted-foreground"> / {allIds.length}</span>
        <span className="ml-2 text-muted-foreground">
          {allIds.length > 0 ? Math.round((doneIds.length / allIds.length) * 100) : 0}%
        </span>
      </p>

      {local.dueDate && (
        <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
          <Checkbox
            checked={includeDue}
            onCheckedChange={(checked) => setIncludeDue(checked === true)}
            className="size-5 rounded-[3px]"
          />
          {t('share.includeDue')}
          <span className="num text-muted-foreground">（{local.dueDate}）</span>
        </label>
      )}

      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {t('share.privacy', { duenote: dueDate ? t('share.privacyDue') : '' })}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
        <Button type="button" className="min-h-11 px-5 font-bold" onClick={handleShare} disabled={!url}>
          <Share2 size={15} aria-hidden="true" /> {t('share.button')}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 px-4"
          onClick={handleCopy}
          disabled={!url}
        >
          {copied ? (
            <>
              <Check size={15} aria-hidden="true" /> {t('content.copied')}
            </>
          ) : (
            <>
              <Link2 size={15} aria-hidden="true" /> {t('share.copy')}
            </>
          )}
        </Button>
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => recordAccess('share_click', { method: 'line', target: 'snapshot' })}
          className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-muted-foreground hover:text-primary hover:underline hover:underline-offset-4"
        >
          {t('content.shareLine')}
        </a>
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => recordAccess('share_click', { method: 'x', target: 'snapshot' })}
          className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-muted-foreground hover:text-primary hover:underline hover:underline-offset-4"
        >
          {t('content.shareX')}
        </a>
      </div>
    </section>
  );
}
