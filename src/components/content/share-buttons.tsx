'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n/context';
import { SITE_URL } from '@/lib/item-utils';
import { recordAccess } from '@/lib/analytics/access-client';
import { Check, Link2, Share2 } from 'lucide-react';

interface ShareButtonsProps {
  /** Path (+ optional #anchor) on this site, e.g. /months/pregnancy-8 or /checklists/pregnancy#item-pregnancy-34 */
  path: string;
  title: string;
  compact?: boolean;
}

export function ShareButtons({ path, title, compact = false }: ShareButtonsProps) {
  const { t, lp } = useTranslation();
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}${lp(path)}`;
  const text = `${title} | Sprout`;

  async function handleShare() {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: text, url });
        recordAccess('share_click', { method: 'native', target: path.slice(0, 120) });
        return;
      } catch {
        // User cancelled or share failed: fall through to copy.
      }
    }
    await handleCopy();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      recordAccess('share_click', { method: 'copy', target: path.slice(0, 120) });
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (permissions): leave URL visible via LINE/X links.
    }
  }

  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  if (compact) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="min-h-11 px-3 text-xs text-muted-foreground"
        onClick={handleShare}
        aria-label={t('content.itemShare')}
      >
        {copied ? <><Check size={13} aria-hidden="true" /> {t('content.copied')}</> : <><Share2 size={13} aria-hidden="true" /> {t('content.share')}</>}
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <Button type="button" size="sm" variant="ghost" className="min-h-11 px-0 text-xs font-semibold text-muted-foreground hover:bg-transparent hover:text-primary" onClick={handleShare}>
        <Share2 size={14} aria-hidden="true" /> {t('content.share')}
      </Button>
      <Button type="button" size="sm" variant="ghost" className="min-h-11 px-0 text-xs font-semibold text-muted-foreground hover:bg-transparent hover:text-primary" onClick={handleCopy}>
        {copied ? <><Check size={14} aria-hidden="true" /> {t('content.copied')}</> : <><Link2 size={14} aria-hidden="true" /> {t('content.copyLink')}</>}
      </Button>
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => recordAccess('share_click', { method: 'line', target: path.slice(0, 120) })}
        className="inline-flex min-h-11 items-center text-xs font-semibold text-muted-foreground hover:text-primary hover:underline hover:underline-offset-4"
      >
        {t('content.shareLine')}
      </a>
      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => recordAccess('share_click', { method: 'x', target: path.slice(0, 120) })}
        className="inline-flex min-h-11 items-center text-xs font-semibold text-muted-foreground hover:text-primary hover:underline hover:underline-offset-4"
      >
        {t('content.shareX')}
      </a>
    </div>
  );
}
