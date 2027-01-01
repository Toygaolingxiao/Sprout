'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/lib/i18n/context';
import { CalendarDays, CircleCheck, HeartHandshake, House, TriangleAlert } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const { locale, t, lp } = useTranslation();
  const NAV_LABEL = { ja: 'モバイルナビゲーション', zh: '移动端导航', en: 'Mobile navigation' }[locale];

  const NAV_ITEMS = [
    { href: '/', label: t('nav.home'), Icon: House, danger: false },
    { href: '/checklists', label: t('nav.list'), Icon: CircleCheck, danger: false },
    { href: '/months', label: t('nav.monthsShort'), Icon: CalendarDays, danger: false },
    { href: '/topics/danger-signs', label: t('nav.dangerShort'), Icon: TriangleAlert, danger: true },
    { href: '/checklists/for-her', label: t('nav.forHer'), Icon: HeartHandshake, danger: false },
  ];

  return (
    <nav aria-label={NAV_LABEL} className="fixed right-0 bottom-0 left-0 z-50 border-t border-[var(--line)] bg-background sm:hidden">
      <ul className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === lp('/')
              : pathname.startsWith(lp(item.href)) &&
                !(item.href === '/checklists' && pathname.startsWith(lp('/checklists/for-her')));
          return (
            <li key={item.href} className="flex min-w-0 flex-1 list-none">
            <Link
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
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
