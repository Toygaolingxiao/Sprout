'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { CalendarDays, CircleCheck, HeartHandshake, House, TriangleAlert } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const { t, lp } = useTranslation();

  const NAV_ITEMS = [
    { href: '/', label: t('nav.home'), Icon: House, danger: false },
    { href: '/checklists', label: t('nav.list'), Icon: CircleCheck, danger: false },
    { href: '/months', label: t('nav.monthsShort'), Icon: CalendarDays, danger: false },
    { href: '/topics/danger-signs', label: t('nav.dangerShort'), Icon: TriangleAlert, danger: true },
    { href: '/checklists/for-her', label: t('nav.forHer'), Icon: HeartHandshake, danger: false },
  ];

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-50 border-t border-[var(--line)] bg-background sm:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === lp('/')
              : pathname.startsWith(lp(item.href)) &&
                !(item.href === '/checklists' && pathname.startsWith(lp('/checklists/for-her')));
          return (
            <Link
              key={item.href}
              href={lp(item.href)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 border-t-[3px] px-0.5 py-1 text-xs leading-none transition-colors ${
                isActive
                  ? 'border-[var(--brand-deep)] font-black text-foreground'
                  : item.danger
                    ? 'border-transparent font-bold text-[var(--shu)]'
                    : 'border-transparent font-medium text-muted-foreground'
              }`}
            >
              <item.Icon size={20} strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap text-center">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
