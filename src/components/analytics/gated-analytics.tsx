'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ANALYTICS_OPT_OUT_KEY, analyticsOptedOut } from '@/lib/analytics/access-client';

export const ANALYTICS_OPT_OUT_EVENT = 'sprout-analytics-opt-out-change';

/** Vercel Analytics follows the same Settings opt-out as the first-party log. */
export function GatedAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const sync = () => setEnabled(!analyticsOptedOut());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(ANALYTICS_OPT_OUT_EVENT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(ANALYTICS_OPT_OUT_EVENT, sync);
    };
  }, []);

  if (!enabled) return null;
  return <Analytics />;
}

export function notifyAnalyticsOptOutChange(): void {
  window.dispatchEvent(new Event(ANALYTICS_OPT_OUT_EVENT));
  void ANALYTICS_OPT_OUT_KEY;
}
