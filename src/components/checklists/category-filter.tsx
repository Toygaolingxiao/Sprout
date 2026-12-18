"use client";

import { CATEGORIES } from '@/data/seed/categories';
import { Badge } from '@/components/ui/badge';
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
    <div role="group" aria-label={t('common.categoryFilter')} className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
      <Badge
        variant={value === 'all' ? 'default' : 'outline'}
        className="min-h-11 cursor-pointer px-3 text-xs"
        role="button"
        tabIndex={0}
        aria-pressed={value === 'all'}
        onClick={() => onChange('all')}
        onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange('all'); } }}
      >
        {t('common.all')}
      </Badge>
      {CATEGORIES.map((cat) => (
        <Badge
          key={cat.id}
          variant={value === cat.id ? 'default' : 'outline'}
          className="min-h-11 cursor-pointer px-3 text-xs"
          role="button"
          tabIndex={0}
          aria-pressed={value === cat.id}
          onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChange(cat.id); } }}
          style={
            value === cat.id
              ? { backgroundColor: cat.color, borderColor: cat.color, color: '#fff' }
              : undefined
          }
          onClick={() => onChange(cat.id)}
        >
          <span aria-hidden className="mr-1.5 size-2 rounded-full" style={{ backgroundColor: value === cat.id ? '#fff' : cat.color }} />
          {t(`category.${cat.id}` as TranslationKey)}
        </Badge>
      ))}
    </div>
    </div>
  );
}
