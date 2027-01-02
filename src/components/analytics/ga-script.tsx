'use client';

import { useEffect, useState } from 'react';
import { CONSENT_CHANGE_EVENT, analyticsOptedOut, consentGranted } from '@/lib/analytics/access-client';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

/**
 * GA4 (gtag.js), loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set AND
 * the visitor granted the existing ads consent. No consent -> no script,
 * no cookies. send_page_view is off: AnalyticsBeacon/recordAccess emit
 * page_view (mirrored to gtag when present), including the first one below
 * when consent was already granted before this mount.
 */
export function GaScript() {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const check = () => setGranted(consentGranted() && !analyticsOptedOut());
    check();
    window.addEventListener('storage', check);
    window.addEventListener(CONSENT_CHANGE_EVENT, check);
    return () => {
      window.removeEventListener('storage', check);
      window.removeEventListener(CONSENT_CHANGE_EVENT, check);
    };
  }, []);

  useEffect(() => {
    if (!GA_ID || !granted || typeof window.gtag === 'function') return;
    window.dataLayer = window.dataLayer ?? [];
    // Must push the Arguments object itself, exactly like Google's snippet:
    // gtag.js silently ignores plain-array dataLayer entries, so a rest-args
    // arrow helper queues js/config/page_view that never fire (zero GA hits).
    const gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    } as (...args: unknown[]) => void;
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(script);

    // The beacon's first page_view fired before gtag existed; emit it now
    // for GA only (recordAccess would double-count the access log).
    gtag('event', 'page_view', { page_path: window.location.pathname });
  }, [granted]);

  return null;
}
