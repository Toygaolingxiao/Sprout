import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MONTHS, MONTH_MAP, SITE_URL, templatesForMonth } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthNav } from '@/components/content/month-nav';
import { ItemListJsonLd } from '@/components/content/structured-data';
import type { TranslationKey } from '@/lib/i18n';

interface Props {
  params: Promise<{ month: string }>;
}

export function generateStaticParams() {
  return MONTHS.map((m) => ({ month: m.slug }));
}

// Unknown slugs (incl. prototype keys like "toString") must 404, not soft-render.
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { month } = await params;
  const def = MONTH_MAP[month];
  if (!def) return {};
  const items = templatesForMonth(def.slug);
  const title = `${def.labelJa}（${def.weeksJa}）にやること・買うもの・手続き（${items.length}項目）| Sprout 🌱`;
  const description = `${def.introJa} 登録不要でそのままチェックでき、進捗は端末に保存されます。`;
  return {
    title,
    description,
    keywords: [`${def.labelJa} やること`, `${def.labelJa} 買うもの`, `${def.labelJa} チェックリスト`],
    alternates: { canonical: `${SITE_URL}/months/${def.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/months/${def.slug}`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function MonthPage({ params }: Props) {
  const { month } = await params;
  const def = MONTH_MAP[month];
  if (!def) notFound();
  const items = templatesForMonth(def.slug);

  return (
    <div className="space-y-5">
      <ItemListJsonLd name={`${def.labelJa}チェックリスト`} path={`/months/${def.slug}`} items={items} />
      <ContentPageHeader
        emoji="🗓️"
        titleKey={`month.${def.slug}` as TranslationKey}
        intro={{
          ja: `${def.weeksJa}。${def.introJa}`,
          zh: `${def.weeksZh}。${def.introZh}`,
          en: `${def.weeksEn}. ${def.introEn}`,
        }}
        itemCount={items.length}
        badge={{ ja: def.weeksJa, zh: def.weeksZh, en: def.weeksEn }}
      />
      <ChecklistItems items={items} showStage />
      <ShareButtons path={`/months/${def.slug}`} title={`${def.labelJa}にやること（${items.length}項目）`} />
      <MonthNav slug={def.slug} />
    </div>
  );
}
