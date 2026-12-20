import { makeShareCardImage, type OgLang } from '@/lib/og';
import { TOPICS, TOPIC_MAP, templatesForTopic, localizeItems, type TopicSlug } from '@/lib/content';
import { isLocale, t, type Locale, type TranslationKey } from '@/lib/i18n';

/**
 * 3:4 vertical share card per topic (1080x1440 PNG) for social素材.
 * Self-contained checklist card: no URL / QR / contact info.
 * Example: /zh/topics/postpartum-deadlines/share-card
 */
export function generateStaticParams() {
  return ['ja', 'zh', 'en'].flatMap((lang) => TOPICS.map((topic) => ({ lang, topic: topic.slug })));
}

export const dynamicParams = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string; topic: string }> },
) {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return new Response('Not found', { status: 404 });
  const title = locale === 'ja' ? def.labelJa : t(locale, `topic.${def.slug}` as TranslationKey);
  const lines = localizeItems(templatesForTopic(def.slug), locale)
    .slice(0, 8)
    .map((item) => item.title);
  return makeShareCardImage(title, lines, locale as OgLang);
}
