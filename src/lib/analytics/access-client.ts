'use client';

/**
 * Anonymous access-log client (same scheme as KomeSomme).
 *
 * Events go to our own /api/analytics/event, which inserts into the shared
 * somme-commons `access_events` table (project='sprout'). The session id is
 * a random value kept in sessionStorage only — no cookie, no IP/UA, no
 * personal data. Meta carries at most the referrer host, page language and
 * whether the URL had a query string, page language, and a coarse
 * returning-visitor bucket (the first-visit date stays on-device).
 */

export type AccessEvent =
  | 'page_view'
  | 'affiliate_click'
  | 'share_click'
  | 'checklist_toggle'
  | 'search'
  | 'outbound_click';

type MetaValue = string | number | boolean | null;
export type AccessMeta = Record<string, MetaValue | undefined>;

/** Dispatched on window when the ads/analytics consent choice changes. */
export const CONSENT_CHANGE_EVENT = 'sprout-consent-change';

/** Existing ads-consent storage key; GA4 reuses the same gate. */
export const ADS_CONSENT_KEY = 'sprout-ads-consent-v1';

/** Settings opt-out flag; when set, recordAccess sends nothing at all. */
export const ANALYTICS_OPT_OUT_KEY = 'sprout-analytics-opt-out-v1';

export function analyticsOptedOut(): boolean {
  try {
    if (localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === '1') return true;
  } catch {
    /* fall through to browser signals */
  }
  try {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    return nav.doNotTrack === '1' || nav.doNotTrack === 'yes' || nav.globalPrivacyControl === true;
  } catch {
    return false;
  }
}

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

const FIRST_SEEN_KEY = 'sprout_first_seen';

/**
 * Returning-visitor bucket from a locally stored first-visit date.
 * Only the coarse bucket leaves the device, never the date itself.
 */
function returningBucket(): string {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const stored = localStorage.getItem(FIRST_SEEN_KEY);
    if (!stored) {
      localStorage.setItem(FIRST_SEEN_KEY, today.toISOString().slice(0, 10));
      return 'new';
    }
    const first = new Date(`${stored}T00:00:00`);
    if (Number.isNaN(first.getTime())) return 'new';
    const days = Math.floor((today.getTime() - first.getTime()) / 86_400_000);
    if (days <= 0) return 'new';
    if (days === 1) return '1d';
    if (days <= 7) return '2-7d';
    if (days <= 30) return '8-30d';
    return '31d+';
  } catch {
    return 'new';
  }
}

function pageLang(): string | null {
  const seg = window.location.pathname.split('/')[1];
  if (seg === 'ja' || seg === 'zh' || seg === 'en') return seg;
  const lang = (document.documentElement.lang || '').slice(0, 2);
  return lang === 'ja' || lang === 'zh' || lang === 'en' ? lang : null;
}

/** Campaign tags only: drop email-like or long-digit values, cap length. */
function campaignValue(raw: string | null): string | null {
  if (!raw) return null;
  const value = raw.trim().slice(0, 40);
  if (!value || /@/.test(value) || /\d{7,}/.test(value)) return null;
  return value;
}

function campaignMeta(): AccessMeta {
  try {
    const params = new URLSearchParams(window.location.search);
    const meta: AccessMeta = {};
    const source = campaignValue(params.get('utm_source'));
    const medium = campaignValue(params.get('utm_medium'));
    const campaign = campaignValue(params.get('utm_campaign'));
    if (source) meta.utm_source = source;
    if (medium) meta.utm_medium = medium;
    if (campaign) meta.utm_campaign = campaign;
    return meta;
  } catch {
    return {};
  }
}

function baseMeta(): AccessMeta {
  return {
    referrer_host: referrerHost(),
    lang: pageLang(),
    has_query: Boolean(window.location.search),
    returning: returningBucket(),
    ...campaignMeta(),
  };
}

/** Fire-and-forget event beacon. Never throws to callers. */
export function recordAccess(event: AccessEvent, meta: AccessMeta = {}): void {
  if (typeof window === 'undefined') return;
  // Opt-out (settings flag / DNT / GPC) stops both the own log and GA mirror.
  if (analyticsOptedOut()) return;
  // The owner dashboard is not public traffic.
  if (/^\/(ja|zh|en)\/ops\/?$/.test(window.location.pathname)) return;
  try {
    const path = window.location.pathname.slice(0, 200);
    const merged: Record<string, MetaValue> = {};
    for (const [key, value] of Object.entries({ ...baseMeta(), ...meta })) {
      if (value !== undefined) merged[key] = value;
    }
    const body = JSON.stringify({ event, path, sessionId: sessionId(), meta: merged });

    // Mirror to GA4 when loaded and consent still granted (see GaScript).
    // Only the event name and page dimensions go to GA: search queries and
    // checklist-item details stay in the first-party log only.
    if (typeof window.gtag === 'function' && consentGranted()) {
      const gaMeta: Record<string, MetaValue> = { page_path: path };
      for (const key of ['page_type', 'stage', 'month', 'topic', 'lang'] as const) {
        if (merged[key] !== undefined) gaMeta[key] = merged[key];
      }
      // Article slug only; affiliate slugs stay first-party as before.
      if (merged.page_type === 'article' && merged.slug !== undefined) {
        gaMeta.slug = merged.slug;
      }
      window.gtag('event', event, gaMeta);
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
