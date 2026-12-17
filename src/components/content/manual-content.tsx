'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  const { t } = useTranslation();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{t('manual.title')}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('manual.subtitle')}</p>
      </div>
      {SECTIONS.map((section, index) => (
        <Card key={section.titleKey}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              {index + 1}. {t(section.titleKey)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed">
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
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
