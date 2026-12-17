import { ja, type TranslationKey } from './translations/ja';
import { zh } from './translations/zh';
import { en } from './translations/en';

export type Locale = 'ja' | 'zh' | 'en';
export type { TranslationKey };

const dictionaries: Record<Locale, Partial<Record<TranslationKey, string>>> = { ja, zh, en };

export function t(locale: Locale, key: TranslationKey, params?: Record<string, string | number>): string {
  let text = dictionaries[locale]?.[key] ?? dictionaries.ja[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

export const LOCALE_LABELS: Record<Locale, string> = {
  ja: '日本語',
  zh: '中文（简体）',
  en: 'English',
};

export const LOCALE_COOKIE = 'sprout-locale';

export const LOCALES: Locale[] = ['ja', 'zh', 'en'];
export const DEFAULT_LOCALE: Locale = 'ja';

export function isLocale(value: string): value is Locale {
  return value === 'ja' || value === 'zh' || value === 'en';
}

/** Prefix a root-relative path with a locale: ('zh','/months') -> '/zh/months'; ('ja','/') -> '/ja'. */
export function localePath(locale: Locale, path: string): string {
  if (path === '/' || path === '') return `/${locale}`;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Strip a leading locale segment: '/zh/months/x' -> '/months/x'; '/ja' -> '/'. */
export function stripLocale(pathname: string): string {
  const seg = pathname.split('/')[1] ?? '';
  if (!isLocale(seg)) return pathname;
  const rest = pathname.slice(seg.length + 1);
  return rest === '' ? '/' : rest;
}

export const OG_LOCALE: Record<Locale, string> = {
  ja: 'ja_JP',
  zh: 'zh_CN',
  en: 'en_US',
};

export const HTML_LANG: Record<Locale, string> = {
  ja: 'ja',
  zh: 'zh-CN',
  en: 'en',
};
