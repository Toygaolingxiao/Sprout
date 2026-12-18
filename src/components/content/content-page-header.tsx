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
    <div className="mt-6 border-t-2 border-foreground/80 pt-4">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-2"><span className="flex items-center text-primary">{icon}</span>Sprout checklist</p>
          <h1 className="mt-1.5 text-[28px] font-extrabold leading-tight tracking-tight [word-break:keep-all] [line-break:strict]">{t(titleKey)}</h1>
        </div>
        <p className="num shrink-0 text-right">
          <span className="block text-[34px] font-extrabold leading-none tracking-tight">{itemCount}</span>
          <span className="mt-1 block text-[11px] text-muted-foreground">{badge ? badge[locale] : t('content.itemsCount', { n: itemCount })}</span>
        </p>
      </div>
      {introText && <p className="mt-3 max-w-xl text-[15px] leading-[1.85] text-muted-foreground">{introText}</p>}
    </div>
  );
}
