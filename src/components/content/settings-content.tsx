'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ThemeSwitcher } from '@/components/theme/theme-switcher';
import { FontSizeSwitcher } from '@/components/theme/font-size-switcher';
import { LanguageSwitcher } from '@/components/settings/language-switcher';
import { APP_VERSION, RELEASE_NOTES } from '@/data/release-notes';
import { CalendarDays, Download, Save, Share2, Upload } from 'lucide-react';
import { DeadlineCard } from '@/components/content/deadline-card';
import type { DeadlineItemProp } from '@/lib/content';
import {
  useLocalState,
  setDueDate,
  resetLocalState,
  exportLocalStateJson,
  importLocalStateJson,
} from '@/lib/local-progress';
import { useTranslation } from '@/lib/i18n/context';
import {
  ADS_CONSENT_KEY,
  ANALYTICS_OPT_OUT_KEY,
  CONSENT_CHANGE_EVENT,
  analyticsOptedOut,
} from '@/lib/analytics/access-client';
import { notifyAnalyticsOptOutChange } from '@/components/analytics/gated-analytics';

export function SettingsContent({ deadlineItems }: { deadlineItems: readonly DeadlineItemProp[] }) {
  const { t, lp } = useTranslation();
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
    if (!window.confirm(t('content.importConfirm'))) return;
    const text = await file.text();
    setMessage(importLocalStateJson(text) ? t('content.importOk') : t('content.importFail'));
  }

  function handleReset() {
    if (window.confirm(t('content.resetConfirm'))) {
      resetLocalState();
      setMessage(t('content.resetDone'));
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{t('settings.title')}</h1>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {t('content.settingsLocalDesc')}
        </p>
      </div>

      {message && (
        <p role="status" className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm">
          {message}
        </p>
      )}

      {/* Due date */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-1.5 text-base"><CalendarDays size={17} className="text-primary" aria-hidden="true" />{t('settings.dueDate')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">{t('settings.dueDateHint')}</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={local.dueDate ?? ''}
              onChange={(event) => {
                setDueDate(event.target.value || null);
                setMessage(
                  event.target.value ? t('content.dueDateSaved') : t('content.dueDateCleared'),
                );
              }}
              className="h-11 rounded-md border border-input bg-background px-3 text-sm"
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
        </CardContent>
      </Card>

      {/* Hard deadlines / calendar export */}
      <DeadlineCard items={deadlineItems} inlineDueDate={false} />

      {/* Display */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('settings.displayTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('settings.language')}</p>
            <LanguageSwitcher />
          </div>
          <Separator />
          <div className="space-y-2">
            <p className="text-sm font-medium">{t('settings.appearance')}</p>
            <ThemeSwitcher />
          </div>
          <Separator />
          <FontSizeSwitcher />
        </CardContent>
      </Card>

      {/* Data */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-1.5 text-base"><Save size={17} className="text-primary" aria-hidden="true" />{t('content.dataTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs text-muted-foreground">{t('content.localNote')}</p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" className="min-h-11" onClick={handleExport}>
              <Download size={14} aria-hidden="true" /> {t('content.export')}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} aria-hidden="true" /> {t('content.import')}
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
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
            >
              <Share2 size={14} aria-hidden="true" /> {t('share.title')}
            </Link>
          </div>
          <Separator />
          <Button type="button" variant="destructive" size="sm" className="min-h-11" onClick={handleReset}>
            {t('content.reset')}
          </Button>
        </CardContent>
      </Card>

      {/* Ads consent */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('ads.consentTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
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
        </CardContent>
      </Card>

      {/* Analytics opt-out */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('analytics.optOutTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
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
        </CardContent>
      </Card>

      {/* App info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('settings.appInfo')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('settings.version')}</span>
            <span className="font-mono text-xs">{APP_VERSION}</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border px-3 py-2">
            <span className="text-muted-foreground">{t('settings.manual')}</span>
            <Link href={lp('/manual')} className="inline-flex min-h-11 items-center text-xs font-medium text-primary hover:underline">
              {t('settings.openManual')}
            </Link>
          </div>
          <details className="rounded-lg border px-3 py-2">
            <summary className="cursor-pointer text-sm text-muted-foreground">
              {t('settings.releaseNotesBrief')}
            </summary>
            <div className="mt-2 space-y-2">
              {RELEASE_NOTES.slice(0, 5).map((note) => (
                <div key={note.version} className="rounded-md bg-muted/50 px-2 py-1.5">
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
        </CardContent>
      </Card>
    </div>
  );
}
