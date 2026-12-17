'use client';

import { createContext, useCallback, useContext, useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  t as translate,
  HTML_LANG,
  LOCALE_COOKIE,
  localePath,
  stripLocale,
  type Locale,
  type TranslationKey,
} from '@/lib/i18n';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  /** Locale-prefixed internal path: lp('/months') -> '/zh/months' on zh pages. */
  lp: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * URL locale wins (phase 2 trilingual routing): initialLocale comes from the
 * [lang] route segment, so SSR renders the right language and hreflang pages
 * are consistent. The stored preference only steers the proxy redirect for
 * unprefixed legacy URLs; it no longer overrides the page language.
 */
export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const locale = initialLocale;
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  const setLocale = useCallback(
    (newLocale: Locale) => {
      localStorage.setItem(LOCALE_COOKIE, newLocale);
      document.cookie = `${LOCALE_COOKIE}=${newLocale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
      if (newLocale !== locale) {
        const hash = window.location.hash;
        router.push(`${localePath(newLocale, stripLocale(pathname))}${hash}`);
      }
    },
    [locale, pathname, router],
  );

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) =>
      translate(locale, key, params),
    [locale],
  );

  const lp = useCallback((path: string) => localePath(locale, path), [locale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, lp }}>{children}</I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
}
