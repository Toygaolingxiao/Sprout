import { makeOgImage, OG_SIZE } from '@/lib/og';
import { STAGE_MAP, STAGES } from '@/data/seed/stages';
import { templatesForStage } from '@/lib/content';
import { isLocale, t, type Locale, type TranslationKey } from '@/lib/i18n';
import type { LifeStage } from '@/types';
import { TOTAL_ITEMS } from '@/lib/total-items';

export function generateStaticParams() {
  return ['ja', 'zh', 'en'].flatMap((lang) => STAGES.map((s) => ({ lang, stageId: s.id })));
}

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string; stageId: string }> }) {
  const { lang, stageId } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) return makeOgImage('チェックリスト', `妊活から育児まで${TOTAL_ITEMS}項目`);
  const count = templatesForStage(stage.id).length;
  const label = t(locale, `stage.${stage.id}` as TranslationKey);
  if (locale === 'ja') return makeOgImage(`${stage.label}チェックリスト`, `${count}項目・終わったものからチェック`, 'ja');
  if (locale === 'zh') return makeOgImage(`${label}清单`, `${count}项・办完一条勾一条`, 'zh');
  return makeOgImage(`${label} checklist`, `${count} items, tick as you go`, 'en');
}

export const dynamicParams = false;
