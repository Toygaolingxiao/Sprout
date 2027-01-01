'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { LanguageSwitcher } from '@/components/settings/language-switcher';

/**
 * Journal masthead: handwritten Sprout wordmark, a plain category line,
 * and a hairline nav row with the language switcher.
 */
export function Header() {
  const pathname = usePathname();
  const { t, lp } = useTranslation();
  const isHome = pathname === lp('/');

  const NAV = [
    { href: '/checklists/for-her', label: t('nav.forHer'), danger: false, hideMobile: false },
    { href: '/months', label: t('nav.months'), danger: false, hideMobile: true },
    { href: '/checklists', label: t('nav.list'), danger: false, hideMobile: true },
    { href: '/articles', label: t('nav.articles'), danger: false, hideMobile: false },
    { href: '/topics/danger-signs', label: t('nav.danger'), danger: true, hideMobile: true },
    { href: '/settings', label: t('nav.settings'), danger: false, hideMobile: true },
  ];

  return (
    <header>
        {isHome && (
          <div className="mx-auto hidden w-full max-w-6xl flex-wrap items-end justify-between gap-x-6 gap-y-2 px-4 pb-3 pt-6 sm:flex sm:px-6 sm:pt-8">
            <Link
              href={lp('/')}
              aria-label="Sprout"
              className="font-heading text-[32px] font-normal leading-none sm:text-[40px]"
            >
              Sprout<span className="text-[var(--brand-decor)]">.</span>
            </Link>
            <p className="pb-1 text-left text-sm leading-snug text-muted-foreground [word-break:keep-all] sm:max-w-[36ch] sm:text-right sm:text-base">
              {t('content.coverTopLeft')}
            </p>
          </div>
        )}
      <div className="sticky top-0 z-50 border-y border-[var(--line)] bg-background/95">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-1 px-3 sm:gap-4 sm:px-6">
          <Link
            href={lp('/')}
            aria-label="Sprout"
            className="flex min-h-11 shrink-0 items-center font-heading text-xl font-normal leading-none sm:text-[26px]"
          >
            Sprout<span className="text-[var(--brand-deep)]">.</span>
          </Link>
          <nav
            className="scrollbar-hide min-w-0 flex-1 overflow-x-auto"
            aria-label={t('lp.mainNav')}
          >
            <ul className="flex items-center gap-1 sm:gap-3">
            {NAV.map((item) => {
              const isActive =
                pathname.startsWith(lp(item.href)) &&
                // /checklists/for-her has its own nav entry; don't light both.
                !(item.href === '/checklists' && pathname.startsWith(lp('/checklists/for-her')));
              return (
                <li key={item.href} className="list-none">
                <Link
                  href={lp(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`${item.hideMobile ? 'hidden sm:inline-flex' : 'inline-flex'} min-h-11 min-w-11 shrink-0 items-center justify-center whitespace-nowrap px-1 text-sm font-bold transition-colors sm:px-2 sm:text-base ${
                    item.danger
                      ? 'text-[var(--shu)] hover:underline hover:underline-offset-4'
                      : isActive
                        ? 'text-foreground underline decoration-[var(--brand-deep)] decoration-2 underline-offset-4'
                        : 'text-foreground/80 hover:text-foreground hover:underline hover:underline-offset-4'
                  }`}
                >
                  {item.label}
                </Link>
                </li>
              );
            })}
            </ul>
          </nav>
          <div className="shrink-0">
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </div>
    </header>
  );
}
