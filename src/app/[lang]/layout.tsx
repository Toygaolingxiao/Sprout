import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { BottomNav } from '@/components/layout/bottom-nav';
import { WhatsNew } from '@/components/whats-new';
import { HeaderAdBanner } from '@/components/ads/header-ad-banner';
import { SiteFooter } from '@/components/content/site-footer';
import { LanguageProvider } from '@/lib/i18n/context';
import { isLocale, LOCALES } from '@/lib/i18n';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <LanguageProvider initialLocale={lang}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main
          className="mx-auto w-full max-w-2xl flex-1 px-4 py-4 sm:px-6 sm:py-8"
          style={{ paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom, 0px))' }}
        >
          {children}
          <div className="mt-10">
            <HeaderAdBanner />
          </div>
          <SiteFooter />
        </main>
        <WhatsNew />
        <BottomNav />
      </div>
    </LanguageProvider>
  );
}
