'use client';

import { Badge } from '@/components/ui/badge';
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
    <div className="mt-6 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h1 className="flex min-w-0 items-center gap-2 text-[26px] font-bold leading-snug [word-break:keep-all] [line-break:strict]">
          <span className="flex flex-shrink-0 items-center text-primary">{icon}</span>
          <span>{t(titleKey)}</span>
        </h1>
        <Badge variant="secondary" className="flex-shrink-0">
          {badge ? badge[locale] : t('content.itemsCount', { n: itemCount })}
        </Badge>
      </div>
      {introText && <p className="text-[15px] leading-[1.8] text-muted-foreground">{introText}</p>}
    </div>
  );
}
