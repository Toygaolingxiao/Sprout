import { ja, type TranslationKey } from './translations/ja';
import { zh } from './translations/zh';
import { en } from './translations/en';
import type { Locale } from './shared';

export * from './shared';

/**
 * Server-side translation. This module imports all three UI dictionaries, so
 * client components must import constants/helpers from './shared' and read
 * strings through LanguageProvider with a server-supplied dictionary —
 * otherwise every page ships all three dictionaries in its JS bundle.
 */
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
