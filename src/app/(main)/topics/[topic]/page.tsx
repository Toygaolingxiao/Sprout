import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOPICS, TOPIC_MAP, SITE_URL, templatesForTopic, type TopicSlug } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { ItemListJsonLd } from '@/components/content/structured-data';
import type { TranslationKey } from '@/lib/i18n';

interface Props {
  params: Promise<{ topic: string }>;
}

const EMOJI: Record<TopicSlug, string> = {
  'danger-signs': '⚠️',
  'procedures-money': '📋',
  shopping: '🛒',
};

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return {};
  const items = templatesForTopic(def.slug);
  const title = `${def.labelJa}（${items.length}項目）| Sprout 🌱`;
  const description = `${def.introJa} 登録不要でそのままチェックできます。`;
  return {
    title,
    description,
    keywords: def.keywordsJa,
    alternates: { canonical: `${SITE_URL}/topics/${def.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/topics/${def.slug}`, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) notFound();
  const items = templatesForTopic(def.slug);

  return (
    <div className="space-y-5">
      <ItemListJsonLd name={def.labelJa} path={`/topics/${def.slug}`} items={items} />
      <ContentPageHeader
        emoji={EMOJI[def.slug]}
        titleKey={`topic.${def.slug}` as TranslationKey}
        intro={{ ja: def.introJa, zh: def.introZh, en: def.introEn }}
        itemCount={items.length}
      />
      <ChecklistItems items={items} showStage showSponsorLinks={def.slug === 'shopping'} />
      <ShareButtons path={`/topics/${def.slug}`} title={`${def.labelJa}（${items.length}項目）`} />
    </div>
  );
}
