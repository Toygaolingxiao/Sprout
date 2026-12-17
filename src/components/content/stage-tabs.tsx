'use client';

import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import type { LifeStage } from '@/types';

export function StageTabs({ active }: { active: LifeStage }) {
  const { t } = useTranslation();
  return (
    <div className="scroll-fade-right">
      <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
        {STAGES.map((stage) => (
          <Link
            key={stage.id}
            href={`/checklists/${stage.id}`}
            aria-current={stage.id === active ? 'page' : undefined}
            className={`flex flex-shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
              stage.id === active
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            <span>{stage.emoji}</span>
            <span>{t(`stage.${stage.id}` as TranslationKey)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
