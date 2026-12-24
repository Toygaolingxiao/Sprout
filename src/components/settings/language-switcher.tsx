'use client';

import { useTranslation } from '@/lib/i18n/context';
import { LOCALE_LABELS, type Locale } from '@/lib/i18n/shared';
import { cn } from '@/lib/utils';

const LOCALES = Object.entries(LOCALE_LABELS) as [Locale, string][];

/** Short visible labels for the magazine nav row; full name stays as aria-label. */
const SHORT_LABELS: Record<Locale, string> = {
  ja: '日本語',
  zh: '中文',
  en: 'English',
};

interface LanguageSwitcherProps {
  variant?: 'default' | 'compact';
  className?: string;
}

export function LanguageSwitcher({ variant = 'default', className }: LanguageSwitcherProps) {
  const { locale, setLocale, switching } = useTranslation();
  const compact = variant === 'compact';

  if (compact) {
    // Text links separated by slashes (magazine skeleton), no pill chrome.
    return (
      <div className={cn('inline-flex flex-nowrap items-center text-[13px]', className)}>
        {LOCALES.map(([key, label], i) => (
          <span key={key} className="inline-flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="px-0.5 text-muted-foreground">
                /
              </span>
            )}
            <button
              type="button"
              disabled={switching}
              aria-busy={switching && locale !== key}
              aria-label={label}
              aria-current={locale === key ? 'true' : undefined}
              onClick={() => setLocale(key)}
              className={cn(
                'inline-flex min-h-11 items-center whitespace-nowrap px-1 transition-colors disabled:opacity-60',
                locale === key
                  ? 'font-black text-foreground underline decoration-[var(--kin)] decoration-[3px] underline-offset-4'
                  : 'font-medium text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4',
              )}
            >
              {SHORT_LABELS[key]}
            </button>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('grid w-full max-w-md grid-cols-3 gap-2', className)}>
      {LOCALES.map(([key, label]) => (
        <button
          key={key}
          type="button"
          disabled={switching}
          aria-busy={switching && locale !== key}
          onClick={() => setLocale(key)}
          className={cn(
            'inline-flex min-h-11 items-center justify-center whitespace-nowrap border px-4 py-2 text-center text-sm transition-colors disabled:opacity-60',
            locale === key
              ? 'border-foreground bg-foreground font-bold text-background'
              : 'border-border bg-transparent font-medium text-muted-foreground hover:border-foreground/50 hover:text-foreground',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
