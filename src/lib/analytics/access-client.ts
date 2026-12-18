'use client';

/**
 * Anonymous access-log client (same scheme as KomeSomme).
 *
 * Events go to our own /api/analytics/event, which inserts into the shared
 * somme-commons `access_events` table (project='sprout'). The session id is
 * a random value kept in sessionStorage only — no cookie, no IP/UA, no
 * personal data. Meta carries at most the referrer host, page language and
 * whether the URL had a query string.
 */

export type AccessEvent =
  | 'page_view'
  | 'affiliate_click'
  | 'share_click'
  | 'checklist_toggle';

type MetaValue = string | number | boolean | null;
export type AccessMeta = Record<string, MetaValue | undefined>;

/** Dispatched on window when the ads/analytics consent choice changes. */
export const CONSENT_CHANGE_EVENT = 'sprout-consent-change';

/** Existing ads-consent storage key; GA4 reuses the same gate. */
export const ADS_CONSENT_KEY = 'sprout-ads-consent-v1';

export function consentGranted(): boolean {
  try {
    return localStorage.getItem(ADS_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

const SESSION_KEY = 'sprout_sid';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const id =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `s_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return 'anon';
  }
}

function referrerHost(): string | null {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname;
    return host && host !== window.location.hostname ? host : null;
  } catch {
    return null;
  }
}

function baseMeta(): AccessMeta {
  return {
    referrer_host: referrerHost(),
    lang: (document.documentElement.lang || navigator.language || '').slice(0, 16) || null,
    has_query: Boolean(window.location.search),
  };
}

/** Fire-and-forget event beacon. Never throws to callers. */
export function recordAccess(event: AccessEvent, meta: AccessMeta = {}): void {
  if (typeof window === 'undefined') return;
  try {
    const path = window.location.pathname.slice(0, 200);
    const merged: Record<string, MetaValue> = {};
    for (const [key, value] of Object.entries({ ...baseMeta(), ...meta })) {
      if (value !== undefined) merged[key] = value;
    }
    const body = JSON.stringify({ event, path, sessionId: sessionId(), meta: merged });

    // Mirror to GA4 when loaded and consent still granted (see GaScript).
    if (typeof window.gtag === 'function' && consentGranted()) {
      window.gtag('event', event, { page_path: path, ...merged });
    }

    if (typeof navigator !== 'undefined' && 'sendBeacon' in navigator) {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon('/api/analytics/event', blob)) return;
    }
    void fetch('/api/analytics/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      /* ignore */
    });
  } catch {
    /* ignore */
  }
}
