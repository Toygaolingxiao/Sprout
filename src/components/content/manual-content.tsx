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
        <h1 className="page-title">{t('manual.title')}</h1>
        <p className="mt-3 reading-copy text-muted-foreground">{t('manual.subtitle')}</p>
      </div>
      <PageIllustration illustration={MANUAL_ILLUSTRATION} locale={locale} variant="banner" />
      {SECTIONS.map((section, index) => (
        <section key={section.titleKey} className="journal-panel">
          <h2 className="section-title">
            {index + 1}. {t(section.titleKey)}
          </h2>
          <div className="reading-copy mt-3">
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
