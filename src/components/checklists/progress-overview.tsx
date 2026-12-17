'use client';

import { Progress } from '@/components/ui/progress';
import { CATEGORIES } from '@/data/seed/categories';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import type { CategoryId } from '@/types';

export interface ProgressItem {
  category_id: CategoryId;
  completed: boolean;
}

export function ProgressOverview({ items, compact = false }: { items: ProgressItem[]; compact?: boolean }) {
  const total = items.length;
  const completed = items.filter((i) => i.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="font-medium">{t('checklist.title')}</span>
          <span className="text-muted-foreground">
            {completed}/{total} ({percentage}%)
          </span>
        </div>
        <Progress value={percentage} className="h-3" />
      </div>

      {!compact && total >= 8 && (
      <div className="grid gap-2">
        {CATEGORIES.map((cat) => {
          const catItems = items.filter((i) => i.category_id === cat.id);
          if (catItems.length === 0) return null;
          const catCompleted = catItems.filter((i) => i.completed).length;
          const catPct = Math.round((catCompleted / catItems.length) * 100);
          return (
            <div key={cat.id} className="flex items-center gap-2 text-xs">
              <span className="flex w-16 items-center justify-end gap-1 truncate text-right font-medium">
                <span aria-hidden className="size-2 flex-shrink-0 rounded-full" style={{ backgroundColor: cat.color }} />
                {t(`category.${cat.id}` as TranslationKey)}
              </span>
              <Progress value={catPct} className="h-1.5 flex-1" />
              <span className="w-8 text-muted-foreground">{catPct}%</span>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}
