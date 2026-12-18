"use client";

import { useTheme } from './theme-provider';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import { Droplet, Flower2, Leaf, Sun } from 'lucide-react';

const THEMES = [
  { id: 'green' as const, Icon: Leaf, colors: 'from-green-400 to-emerald-500' },
  { id: 'pink' as const, Icon: Flower2, colors: 'from-pink-400 to-rose-500' },
  { id: 'yellow' as const, Icon: Sun, colors: 'from-amber-200 to-yellow-400' },
  { id: 'aqua' as const, Icon: Droplet, colors: 'from-sky-300 to-cyan-500' },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{t('theme.color')}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {THEMES.map((th) => (
          <button
            key={th.id}
            onClick={() => setTheme(th.id)}
            aria-label={t(`theme.changeTo.${th.id}` as TranslationKey)}
            className={`flex min-h-[98px] w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 p-3 transition-all ${
              theme === th.id
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-transparent bg-muted/50 hover:bg-muted'
            }`}
          >
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${th.colors} flex items-center justify-center text-lg`}>
              <th.Icon size={20} className="text-white" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium">{t(`theme.${th.id}` as TranslationKey)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
