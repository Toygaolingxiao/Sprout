'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { recordAccess, type AccessMeta } from '@/lib/analytics/access-client';

/**
 * Anonymous traffic beacon: page_view on every route change (with page-type
 * dimensions derived from the path), plus affiliate_click via click
 * delegation on /api/affiliate/* links. Renders nothing and never blocks
 * navigation (sendBeacon / keepalive).
 */

/** Path -> observatory dimensions. Mirrors the route tree under /[lang]. */
function pageDimensions(pathname: string): AccessMeta {
  const seg = pathname.split('/').filter(Boolean);
  const rest = seg.slice(1); // drop lang
  if (rest.length === 0) return { page_type: 'home' };
  if (rest[0] === 'checklists' && rest.length === 1) return { page_type: 'checklists' };
  if (rest[0] === 'checklists' && rest[1]) {
    return { page_type: 'stage', stage: rest[1].slice(0, 40) };
  }
  if (rest[0] === 'months' && rest.length === 1) return { page_type: 'months' };
  if (rest[0] === 'months' && rest[1]) {
    return { page_type: 'month', month: rest[1].slice(0, 40) };
  }
  if (rest[0] === 'topics' && rest.length === 1) return { page_type: 'topics' };
  if (rest[0] === 'topics' && rest[1]) {
    return { page_type: 'topic', topic: rest[1].slice(0, 40) };
  }
  if (rest[0] === 'articles' && rest.length === 1) return { page_type: 'articles' };
  if (rest[0] === 'articles' && rest[1]) {
    return { page_type: 'article', slug: rest[1].slice(0, 64) };
  }
  if (rest[0] === 'snapshot') return { page_type: 'snapshot' };
  if (['settings', 'manual', 'privacy', 'terms', 'tokusho', 'ops'].includes(rest[0])) {
    return { page_type: rest[0] === 'ops' ? 'other' : rest[0] };
  }
  return { page_type: 'other' };
}

export function AnalyticsBeacon() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;
    recordAccess('page_view', pageDimensions(pathname));
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href^="/api/affiliate/"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const slug =
        anchor.getAttribute('href')?.replace('/api/affiliate/', '').split(/[?#]/)[0] ?? '';
      const merchant = slug.split('-')[0] || null;
      recordAccess('affiliate_click', {
        slug: slug.slice(0, 64) || null,
        merchant: merchant?.slice(0, 32) ?? null,
        item: anchor.dataset.item?.slice(0, 64) || null,
      });
    }
    function onOutbound(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') ?? '';
      if (!/^https?:\/\//i.test(href)) return;
      try {
        const url = new URL(href);
        if (url.hostname === window.location.hostname) return;
        recordAccess('outbound_click', { host: url.hostname.slice(0, 80) });
      } catch {
        /* ignore malformed href */
      }
    }
    document.addEventListener('click', onClick, { capture: true });
    document.addEventListener('click', onOutbound, { capture: true });
    return () => {
      document.removeEventListener('click', onClick, { capture: true });
      document.removeEventListener('click', onOutbound, { capture: true });
    };
  }, []);

  return null;
}
