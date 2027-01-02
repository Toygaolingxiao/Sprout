import { ARTICLES } from '@/lib/articles';
import { MONTHS, SITE_URL, TOPICS } from '@/lib/content';
import { LOCALES, localePath, t, type TranslationKey } from '@/lib/i18n';
import { TOTAL_ITEMS } from '@/lib/total-items';

/**
 * Public llms.txt for AI search / answer engines. Lists only real public
 * pages. Training crawlers stay blocked in robots.txt; this file is a
 * citation map, not a training dump.
 */
export function GET() {
  const lines: string[] = [
    '# Sprout',
    '',
    `> Trilingual (Japanese, Simplified Chinese, English) checklist for pregnancy, birth and childcare paperwork in Japan. ${TOTAL_ITEMS} items, no account. Progress stays on the visitor's device. Amounts and deadlines can vary by municipality, insurer and facility; medical pages are general information, not a diagnosis.`,
    '',
    'Primary sources named on the site include the Ministry of Health, Labour and Welfare, the Children and Families Agency, and municipal publications. Confirm current rules with the office that handles the procedure.',
    '',
    `- Canonical site: ${SITE_URL}`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- Languages: /ja (Japanese), /zh (Simplified Chinese), /en (English)`,
    '',
    '## Home',
    '',
  ];

  for (const lang of LOCALES) {
    lines.push(`- [${lang} home](${SITE_URL}${localePath(lang, '/')})`);
  }

  lines.push('', '## Indexes', '');
  for (const lang of LOCALES) {
    lines.push(`- [${lang} checklists](${SITE_URL}${localePath(lang, '/checklists')})`);
    lines.push(`- [${lang} months](${SITE_URL}${localePath(lang, '/months')})`);
    lines.push(`- [${lang} topics](${SITE_URL}${localePath(lang, '/topics')})`);
    lines.push(`- [${lang} articles](${SITE_URL}${localePath(lang, '/articles')})`);
  }

  lines.push('', '## Topics', '');
  for (const topic of TOPICS) {
    const label = t('ja', `topic.${topic.slug}` as TranslationKey);
    lines.push(`- [${label}](${SITE_URL}${localePath('ja', `/topics/${topic.slug}`)})`);
    lines.push(`  - zh: ${SITE_URL}${localePath('zh', `/topics/${topic.slug}`)}`);
    lines.push(`  - en: ${SITE_URL}${localePath('en', `/topics/${topic.slug}`)}`);
  }

  lines.push('', '## Month guides', '');
  for (const month of MONTHS) {
    const label = t('ja', `month.${month.slug}` as TranslationKey);
    lines.push(`- [${label}](${SITE_URL}${localePath('ja', `/months/${month.slug}`)})`);
  }

  lines.push('', '## Articles', '');
  for (const article of ARTICLES) {
    lines.push(
      `- [${article.locales.ja.title}](${SITE_URL}${localePath('ja', `/articles/${article.slug}`)})`,
    );
    lines.push(`  - zh: ${SITE_URL}${localePath('zh', `/articles/${article.slug}`)}`);
    lines.push(`  - en: ${SITE_URL}${localePath('en', `/articles/${article.slug}`)}`);
  }

  lines.push(
    '',
    '## Optional',
    '',
    `- [Manual](${SITE_URL}/ja/manual)`,
    `- [Privacy](${SITE_URL}/ja/privacy)`,
    '',
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
