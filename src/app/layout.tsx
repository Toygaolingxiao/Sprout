import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { AnalyticsBeacon } from "@/components/analytics/analytics-beacon";
import { GaScript } from "@/components/analytics/ga-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout-rose.vercel.app').replace(/\/$/, '');
const ADSENSE_FALLBACK_CLIENT_ID = 'ca-pub-3719155026592660';
const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? ADSENSE_FALLBACK_CLIENT_ID;

export const metadata: Metadata = {
  title: "Sprout - 妊活・妊娠・産後・育児のチェックリスト（登録不要）",
  description: "妊活から育児まで164項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日から目安日も自動計算。",
  metadataBase: new URL(siteUrl),
  manifest: '/manifest.json',
  verification: { google: '19RkCHl4OqEm-mPtALsxviEsBnu7NLEwhyZEcVJ4-MU' },
  keywords: ['妊活', '妊娠 チェックリスト', '出産準備', '産後 手続き', '育児', '母子手帳', '出生届', '児童手当', 'マタニティ'],
  other: adsenseClientId ? { 'google-adsense-account': adsenseClientId } : undefined,
  icons: {
    icon: '/favicon.svg?v=2',
    apple: '/icons/icon-192.png',
  },
  openGraph: {
    title: 'Sprout - 妊活・妊娠・産後・育児のチェックリスト',
    description: '164項目をステージ別・妊娠月数別に公開。登録不要でチェックでき、進捗は端末に保存されます。',
    url: siteUrl,
    siteName: 'Sprout',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sprout - 妊活・妊娠・産後・育児のチェックリスト',
    description: '164項目をステージ別・妊娠月数別に公開。登録不要。',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Sprout',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // html lang defaults to ja; the [lang] layout's LanguageProvider sets the
  // correct document language on mount for /zh and /en pages.
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
          <Analytics />
          <AnalyticsBeacon />
          <GaScript />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
