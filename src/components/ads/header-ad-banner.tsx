"use client";

import { useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { AdsenseScript } from '@/components/ads/adsense-script';
import { AdsenseSlot } from '@/components/ads/adsense-slot';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n/context';
import { ADS_CONSENT_KEY, CONSENT_CHANGE_EVENT } from '@/lib/analytics/access-client';

export { ADS_CONSENT_KEY };
const ADSENSE_FALLBACK_SLOT_TOP = '5167037122';
const ADSENSE_FALLBACK_SLOT_BOTTOM = '6169127600';

type AdsConsentState = 'granted' | 'denied' | null;

function isShoppingIntent(pathname: string): boolean {
  return pathname.includes('/topics/shopping') || pathname.includes('/topics/hospital-bag');
}

/**
 * Conservative consent default: AdSense is not loaded until the visitor
 * explicitly accepts. The long consent card is shown once, on first visit.
 * After a choice, ads stay as a placeholder only on shopping-intent pages.
 */
export function HeaderAdBanner() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [consentOverride, setConsentOverride] = useState<AdsConsentState>(null);
  const storedConsent = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
      window.addEventListener('storage', onStoreChange);
      return () => {
        window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
        window.removeEventListener('storage', onStoreChange);
      };
    },
    () => {
      const saved = localStorage.getItem(ADS_CONSENT_KEY);
      return saved === 'granted' || saved === 'denied' ? saved : null;
    },
    () => null,
  );
  const adsConsent = consentOverride ?? storedConsent;
  const [adsReady, setAdsReady] = useState(false);

  useEffect(() => {
    if (adsConsent !== 'granted') return;
    const hasAdsSdk = () =>
      Array.isArray((window as Window & { adsbygoogle?: unknown[] }).adsbygoogle);
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (hasAdsSdk()) {
        setAdsReady(true);
        window.clearInterval(timer);
      } else if (attempts >= 40) {
        window.clearInterval(timer);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [adsConsent]);

  const updateAdsConsent = (value: Exclude<AdsConsentState, null>) => {
    setConsentOverride(value);
    localStorage.setItem(ADS_CONSENT_KEY, value);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  };

  if (adsConsent === 'denied') return null;

  if (adsConsent !== 'granted') {
    return (
      <div className="border border-dashed border-[var(--line)] bg-[var(--paper-deep)] px-3 py-2">
        <p className="text-base font-bold text-foreground">{t('ads.consentTitle')}</p>
        <p className="reading-note mt-2 text-muted-foreground">{t('ads.consentDescription')}</p>
        <div className="mt-2 flex gap-2">
          <Button size="sm" className="min-h-11" onClick={() => updateAdsConsent('granted')}>
            {t('ads.consentAccept')}
          </Button>
          <Button size="sm" variant="outline" className="min-h-11" onClick={() => updateAdsConsent('denied')}>
            {t('ads.consentDecline')}
          </Button>
        </div>
      </div>
    );
  }

  if (!isShoppingIntent(pathname)) return null;

  const topSlotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_CHECKLIST_TOP ?? ADSENSE_FALLBACK_SLOT_TOP;
  const bottomSlotId =
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_CHECKLIST_BOTTOM ?? ADSENSE_FALLBACK_SLOT_BOTTOM;
  const activeSlotId = pathname.includes('/settings') ? bottomSlotId : topSlotId;

  return (
    <div className="w-full">
      <AdsenseScript enabled onLoaded={() => setAdsReady(true)} />
      <AdsenseSlot ready={adsReady} slotId={activeSlotId} compact className="!h-[108px] sm:!h-[120px]" />
    </div>
  );
}
