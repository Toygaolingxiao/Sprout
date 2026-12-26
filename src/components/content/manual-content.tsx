'use client';

import { PageIllustration } from '@/components/content/page-illustration';
import { MANUAL_ILLUSTRATION } from '@/lib/illustrations';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';

const SECTIONS: { titleKey: TranslationKey; itemKeys: TranslationKey[]; ordered: boolean }[] = [
  {
    titleKey: 'manual.section.start',
    itemKeys: ['manual.start.step1', 'manual.start.step2', 'manual.start.step3'],
    ordered: true,
  },
  {
    titleKey: 'manual.section.family',
    itemKeys: ['manual.family.step1', 'manual.family.step2', 'manual.family.step3', 'manual.family.note'],
    ordered: true,
  },
  {
    titleKey: 'manual.section.checklist',
    itemKeys: ['manual.checklist.item1', 'manual.checklist.item2', 'manual.checklist.item3'],
    ordered: false,
  },
  {
    titleKey: 'manual.section.troubleshoot',
    itemKeys: ['manual.troubleshoot.item1', 'manual.troubleshoot.item2', 'manual.troubleshoot.item3'],
    ordered: false,
  },
];

export function ManualContent() {
  const { locale, t } = useTranslation();
  return (
    <div className="space-y-8">
      <div className="journal-rule">
        <h1 className="text-[clamp(32px,5.5vw,48px)] font-normal leading-[1.28]">{t('manual.title')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{t('manual.subtitle')}</p>
      </div>
      <PageIllustration illustration={MANUAL_ILLUSTRATION} locale={locale} />
      {SECTIONS.map((section, index) => (
        <section key={section.titleKey} className="journal-panel">
          <h2 className="font-heading text-[26px] font-normal">
            {index + 1}. {t(section.titleKey)}
          </h2>
          <div className="mt-3 text-sm leading-[1.9]">
            {section.ordered ? (
              <ol className="list-decimal space-y-1 pl-5">
                {section.itemKeys.map((key) => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ol>
            ) : (
              <ul className="list-disc space-y-1 pl-5">
                {section.itemKeys.map((key) => (
                  <li key={key}>{t(key)}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
