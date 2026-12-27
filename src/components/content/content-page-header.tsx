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
  icon?: ReactNode;
  titleKey: TranslationKey;
  /** Localized intro shown under the title (ja is the SEO/SSR default). */
  intro?: LocalizedText;
  /** i18n key for the intro, takes precedence over `intro`. */
  introKey?: TranslationKey;
  itemCount: number;
  badge?: LocalizedText;
}

export function ContentPageHeader({ titleKey, intro, introKey, itemCount, badge }: ContentPageHeaderProps) {
  const { locale, t } = useTranslation();
  const introText = introKey ? t(introKey) : intro?.[locale];
  return (
    <div className="journal-rule mt-5 sm:mt-8">
      <h1 className="min-w-0 text-[clamp(30px,5.5vw,48px)] font-normal leading-[1.28] [word-break:keep-all] [line-break:strict]">{t(titleKey)}</h1>
      <p className="num mt-3 inline-block border border-[var(--line)] px-2.5 py-1 text-xs font-bold">
        {badge ? badge[locale] : t('content.itemsCount', { n: itemCount })}
      </p>
      {introText && <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.85] text-muted-foreground">{introText}</p>}
    </div>
  );
}
