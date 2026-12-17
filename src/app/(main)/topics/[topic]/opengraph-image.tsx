import { makeOgImage, OG_SIZE } from '@/lib/og';
import { TOPICS, TOPIC_MAP, templatesForTopic, type TopicSlug } from '@/lib/content';

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export const alt = 'Sprout テーマ別ガイド';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return makeOgImage('テーマ別ガイド', '妊活から育児まで132項目');
  const count = templatesForTopic(def.slug).length;
  return makeOgImage(def.labelJa, `${count}項目チェックリスト・登録不要`);
}

export const dynamicParams = false;
