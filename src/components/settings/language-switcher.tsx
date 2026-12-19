'use client';

import { useTranslation } from '@/lib/i18n/context';
import { LOCALE_LABELS, type Locale } from '@/lib/i18n/shared';
import { cn } from '@/lib/utils';

const LOCALES = Object.entries(LOCALE_LABELS) as [Locale, string][];

interface LanguageSwitcherProps {
  variant?: 'default' | 'compact';
  className?: string;
}

export function LanguageSwitcher({ variant = 'default', className }: LanguageSwitcherProps) {
  const { locale, setLocale, switching } = useTranslation();

  function handleChange(key: Locale) {
    setLocale(key);
  }

  const compact = variant === 'compact';

  return (
    <div
      className={cn(
        compact
          ? 'inline-flex flex-nowrap items-center gap-1 rounded-full border border-border/60 bg-background/70 p-1 shadow-sm backdrop-blur'
          : 'grid w-full max-w-md grid-cols-3 gap-2',
        className,
      )}
    >
      {LOCALES.map(([key, label]) => (
        <button
          key={key}
          type="button"
          disabled={switching}
          aria-busy={switching && locale !== key}
          onClick={() => handleChange(key)}
          className={cn(`whitespace-nowrap font-medium transition-all disabled:opacity-60 ${
            locale === key
              ? compact
                ? 'inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-2 text-center text-xs text-primary-foreground shadow-sm'
                : 'inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2 text-center text-sm text-primary-foreground shadow-sm'
              : compact
                ? 'inline-flex min-h-11 items-center justify-center rounded-full px-2 text-center text-xs text-muted-foreground hover:bg-background/80'
                : 'inline-flex min-h-11 items-center justify-center rounded-lg bg-muted px-4 py-2 text-center text-sm text-muted-foreground hover:bg-muted/80'
          }`)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
