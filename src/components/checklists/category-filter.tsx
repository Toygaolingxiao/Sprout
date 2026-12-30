"use client";

import { CATEGORIES } from '@/data/seed/categories';
import { useTranslation } from '@/lib/i18n/context';
import type { CategoryId } from '@/types';
import type { TranslationKey } from '@/lib/i18n';

interface CategoryFilterProps {
  value: CategoryId | 'all';
  onChange: (value: CategoryId | 'all') => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const { t } = useTranslation();

  return (
    <div className="scroll-fade-right">
      <div role="group" aria-label={t('common.categoryFilter')} className="flex gap-x-2 gap-y-1 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
        <button
          type="button"
          className={`min-h-11 min-w-11 shrink-0 border-b-2 px-0.5 text-sm ${
            value === 'all'
              ? 'border-[var(--brand-deep)] font-bold text-foreground'
              : 'border-transparent font-medium text-muted-foreground hover:text-foreground'
          }`}
          aria-pressed={value === 'all'}
          onClick={() => onChange('all')}
        >
          {t('common.all')}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`min-h-11 min-w-11 shrink-0 border-b-2 px-0.5 text-sm ${
              value === cat.id
                ? 'border-[var(--brand-deep)] font-bold text-foreground'
                : 'border-transparent font-medium text-muted-foreground hover:text-foreground'
            }`}
            aria-pressed={value === cat.id}
            onClick={() => onChange(cat.id)}
          >
            {t(`category.${cat.id}` as TranslationKey)}
          </button>
        ))}
      </div>
    </div>
  );
}
