'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { recordAccess } from '@/lib/analytics/access-client';

/**
 * Anonymous traffic beacon: page_view on every route change, plus
 * affiliate_click via click delegation on /api/affiliate/* links.
 * Renders nothing and never blocks navigation (sendBeacon / keepalive).
 */
export function AnalyticsBeacon() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    recordAccess('page_view');
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href^="/api/affiliate/"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const slug = anchor.getAttribute('href')?.replace('/api/affiliate/', '').split(/[?#]/)[0];
      recordAccess('affiliate_click', { slug: slug?.slice(0, 64) || null });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
