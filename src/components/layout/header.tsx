'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { LanguageSwitcher } from '@/components/settings/language-switcher';

/**
 * Form-paper masthead: big Sprout wordmark on the home page with a plain
 * category line beside it, compact wordmark elsewhere. Sticky nav row with
 * the always-visible language switcher (日本語 / 中文 / English).
 */
export function Header() {
  const pathname = usePathname();
  const { t, lp } = useTranslation();
  const isHome = pathname === lp('/');

  const NAV = [
    { href: '/months', label: t('nav.months'), danger: false, hideMobile: false },
    { href: '/checklists', label: t('nav.list'), danger: false, hideMobile: false },
    { href: '/articles', label: t('nav.articles'), danger: false, hideMobile: false },
    { href: '/topics/danger-signs', label: t('nav.danger'), danger: true, hideMobile: true },
    { href: '/settings', label: t('nav.settings'), danger: false, hideMobile: true },
  ];

  return (
    <>
      <header>
        {isHome && (
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-2 px-4 pb-5 pt-7 sm:px-6 sm:pt-10">
            <Link
              href={lp('/')}
              aria-label="Sprout"
              className="font-heading text-[64px] font-black leading-[0.9] tracking-[-0.03em] sm:text-[104px]"
            >
              Sprout<span className="text-[var(--brand-deep)]">.</span>
            </Link>
            <p className="pb-2 text-left text-sm font-bold leading-snug text-muted-foreground [word-break:keep-all] sm:max-w-[36ch] sm:text-right sm:text-base">
              {t('content.coverTopLeft')}
            </p>
          </div>
        )}
      </header>

      <div className="sticky top-0 z-50 border-y-2 border-foreground bg-background">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 sm:gap-4 sm:px-6">
          {!isHome && (
            <Link
              href={lp('/')}
              aria-label="Sprout"
              className="flex min-h-11 shrink-0 items-center font-heading text-[26px] font-black leading-none tracking-[-0.02em]"
            >
              Sprout<span className="text-[var(--brand-deep)]">.</span>
            </Link>
          )}
          <nav
            className="scrollbar-hide flex min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:gap-3"
            aria-label={t('lp.mainNav')}
          >
            {NAV.map((item) => {
              const isActive = pathname.startsWith(lp(item.href));
              return (
                <Link
                  key={item.href}
                  href={lp(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`${item.hideMobile ? 'hidden sm:inline-flex' : 'inline-flex'} min-h-11 shrink-0 items-center whitespace-nowrap px-1 text-[13px] font-bold transition-colors sm:px-2 sm:text-[15px] ${
                    item.danger
                      ? 'text-[var(--shu)] hover:underline hover:underline-offset-4'
                      : isActive
                        ? 'text-foreground underline decoration-[var(--brand-deep)] decoration-[3px] underline-offset-4'
                        : 'text-foreground/80 hover:text-foreground hover:underline hover:underline-offset-4'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="shrink-0">
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </div>
    </>
  );
}
