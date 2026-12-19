'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useTransition,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  HTML_LANG,
  LOCALE_COOKIE,
  localePath,
  stripLocale,
  type Locale,
  type TranslationKey,
} from '@/lib/i18n/shared';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** True while a language switch navigation (incl. loading that locale's
   *  dictionary chunk) is in flight; switchers show a pending state. */
  switching: boolean;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  /** Locale-prefixed internal path: lp('/months') -> '/zh/months' on zh pages. */
  lp: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/**
 * URL locale wins: initialLocale comes from the [lang] route segment, so SSR
 * renders the right language and hreflang pages are consistent. The stored
 * preference only steers the proxy redirect for unprefixed legacy URLs.
 *
 * The dictionary is handed down by the [lang] root layout (server-side), so
 * a page only ever receives its own language's UI strings.
 */
export function LanguageProvider({
  initialLocale,
  dictionary,
  children,
}: {
  initialLocale: Locale;
  dictionary: Record<TranslationKey, string>;
  children: ReactNode;
}) {
  const locale = initialLocale;
  const pathname = usePathname();
  const router = useRouter();
  const [switching, startTransition] = useTransition();

  // SSR already emits the correct <html lang> from the root layout; this
  // keeps it correct after a soft navigation across locales.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  const setLocale = useCallback(
    (newLocale: Locale) => {
      localStorage.setItem(LOCALE_COOKIE, newLocale);
      document.cookie = `${LOCALE_COOKIE}=${newLocale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
      if (newLocale !== locale) {
        const hash = window.location.hash;
        startTransition(() => {
          router.push(`${localePath(newLocale, stripLocale(pathname))}${hash}`);
        });
      }
    },
    [locale, pathname, router],
  );

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      let text = dictionary[key] ?? key;
      if (params) {
        for (const [k, v] of Object.entries(params)) {
          text = text.replaceAll(`{${k}}`, String(v));
        }
      }
      return text;
    },
    [dictionary],
  );

  const lp = useCallback((path: string) => localePath(locale, path), [locale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, switching, t, lp }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
}
