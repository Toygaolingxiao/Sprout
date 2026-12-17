import { SITE_URL, itemAnchorId } from '@/lib/content';
import type { TemplateItem } from '@/data/seed/templates';

/** ItemList structured data for checklist pages (SEO). */
export function ItemListJsonLd({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: TemplateItem[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: `${SITE_URL}${path}`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      url: `${SITE_URL}/checklists/${item.stage_id}#${itemAnchorId(item.id)}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
