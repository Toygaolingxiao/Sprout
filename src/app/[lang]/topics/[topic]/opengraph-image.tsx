import { makeOgImage, OG_SIZE, type OgLang } from '@/lib/og';
import { TOPICS, TOPIC_MAP, templatesForTopic, type TopicSlug } from '@/lib/content';
import { isLocale, t, type Locale, type TranslationKey } from '@/lib/i18n';
import { TOTAL_ITEMS } from '@/lib/total-items';

export function generateStaticParams() {
  return ['ja', 'zh', 'en'].flatMap((lang) => TOPICS.map((t) => ({ lang, topic: t.slug })));
}

export const alt = 'Sprout テーマ別ガイド';
export const size = OG_SIZE;
export const contentType = 'image/png';

const SUBTITLE: Record<Locale, (n: number) => string> = {
  ja: (n) => `${n}項目チェックリスト`,
  zh: (n) => `${n}项清单・办完一条勾一条`,
  en: (n) => `${n} items, tick as you go`,
};

export default async function Image({ params }: { params: Promise<{ lang: string; topic: string }> }) {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return makeOgImage('テーマ別ガイド', `妊活から育児まで${TOTAL_ITEMS}項目`);
  const count = templatesForTopic(def.slug).length;
  const title = locale === 'ja' ? def.labelJa : t(locale, `topic.${def.slug}` as TranslationKey);
  return makeOgImage(title, SUBTITLE[locale](count), locale as OgLang);
}

export const dynamicParams = false;
