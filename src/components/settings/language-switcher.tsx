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
    // Always-visible segmented switcher in the sticky nav (mobile included):
    // the switcher itself is the proof of three languages, no slogan needed.
    return (
      <div
        className={cn(
          'inline-flex flex-nowrap items-stretch border border-[var(--line)] text-sm',
          className,
        )}
        role="group"
        aria-label="Language / 言語 / 语言"
      >
        {LOCALES.map(([key, label], i) => (
          <button
            key={key}
            type="button"
            disabled={switching}
            aria-busy={switching && locale !== key}
            aria-label={label}
            aria-current={locale === key ? 'true' : undefined}
            onClick={() => setLocale(key)}
            className={cn(
              'inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap px-2.5 font-bold transition-colors disabled:opacity-60 sm:px-3.5',
              i > 0 && 'border-l border-foreground/40',
              locale === key
                ? 'bg-foreground text-background'
                : 'bg-transparent text-foreground/70 hover:bg-foreground/10 hover:text-foreground',
            )}
          >
            {SHORT_LABELS[key]}
          </button>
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
