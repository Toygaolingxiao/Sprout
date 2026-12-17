import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Analytics } from "@vercel/analytics/react";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { LanguageProvider } from "@/lib/i18n/context";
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
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout-rose.vercel.app').replace(/\/$/, '');
const ADSENSE_FALLBACK_CLIENT_ID = 'ca-pub-3719155026592660';
const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? ADSENSE_FALLBACK_CLIENT_ID;

export const metadata: Metadata = {
  title: "Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト（登録不要）",
  description: "妊活から育児まで132項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日から目安日も自動計算。",
  metadataBase: new URL(siteUrl),
  manifest: '/manifest.json',
  keywords: ['妊活', '妊娠 チェックリスト', '出産準備', '産後 手続き', '育児', '母子手帳', '出生届', '児童手当', 'マタニティ'],
  icons: {
    icon: '/favicon.svg',
    apple: '/icons/icon-192.png',
  },
  openGraph: {
    title: 'Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト',
    description: '132項目をステージ別・妊娠月数別に公開。登録不要でチェックでき、進捗は端末に保存されます。',
    url: siteUrl,
    siteName: 'Sprout',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sprout 🌱 - 妊活・妊娠・産後・育児のチェックリスト',
    description: '132項目をステージ別・妊娠月数別に公開。登録不要。',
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
  // Content pages are statically generated in Japanese for SEO; the client
  // LanguageProvider switches to the stored locale (zh/en) after mount.
  // Reading the locale cookie here would force every route dynamic.
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {adsenseClientId && (
          <Script
            id="sprout-adsense-site-verification"
            strategy="beforeInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}
        <ThemeProvider>
          <LanguageProvider initialLocale="ja">
            {children}
          </LanguageProvider>
          <Toaster />
          <Analytics />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
