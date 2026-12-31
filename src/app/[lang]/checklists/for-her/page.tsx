import type { Metadata } from 'next';
import { templatesForHer, localizeItems } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { ShareToHusband } from '@/components/content/share-to-husband';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale } from '@/lib/i18n';

/**
 * 「为她做的事」: the husband's own list. Strictly target_gender === 'male'
 * items (see templatesForHer), each independently checkable with the same
 * local progress as every other page. This is the landing page for the
 * share-to-husband entry, so his tasks are the first thing on screen.
 * Static segment: takes precedence over the sibling [stageId] route.
 */

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '彼女のためにやること（夫のチェックリスト）| Sprout',
    description:
      '妊娠・出産・子育てで夫がやることだけを集めたチェックリスト。終わったものからチェックでき、進捗は端末に保存されます。登録不要。',
  },
  zh: {
    title: '为她做的事（丈夫的清单）| Sprout',
    description:
      '只收怀孕、生孩子、养孩子时丈夫要做的事。做完一件勾一件，进度保存在本机。无需注册。',
  },
  en: {
    title: 'Things to do for her (the husband’s checklist) | Sprout',
    description:
      'Only the husband’s jobs during pregnancy, birth and childcare, in one checklist. Check each one off as you finish it; progress stays on your device. No sign-up.',
  },
};

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/checklists/for-her', ...COPY[locale] });
}

export default async function ForHerPage({ params }: Props) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const items = templatesForHer();

  return (
    <div className="contents">
      <ItemListJsonLd
        lang={locale}
        name={t(locale, 'forHer.title')}
        path="/checklists/for-her"
        items={items}
      />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'nav.checklist'), path: '/checklists' },
          { name: t(locale, 'forHer.title'), path: '/checklists/for-her' },
        ]}
      />
      <div className="task-heading">
        <ContentPageHeader
          titleKey="forHer.title"
          introKey="forHer.lead"
          itemCount={items.length}
        />
      </div>
      {/* Stage order (妊活→育児), not category groups: he reads it as a timeline. */}
      <ChecklistItems items={localizeItems(items, locale)} showStage preserveOrder collapsibleFilters />
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ShareToHusband />
        <ShareButtons path="/checklists/for-her" title={t(locale, 'forHer.title')} />
      </div>
    </div>
  );
}
