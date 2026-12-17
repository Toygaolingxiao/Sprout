import { Header } from '@/components/layout/header';
import { BottomNav } from '@/components/layout/bottom-nav';
import { WhatsNew } from '@/components/whats-new';
import { HeaderAdBanner } from '@/components/ads/header-ad-banner';
import { SiteFooter } from '@/components/content/site-footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main
        className="mx-auto w-full max-w-2xl flex-1 px-4 py-4 sm:px-6 sm:py-8"
        style={{ paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom, 0px))' }}
      >
        {children}
        <div className="mt-10">
          <HeaderAdBanner subscriptionTier="free" />
        </div>
        <SiteFooter />
      </main>
      <WhatsNew />
      <BottomNav />
    </div>
  );
}
