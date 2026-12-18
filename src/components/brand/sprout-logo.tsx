import { Baby, Heart, Milk } from 'lucide-react';
import type { LifeStage } from '@/types';

/** Sprout 自有ロゴ：手書きSVGの芽（左葉 #57a639 / 右葉・茎 #2f7d32、ブランド緑 oklch(0.50 0.16 145) 近似）。 */
export function SproutLogo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path d="M50 54 C50 40 41 29 25 27 C25 43 34 54 50 54 Z" fill="#57a639" />
      <path d="M50 48 C50 32 59 20 76 18 C76 35 66 48 50 48 Z" fill="#2f7d32" />
      <path d="M50 86 L50 52" stroke="#2f7d32" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function StageIcon({ stage, size = 24, className }: { stage: LifeStage; size?: number; className?: string }) {
  if (stage === 'prenatal_care') return <SproutLogo size={size} className={className} />;
  const Icon = stage === 'pregnancy' ? Heart : stage === 'postpartum' ? Baby : Milk;
  return <Icon size={size} strokeWidth={2} className={className} aria-hidden="true" />;
}
