'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';

export function BottomNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const NAV_ITEMS = [
    { href: '/', label: t('nav.home'), icon: '🏠' },
    { href: '/checklists', label: t('nav.list'), icon: '✅' },
    { href: '/months', label: t('nav.months'), icon: '🗓️' },
    { href: '/topics/danger-signs', label: t('nav.danger'), icon: '⚠️' },
    { href: '/settings', label: t('nav.settings'), icon: '⚙️' },
  ];

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-border/60 bg-background shadow-[0_-1px_3px_rgba(0,0,0,0.06)] sm:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-1 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-md px-1 py-2 text-[11px] transition-colors ${
                isActive ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
