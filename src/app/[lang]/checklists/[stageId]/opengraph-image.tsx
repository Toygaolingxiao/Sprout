import { makeOgImage, OG_SIZE } from '@/lib/og';
import { STAGE_MAP, STAGES } from '@/data/seed/stages';

export function generateStaticParams() {
  return ['ja', 'zh', 'en'].flatMap((lang) => STAGES.map((s) => ({ lang, stageId: s.id })));
}
import { templatesForStage } from '@/lib/content';
import type { LifeStage } from '@/types';

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string; stageId: string }> }) {
  const { lang, stageId } = await params;
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) return makeOgImage('チェックリスト', '妊活から育児まで150項目');
  const count = templatesForStage(stage.id).length;
  if (lang !== 'ja') return makeOgImage(`${stage.emoji} Sprout checklist`, `${count} items - no sign-up`);
  return makeOgImage(`${stage.emoji} ${stage.label}チェックリスト`, `${count}項目・登録不要でそのままチェック`);
}

export const dynamicParams = false;
