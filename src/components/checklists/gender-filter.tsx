"use client";

import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n/context';
import type { TargetGender } from '@/types';
import { Mars, Users, Venus } from 'lucide-react';

interface GenderFilterProps {
  value: TargetGender | 'all';
  onChange: (value: TargetGender | 'all') => void;
}

export function GenderFilter({ value, onChange }: GenderFilterProps) {
  const { t } = useTranslation();

  const GENDER_OPTIONS: { value: TargetGender | 'all'; label: string; Icon: typeof Users }[] = [
    { value: 'all', label: t('gender.all'), Icon: Users },
    { value: 'female', label: t('gender.female'), Icon: Venus },
    { value: 'male', label: t('gender.male'), Icon: Mars },
  ];

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
      {GENDER_OPTIONS.map((opt) => (
        <Button
          key={opt.value}
          variant={value === opt.value ? 'default' : 'outline'}
          size="sm"
          className="text-xs min-h-11 px-3.5"
          onClick={() => onChange(opt.value)}
        >
          <opt.Icon size={14} aria-hidden="true" /> {opt.label}
        </Button>
      ))}
    </div>
  );
}
