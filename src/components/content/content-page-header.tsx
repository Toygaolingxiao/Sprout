'use client';

import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import type { ReactNode } from 'react';

export interface LocalizedText {
  ja: string;
  zh: string;
  en: string;
}

interface ContentPageHeaderProps {
  icon: ReactNode;
  titleKey: TranslationKey;
  /** Localized intro shown under the title (ja is the SEO/SSR default). */
  intro?: LocalizedText;
  /** i18n key for the intro, takes precedence over `intro`. */
  introKey?: TranslationKey;
  itemCount: number;
  badge?: LocalizedText;
}

export function ContentPageHeader({ icon, titleKey, intro, introKey, itemCount, badge }: ContentPageHeaderProps) {
  const { locale, t } = useTranslation();
  const introText = introKey ? t(introKey) : intro?.[locale];
  return (
    <div className="mt-6 border-t border-foreground pt-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-[clamp(28px,5vw,44px)] font-black leading-[1.2] [word-break:keep-all] [line-break:strict]">{t(titleKey)}</h1>
        <span className="mt-2 shrink-0 text-[var(--brand-deep)]" aria-hidden="true">{icon}</span>
      </div>
      <p className="num mt-3 text-xs font-bold tracking-[0.18em] text-muted-foreground">
        {badge ? badge[locale] : t('content.itemsCount', { n: itemCount })}
      </p>
      {introText && <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{introText}</p>}
    </div>
  );
}
