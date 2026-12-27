'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FontSizeSwitcher } from '@/components/theme/font-size-switcher';
import { LanguageSwitcher } from '@/components/settings/language-switcher';
import { APP_VERSION, RELEASE_NOTES } from '@/data/release-notes';
import { DeadlineCard } from '@/components/content/deadline-card';
import { PageIllustration } from '@/components/content/page-illustration';
import type { DeadlineItemProp } from '@/lib/content';
import { SETTINGS_ILLUSTRATION } from '@/lib/illustrations';
import {
  useLocalState,
  setDueDate,
  resetLocalState,
  exportLocalStateJson,
  importLocalStateJson,
  isDueDateWithinSoftRange,
  MAX_IMPORT_BYTES,
} from '@/lib/local-progress';
import { PersistWarning } from '@/components/content/persist-warning';
import { useTranslation } from '@/lib/i18n/context';
import {
  ADS_CONSENT_KEY,
  ANALYTICS_OPT_OUT_KEY,
  CONSENT_CHANGE_EVENT,
  analyticsOptedOut,
} from '@/lib/analytics/access-client';
import { notifyAnalyticsOptOutChange } from '@/components/analytics/gated-analytics';

export function SettingsContent({ deadlineItems }: { deadlineItems: readonly DeadlineItemProp[] }) {
  const { locale, t, lp } = useTranslation();
  const local = useLocalState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [adsOverride, setAdsOverride] = useState<'granted' | 'denied' | null>(null);
  const storedAds = useSyncExternalStore(
    () => () => {},
    () => {
      const v = localStorage.getItem(ADS_CONSENT_KEY);
      return v === 'granted' || v === 'denied' ? v : null;
    },
    () => null,
  );
  const adsConsent = adsOverride ?? storedAds;
  const [optOutOverride, setOptOutOverride] = useState<boolean | null>(null);
  const storedOptOut = useSyncExternalStore(
    () => () => {},
    () => localStorage.getItem(ANALYTICS_OPT_OUT_KEY) === '1',
    () => false,
  );
  const browserSignal = useSyncExternalStore(
    () => () => {},
    () => analyticsOptedOut() && localStorage.getItem(ANALYTICS_OPT_OUT_KEY) !== '1',
    () => false,
  );
  const analyticsStopped = (optOutOverride ?? storedOptOut) || browserSignal;
  function setAnalyticsOptOut(stop: boolean) {
    setOptOutOverride(stop);
    if (stop) localStorage.setItem(ANALYTICS_OPT_OUT_KEY, '1');
    else localStorage.removeItem(ANALYTICS_OPT_OUT_KEY);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    notifyAnalyticsOptOutChange();
  }

  function setAdsConsent(value: 'granted' | 'denied') {
    setAdsOverride(value);
    localStorage.setItem(ADS_CONSENT_KEY, value);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  }

  function handleExport() {
    const blob = new Blob([exportLocalStateJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sprout-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImportFile(file: File) {
    if (file.size > MAX_IMPORT_BYTES) {
      setMessage(t('content.importTooLarge'));
      return;
    }
    if (!window.confirm(t('content.importConfirm'))) return;
    const text = await file.text();
    const result = importLocalStateJson(text);
    if (!result.ok) {
      setMessage(
        result.error === 'too_large'
          ? t('content.importTooLarge')
          : result.error === 'persist_failed'
            ? t('content.persistFail')
            : t('content.importFail'),
      );
    } else if (result.dropped > 0) {
      setMessage(t('content.importOkDropped', { count: result.dropped }));
    } else {
      setMessage(t('content.importOk'));
    }
  }

  function handleReset() {
    if (window.confirm(t('content.resetConfirm'))) {
      resetLocalState();
      setMessage(t('content.resetDone'));
    }
  }

  return (
    <div className="space-y-8">
      <div className="journal-rule">
        <h1 className="text-[clamp(32px,5.5vw,48px)] font-normal leading-[1.28]">{t('settings.title')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">
          {t('content.settingsLocalDesc')}
        </p>
      </div>

      <PageIllustration illustration={SETTINGS_ILLUSTRATION} locale={locale} variant="banner" />

      <PersistWarning />

      {message && (
        <p role="status" className="border border-dashed border-[var(--line)] bg-[var(--paper-deep)] px-3 py-2 text-sm">
          {message}
        </p>
      )}

      <section className="journal-panel space-y-3">
        <h2 className="font-heading text-[26px] font-normal">{t('settings.dueDate')}</h2>
        <p className="text-xs text-muted-foreground">{t('settings.dueDateHint')}</p>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            lang={locale === 'zh' ? 'zh-CN' : locale}
            value={local.dueDate ?? ''}
            onChange={(event) => {
              const value = event.target.value;
              // Soft range check: a date far outside any real pregnancy is
              // almost always a mistyped year — confirm before saving.
              if (
                value &&
                !isDueDateWithinSoftRange(value) &&
                !window.confirm(t('content.dueDateRangeConfirm', { date: value }))
              ) {
                event.target.value = local.dueDate ?? '';
                return;
              }
              setDueDate(value || null);
              setMessage(value ? t('content.dueDateSaved') : t('content.dueDateCleared'));
            }}
            className="h-11 rounded-none border border-input bg-background px-3 text-sm"
            aria-label={t('settings.dueDate')}
          />
          {local.dueDate && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11"
              onClick={() => {
                setDueDate(null);
                setMessage(t('content.dueDateCleared'));
              }}
            >
              {t('content.clear')}
            </Button>
          )}
        </div>
      </section>

      <DeadlineCard items={deadlineItems} inlineDueDate={false} />

      <section className="journal-panel space-y-4">
        <h2 className="font-heading text-[26px] font-normal">{t('settings.displayTitle')}</h2>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('settings.language')}</p>
          <LanguageSwitcher />
        </div>
        <FontSizeSwitcher />
      </section>

      <section className="journal-panel space-y-3">
        <h2 className="font-heading text-[26px] font-normal">{t('content.dataTitle')}</h2>
        <p className="text-xs text-muted-foreground">{t('content.localNote')}</p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" className="min-h-11" onClick={handleExport}>
            {t('content.export')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11"
            onClick={() => fileInputRef.current?.click()}
          >
            {t('content.import')}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            aria-label={t('content.import')}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleImportFile(file);
              event.target.value = '';
            }}
          />
        </div>
        <div>
          <Link
            href={`${lp('/checklists')}#share-progress`}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
          >
            {t('share.title')}
          </Link>
        </div>
        <Button type="button" variant="destructive" size="sm" className="min-h-11" onClick={handleReset}>
          {t('content.reset')}
        </Button>
      </section>

      <section className="journal-panel space-y-3">
        <h2 className="font-heading text-[26px] font-normal">{t('ads.consentTitle')}</h2>
        <p className="text-xs text-muted-foreground">{t('ads.consentDescription')}</p>
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            className="min-h-11"
            variant={adsConsent === 'granted' ? 'default' : 'outline'}
            aria-pressed={adsConsent === 'granted'}
            onClick={() => setAdsConsent('granted')}
          >
            {t('ads.consentAccept')}
          </Button>
          <Button
            type="button"
            size="sm"
            className="min-h-11"
            variant={adsConsent === 'denied' ? 'default' : 'outline'}
            aria-pressed={adsConsent === 'denied'}
            onClick={() => setAdsConsent('denied')}
          >
            {t('ads.consentDecline')}
          </Button>
        </div>
      </section>

      <section className="journal-panel space-y-3">
        <h2 className="font-heading text-[26px] font-normal">{t('analytics.optOutTitle')}</h2>
        <p className="text-xs text-muted-foreground">{t('analytics.optOutDescription')}</p>
        {analyticsStopped && (
          <p role="status" className="text-xs font-medium">{t('analytics.optOutActive')}</p>
        )}
        <Button
          type="button"
          size="sm"
          className="min-h-11"
          variant={analyticsStopped ? 'default' : 'outline'}
          aria-pressed={analyticsStopped}
          onClick={() => setAnalyticsOptOut(!(optOutOverride ?? storedOptOut))}
        >
          {analyticsStopped && !browserSignal ? t('analytics.optOutOff') : t('analytics.optOutOn')}
        </Button>
      </section>

      <section className="journal-panel space-y-3 text-sm">
        <h2 className="font-heading text-[26px] font-normal">{t('settings.appInfo')}</h2>
        <div className="flex justify-between">
          <span className="text-muted-foreground">{t('settings.version')}</span>
          <span className="font-mono text-xs">{APP_VERSION}</span>
        </div>
        <div className="flex items-center justify-between border-y border-dashed border-[var(--line)] py-2">
          <span className="text-muted-foreground">{t('settings.manual')}</span>
          <Link href={lp('/manual')} className="inline-flex min-h-11 items-center text-xs font-medium text-primary hover:underline">
            {t('settings.openManual')}
          </Link>
        </div>
        <details className="border-b border-dashed border-[var(--line)] py-2">
          <summary className="cursor-pointer text-sm text-muted-foreground">
            {t('settings.releaseNotesBrief')}
          </summary>
          <div className="mt-2 space-y-2">
            {RELEASE_NOTES.slice(0, 5).map((note) => (
              <div key={note.version} className="bg-[var(--paper-deep)] px-2 py-1.5">
                <p className="text-xs font-medium">
                  v{note.version}
                  <span className="ml-1 text-muted-foreground">({note.date})</span>
                </p>
                <ul className="mt-1 list-disc pl-4 text-xs text-muted-foreground">
                  {note.items.slice(0, 3).map((item) => (
                    <li key={`${note.version}-${item}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </section>
    </div>
  );
}
