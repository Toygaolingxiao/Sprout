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
      const status = element.getAttribute('data-ad-status');
      const iframe = element.querySelector('iframe');
      if (status === 'filled' || (iframe && iframe.offsetHeight > 0)) {
        setHasCreative(true);
      }
    };

    detectCreative();
    const observer = new MutationObserver(detectCreative);
    observer.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-ad-status', 'style'] });

    return () => observer.disconnect();
  }, [slotId]);

  if (!ADSENSE_CLIENT_ID || !slotId) {
    return null;
  }

  const adFormat = compact ? 'horizontal' : 'auto';

  // Collapse until AdSense actually fills the slot: no empty bordered box
  // when unfilled (consent granted but no creative / site not approved).
  // Width stays full so AdSense can measure; height expands on fill, which
  // can shift content below — accepted trade-off vs. a permanent empty box
  // (slot sits below main content / in header banner area).
  return (
    <div
      className={cn('overflow-hidden transition-[max-height,opacity] duration-300', hasCreative ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0')}
      aria-hidden={!hasCreative}
    >
      <ins
        ref={slotRef}
        className={cn(
          'adsbygoogle block w-full overflow-hidden rounded-none border border-border/60 bg-muted/20',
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