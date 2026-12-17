import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { STAGE_MAP, STAGES } from '@/data/seed/stages';
import { templatesForStage, SITE_URL } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { StageTabs } from '@/components/content/stage-tabs';
import { ItemListJsonLd } from '@/components/content/structured-data';
import type { LifeStage } from '@/types';
import type { TranslationKey } from '@/lib/i18n';

interface Props {
  params: Promise<{ stageId: string }>;
}

export function generateStaticParams() {
  return STAGES.map((s) => ({ stageId: s.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { stageId } = await params;
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) return {};
  const items = templatesForStage(stage.id);
  const title = `${stage.label}チェックリスト（${items.length}項目）| Sprout 🌱`;
  const description = `${stage.period} 登録不要でそのままチェックでき、進捗は端末に保存されます。`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/checklists/${stage.id}` },
    openGraph: { title, description, url: `${SITE_URL}/checklists/${stage.id}`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function StageChecklistPage({ params }: Props) {
  const { stageId } = await params;
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) notFound();
  const items = templatesForStage(stage.id);

  return (
    <div className="space-y-5">
      <ItemListJsonLd
        name={`${stage.label}チェックリスト`}
        path={`/checklists/${stage.id}`}
        items={items}
      />
      <StageTabs active={stage.id} />
      <ContentPageHeader
        emoji={stage.emoji}
        titleKey={`stage.${stage.id}` as TranslationKey}
        introKey={`stage.${stage.id}.period` as TranslationKey}
        itemCount={items.length}
      />
      <ChecklistItems items={items} />
      <ShareButtons path={`/checklists/${stage.id}`} title={`${stage.label}チェックリスト（${items.length}項目）`} />
    </div>
  );
}
