'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { LanguageSwitcher } from '@/components/settings/language-switcher';

/**
 * Magazine skeleton (Issue #4 batch 2): ink top strip, Sprout. masthead
 * with issue block on the home cover, compact masthead elsewhere, and a
 * sticky hairline nav row with text-link language switching.
 */
export function Header() {
  const pathname = usePathname();
  const { locale, t, lp } = useTranslation();
  const isHome = pathname === lp('/');

  const NAV = [
    { href: '/months', label: t('nav.months'), danger: false, hideMobile: false },
    { href: '/checklists', label: t('nav.list'), danger: false, hideMobile: false },
    { href: '/articles', label: t('nav.articles'), danger: false, hideMobile: false },
    { href: '/topics/danger-signs', label: t('nav.danger'), danger: true, hideMobile: true },
    { href: '/settings', label: t('nav.settings'), danger: false, hideMobile: true },
  ];

  const now = new Date();
  const issueDate =
    locale === 'en'
      ? `${now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} issue`
      : `${now.getFullYear()}年${now.getMonth() + 1}月号`;

  return (
    <>
      <header>
        <div className="bg-[var(--ink-solid)] text-[var(--paper-solid)]">
          <div className="mx-auto flex w-full max-w-6xl items-baseline justify-between gap-4 px-4 py-2 text-[11px] tracking-[0.22em] sm:px-6 sm:text-xs">
            <span className="truncate">{t('content.coverTopLeft')}</span>
            <span className="hidden shrink-0 sm:block">{t('content.coverTopRight')}</span>
          </div>
        </div>

        {isHome && (
          <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4 px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
            <Link
              href={lp('/')}
              aria-label="Sprout"
              className="font-heading text-[52px] font-black leading-[0.95] tracking-[-0.02em] sm:text-[76px]"
            >
              Sprout<span className="text-[var(--brand-deep)]">.</span>
            </Link>
            <div className="shrink-0 pb-1 text-right text-[13px] leading-[1.9]">
              <span className="inline-block bg-[var(--shu-solid)] px-2.5 py-0.5 font-bold text-[var(--paper-solid)]">
                {t('content.issueSpecial')}
              </span>
              <span className="num mt-1 block">{issueDate}</span>
              <span className="block text-muted-foreground">{t('content.issueRange')}</span>
            </div>
          </div>
        )}
      </header>

      <div className="sticky top-0 z-50 border-y border-foreground/70 bg-background">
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
                        ? 'text-foreground underline decoration-[var(--kin)] decoration-[3px] underline-offset-4'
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
