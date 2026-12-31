import type { MetadataRoute } from 'next';
import { STAGES } from '@/data/seed/stages';
import { MONTHS, TOPICS, SITE_URL } from '@/lib/content';
import { ARTICLES } from '@/lib/articles';
import { LOCALES, localePath } from '@/lib/i18n';

/**
 * All public content pages in all three locales, each entry carrying
 * hreflang alternates. No lastModified: content edits don't bump a reliable
 * date yet, and a build-time timestamp on every URL is a false freshness
 * signal.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, freq: 'weekly' },
    { path: '/checklists', priority: 0.9, freq: 'weekly' },
    ...STAGES.map((stage) => ({ path: `/checklists/${stage.id}`, priority: 0.9, freq: 'weekly' as const })),
    { path: '/checklists/for-her', priority: 0.9, freq: 'weekly' },
    { path: '/months', priority: 0.9, freq: 'weekly' },
    ...MONTHS.map((month) => ({ path: `/months/${month.slug}`, priority: 0.85, freq: 'weekly' as const })),
    { path: '/topics', priority: 0.9, freq: 'weekly' },
    ...TOPICS.map((topic) => ({ path: `/topics/${topic.slug}`, priority: 0.85, freq: 'weekly' as const })),
    { path: '/articles', priority: 0.8, freq: 'weekly' },
    ...ARTICLES.map((article) => ({ path: `/articles/${article.slug}`, priority: 0.85, freq: 'weekly' as const })),
    { path: '/manual', priority: 0.5, freq: 'monthly' },
    { path: '/terms', priority: 0.3, freq: 'yearly' },
    { path: '/privacy', priority: 0.3, freq: 'yearly' },
    { path: '/tokusho', priority: 0.3, freq: 'yearly' },
  ];

  return paths.flatMap(({ path, priority, freq }) => {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) {
      languages[l === 'zh' ? 'zh-CN' : l] = `${SITE_URL}${localePath(l, path)}`;
    }
    languages['x-default'] = `${SITE_URL}${localePath('ja', path)}`;
    return LOCALES.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      changeFrequency: freq,
      priority,
      alternates: { languages },
    }));
  });
}
