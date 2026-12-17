"use client";

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const ADSENSE_FALLBACK_CLIENT_ID = 'ca-pub-3719155026592660';
const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? ADSENSE_FALLBACK_CLIENT_ID;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdsenseSlotProps {
  slotId?: string;
  ready: boolean;
  compact?: boolean;
  className?: string;
}

export function AdsenseSlot({
  slotId,
  ready,
  compact = false,
  className,
}: AdsenseSlotProps) {
  const initializedRef = useRef(false);
  const slotRef = useRef<HTMLModElement>(null);
  const [hasCreative, setHasCreative] = useState(false);

  useEffect(() => {
    if (!ready || !slotId || initializedRef.current) {
      return;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      initializedRef.current = true;
    } catch (error) {
      console.error('[AdsenseSlot] failed to render ad slot', error);
    }
  }, [ready, slotId]);

  useEffect(() => {
    const element = slotRef.current;
    if (!element || !slotId) return;

    const detectCreative = () => {
      const html = element.innerHTML.trim();
      if (html.length > 0) {
        setHasCreative(true);
      }
    };

    detectCreative();
    const observer = new MutationObserver(detectCreative);
    observer.observe(element, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [slotId]);

  if (!ADSENSE_CLIENT_ID || !slotId) {
    return null;
  }

  void hasCreative;
  const adFormat = compact ? 'horizontal' : 'auto';

  return (
    <div className="space-y-2">
      <ins
        ref={slotRef}
        className={cn(
          'adsbygoogle block w-full overflow-hidden rounded-lg border border-border/60 bg-muted/20',
          compact && '!h-[108px] sm:!h-[120px]',
          className,
        )}
        style={{ display: 'block', ...(compact ? { height: '108px' } : {}) }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}