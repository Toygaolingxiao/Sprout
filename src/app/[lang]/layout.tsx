import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { THEME_INIT_SCRIPT } from "@/components/theme/theme-script";
import { GatedAnalytics } from "@/components/analytics/gated-analytics";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { AnalyticsBeacon } from "@/components/analytics/analytics-beacon";
import { GaScript } from "@/components/analytics/ga-script";
import "../globals.css";
import { TOTAL_ITEMS } from '@/lib/total-items';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { BottomNav } from '@/components/layout/bottom-nav';
import { WhatsNew } from '@/components/whats-new';
import { HeaderAdBanner } from '@/components/ads/header-ad-banner';
import { SiteFooter } from '@/components/content/site-footer';
import { HTML_LANG, isLocale, LOCALES, type Locale, type TranslationKey } from '@/lib/i18n/shared';
import { LanguageProvider } from '@/lib/i18n/context';
import { ja } from '@/lib/i18n/translations/ja';
import { zh } from '@/lib/i18n/translations/zh';
import { en } from '@/lib/i18n/translations/en';
import type { ReactNode } from 'react';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout.sommeatlas.com').replace(/\/$/, '');
const ADSENSE_FALLBACK_CLIENT_ID = 'ca-pub-3719155026592660';
const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? ADSENSE_FALLBACK_CLIENT_ID;

const LAYOUT_COPY: Record<'ja' | 'zh' | 'en', { title: string; description: string; ogTitle: string; ogDescription: string; keywords: string[]; locale: string }> = {
  ja: {
    title: '日本の妊娠・出産・育児チェックリスト｜期限と手続き | Sprout',
    description: `妊活から育児まで${TOTAL_ITEMS}項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日から目安日も自動計算。`,
    ogTitle: '日本の妊娠・出産・育児チェックリスト | Sprout',
    ogDescription: `${TOTAL_ITEMS}項目をステージ別・妊娠月数別に公開。登録不要でチェックでき、進捗は端末に保存されます。`,
    keywords: ['妊活', '妊娠 チェックリスト', '出産準備', '産後 手続き', '育児', '母子健康手帳', '母子手帳', '出生届', '児童手当', 'マタニティ'],
    locale: 'ja_JP',
  },
  zh: {
    title: '日本怀孕生产育儿清单｜期限与手续 | Sprout',
    description: `从备孕到育儿共${TOTAL_ITEMS}条清单，按阶段和怀孕月份公开。无需注册即可勾选，进度保存在本机。填预产期后会自动算出参考日期。`,
    ogTitle: '日本怀孕生产育儿清单 | Sprout',
    ogDescription: `共${TOTAL_ITEMS}条，按阶段和怀孕月份公开。无需注册即可勾选，进度保存在本机。`,
    keywords: ['备孕', '怀孕清单', '生产准备', '产后手续', '育儿', '母子健康手册', '出生申报', '儿童津贴'],
    locale: 'zh_CN',
  },
  en: {
    title: 'Japan pregnancy and childcare checklist | deadlines and paperwork | Sprout',
    description: `${TOTAL_ITEMS} checklist items from trying to conceive through childcare, by stage and pregnancy month. No sign-up: check items off and keep progress on your device. Due-date targets are calculated automatically.`,
    ogTitle: 'Japan pregnancy and childcare checklist | Sprout',
    ogDescription: `${TOTAL_ITEMS} items by stage and pregnancy month. No sign-up; progress stays on your device.`,
    keywords: ['trying to conceive', 'pregnancy checklist', 'birth preparation', 'postpartum paperwork', 'childcare', 'Maternal and Child Health Handbook', 'birth registration', 'child allowance'],
    locale: 'en_US',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === 'zh' || lang === 'en' ? lang : 'ja';
  const copy = LAYOUT_COPY[locale];
  return {
    title: copy.title,
    description: copy.description,
    metadataBase: new URL(siteUrl),
    manifest: '/manifest.json',
    verification: { google: '19RkCHl4OqEm-mPtALsxviEsBnu7NLEwhyZEcVJ4-MU' },
    keywords: copy.keywords,
    other: adsenseClientId ? { 'google-adsense-account': adsenseClientId } : undefined,
    icons: {
      icon: '/favicon.svg?v=2',
      apple: '/icons/icon-192.png',
    },
    openGraph: {
      title: copy.ogTitle,
      description: copy.ogDescription,
      url: `${siteUrl}/${locale}`,
      siteName: 'Sprout',
      locale: copy.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.ogTitle,
      description: copy.ogDescription,
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: 'Sprout',
    },
  };
}

/**
 * UI dictionaries stay server-side: the root layout hands only the current
 * locale's dictionary to the client provider (serialized in the RSC
 * payload), so no page downloads the other two languages' strings in JS.
 * Switching language fetches the target locale's payload during navigation
 * (the switcher shows a pending state). A dynamic-import code split was
 * tried first; Turbopack merged all three providers into one chunk that
 * every page loaded, so it saved nothing.
 */
const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { ja, zh, en };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

const SKIP_TO_CONTENT: Record<Locale, string> = {
  ja: '本文へスキップ',
  zh: '跳到主要内容',
  en: 'Skip to main content',
};

/**
 * Root layout (the [lang] segment is the top-most layout, so <html lang>
 * is correct in the first SSR paint for /ja, /zh and /en — no client-side
 * correction). Unmatched URLs are served by app/global-not-found.tsx;
 * notFound() inside a locale renders app/[lang]/not-found.tsx.
 */
export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={HTML_LANG[lang]}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        {/* Pre-paint dark class + font size: no white flash on cold load. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LanguageProvider initialLocale={lang} dictionary={DICTIONARIES[lang]}>
            <div className="flex min-h-screen flex-col">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:bg-[var(--brand-solid)] focus:px-4 focus:font-bold focus:text-[var(--paper-solid)]"
              >
                {SKIP_TO_CONTENT[lang]}
              </a>
              <Header />
              {/* Journal pages share the header width. The home cover still
                  breaks out full-bleed via .magazine-wide. */}
              <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-4 pb-24 outline-none sm:px-6 sm:py-8 sm:pb-8">
                {children}
                <div className="mt-10">
                  <HeaderAdBanner />
                </div>
              </main>
              <SiteFooter />
              <WhatsNew />
              <BottomNav />
            </div>
          </LanguageProvider>
          <GatedAnalytics />
          <AnalyticsBeacon />
          <GaScript />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
