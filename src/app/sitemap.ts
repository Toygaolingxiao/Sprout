import type { MetadataRoute } from 'next';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS, SITE_URL } from '@/lib/content';

/**
 * All public content pages. Language variants are client-side in phase 1
 * (no /ja /zh /en routes yet), so each URL appears once; hreflang entries
 * arrive with the trilingual routing in phase 2.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // No lastModified: content edits don't bump a reliable date yet, and a
  // build-time timestamp on every URL is a false freshness signal.
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly',
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });

  return [
    entry('', 1),
    entry('/checklists', 0.9),
    ...STAGES.map((stage) => entry(`/checklists/${stage.id}`, 0.9)),
    entry('/months', 0.9),
    ...MONTHS.map((month) => entry(`/months/${month.slug}`, 0.85)),
    ...TOPICS.map((topic) => entry(`/topics/${topic.slug}`, 0.85)),
    entry('/manual', 0.5, 'monthly'),
    entry('/terms', 0.3, 'yearly'),
    entry('/privacy', 0.3, 'yearly'),
    entry('/tokusho', 0.3, 'yearly'),
  ];
}
