"use client";

import { useTranslation } from '@/lib/i18n/context';
import type { TargetGender } from '@/types';

interface GenderFilterProps {
  value: TargetGender | 'all';
  onChange: (value: TargetGender | 'all') => void;
}

export function GenderFilter({ value, onChange }: GenderFilterProps) {
  const { t } = useTranslation();

  const GENDER_OPTIONS: { value: TargetGender | 'all'; label: string }[] = [
    { value: 'all', label: t('gender.all') },
    { value: 'female', label: t('gender.female') },
    { value: 'male', label: t('gender.male') },
  ];

  return (
    <div className="flex gap-x-2 overflow-x-auto pb-1 scrollbar-hide">
      {GENDER_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`min-h-11 min-w-11 shrink-0 border-b-2 px-0.5 text-sm ${
            value === opt.value
              ? 'border-[var(--brand-deep)] font-bold text-foreground'
              : 'border-transparent font-medium text-muted-foreground hover:text-foreground'
          }`}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
