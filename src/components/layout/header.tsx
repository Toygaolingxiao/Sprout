'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { LanguageSwitcher } from '@/components/settings/language-switcher';
import { SproutLogo } from '@/components/brand/sprout-logo';

export function Header() {
  const pathname = usePathname();
  const { t, lp } = useTranslation();

  const NAV = [
    { href: '/', label: t('nav.home') },
    { href: '/checklists', label: t('nav.checklist') },
    { href: '/months', label: t('nav.months') },
    { href: '/articles', label: t('nav.articles') },
    { href: '/topics/danger-signs', label: t('nav.danger') },
    { href: '/settings', label: t('nav.settings') },
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-primary/10"
      style={{
        background:
          'linear-gradient(to right, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))',
      }}
    >
      <div className="mx-auto flex h-14 w-full max-w-4xl items-center gap-3 px-4 sm:px-6">
        <Link href={lp('/')} className="flex min-h-11 flex-shrink-0 items-center gap-1.5 text-lg font-bold text-primary">
          <SproutLogo size={26} />
          <span>Sprout</span>
        </Link>
        <nav className="hidden min-w-0 flex-1 items-center gap-1 sm:flex" aria-label={t('lp.mainNav')}>
          {NAV.map((item) => {
            const isActive =
              item.href === '/' ? pathname === lp('/') : pathname.startsWith(lp(item.href));
            return (
              <Link
                key={item.href}
                href={lp(item.href)}
                className={`inline-flex min-h-11 items-center border-b-2 px-2 text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-primary font-bold text-[var(--brand-deep)] dark:text-primary'
                    : 'border-transparent font-medium text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex-shrink-0">
          <LanguageSwitcher variant="compact" />
        </div>
      </div>
    </header>
  );
}
