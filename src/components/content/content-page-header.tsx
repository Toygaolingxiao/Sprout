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
  /** Month pages: keep the intro short on narrow phones so the first task sits above the bottom bar. */
  compactIntro?: boolean;
}

export function ContentPageHeader({ titleKey, intro, introKey, itemCount, badge, compactIntro = false }: ContentPageHeaderProps) {
  const { locale, t } = useTranslation();
  const introText = introKey ? t(introKey) : intro?.[locale];
  return (
    <div className="journal-rule mt-5 sm:mt-8">
      <h1 className="page-title">{t(titleKey)}</h1>
      <p className="num mt-3 inline-block border border-[var(--line)] px-2.5 py-1 text-xs font-bold max-[22.5rem]:mt-2">
        {badge ? badge[locale] : t('content.itemsCount', { n: itemCount })}
      </p>
      {introText && (
        <p className={`mt-3 reading-copy text-muted-foreground max-[22.5rem]:mt-2 ${compactIntro ? 'max-[22.5rem]:line-clamp-2' : ''}`}>
          {introText}
        </p>
      )}
    </div>
  );
}
