'use client';

import Link from 'next/link';
import { STAGES } from '@/data/seed/stages';
import { useTranslation } from '@/lib/i18n/context';
import type { TranslationKey } from '@/lib/i18n';
import type { LifeStage } from '@/types';
import { StageIcon } from '@/components/brand/sprout-logo';

export function StageTabs({ active }: { active: LifeStage }) {
  const { t, lp } = useTranslation();
  return (
    <div className="scroll-fade-right">
      <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
        {STAGES.map((stage) => (
          <Link
            key={stage.id}
            href={lp(`/checklists/${stage.id}`)}
            aria-current={stage.id === active ? 'page' : undefined}
            className={`flex flex-shrink-0 items-center gap-1.5 border-b-2 px-2 min-h-11 text-sm transition-colors ${
              stage.id === active
                ? 'border-primary font-bold text-foreground'
                : 'border-transparent font-medium text-muted-foreground hover:text-foreground'
            }`}
          >
            <StageIcon stage={stage.id} size={16} />
            <span>{t(`stage.${stage.id}` as TranslationKey)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
