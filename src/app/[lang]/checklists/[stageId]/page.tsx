import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { STAGE_MAP, STAGES } from '@/data/seed/stages';
import { templatesForStage, localizeItems } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { StageTabs } from '@/components/content/stage-tabs';
import { MonthGuideCta } from '@/components/content/month-guide-cta';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale, type TranslationKey } from '@/lib/i18n';
import type { LifeStage } from '@/types';
import { StageIcon } from '@/components/brand/sprout-logo';
import { STAGE_ILLUSTRATIONS } from '@/lib/illustrations';
import { PageIllustration } from '@/components/content/page-illustration';

interface Props {
  params: Promise<{ lang: string; stageId: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => STAGES.map((s) => ({ lang, stageId: s.id })));
}

export const dynamicParams = false;

const SUFFIX: Record<Locale, { checklist: string; items: string; note: string }> = {
  ja: { checklist: 'チェックリスト', items: '項目', note: '登録不要でそのままチェックでき、進捗は端末に保存されます。' },
  zh: { checklist: '清单', items: '项', note: '无需注册即可勾选，进度保存在本机。' },
  en: { checklist: 'checklist', items: 'items', note: 'No sign-up: check items off and keep progress on your device.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, stageId } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) return {};
  const items = templatesForStage(stage.id);
  const label = t(locale, `stage.${stage.id}` as TranslationKey);
  const s = SUFFIX[locale];
  return pageMetadata({
    lang: locale,
    path: `/checklists/${stage.id}`,
    title: locale === 'en'
      ? `${label} ${s.checklist} (${items.length} ${s.items}) | Sprout`
      : `${label}${s.checklist}（${items.length}${s.items}）| Sprout`,
    description: `${t(locale, `stage.${stage.id}.period` as TranslationKey)} ${s.note}`,
  });
}

export default async function StageChecklistPage({ params }: Props) {
  const { lang, stageId } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const stage = STAGE_MAP[stageId as LifeStage];
  if (!stage) notFound();
  const items = templatesForStage(stage.id);
  const label = t(locale, `stage.${stage.id}` as TranslationKey);
  const s = SUFFIX[locale];

  return (
    <div className="contents">
      <ItemListJsonLd
        lang={locale}
        name={`${label}${s.checklist}`}
        path={`/checklists/${stage.id}`}
        items={items}
      />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'nav.checklist'), path: '/checklists' },
          { name: label, path: `/checklists/${stage.id}` },
        ]}
      />
      <StageTabs active={stage.id} />
      <ContentPageHeader
        icon={<StageIcon stage={stage.id} size={28} />}
        titleKey={`stage.${stage.id}` as TranslationKey}
        introKey={`stage.${stage.id}.period` as TranslationKey}
        itemCount={items.length}
      />
      {STAGE_ILLUSTRATIONS[stage.id] && (
        <PageIllustration illustration={STAGE_ILLUSTRATIONS[stage.id]} locale={locale} className="mt-6" />
      )}
      <ChecklistItems items={localizeItems(items, locale)} collapsibleFilters />
      <MonthGuideCta />
      <div className="mt-5">
        <ShareButtons
          path={`/checklists/${stage.id}`}
          title={locale === 'en' ? `${label} ${s.checklist} (${items.length} ${s.items})` : `${label}${s.checklist}（${items.length}${s.items}）`}
        />
      </div>
    </div>
  );
}
