import type { Metadata } from 'next';
import { HomeContent } from '@/components/content/home-content';
import { contentIndexProps, deadlineItemProps } from '@/lib/content';
import { ARTICLES } from '@/lib/articles';
import { sortedArticleSummaries } from '@/components/content/article-list';
import { pageMetadata } from '@/lib/seo';
import { HomeJsonLd } from '@/components/content/structured-data';
import { isLocale, type Locale } from '@/lib/i18n';
import { TOTAL_ITEMS } from '@/lib/total-items';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: '日本の妊娠・出産・育児チェックリスト｜期限と手続き | Sprout',
    description:
      `日本で妊活から育児まで${TOTAL_ITEMS}項目。出生届14日・児童手当15日など期限と手続きを、ステージ別・妊娠月数別に公開。登録不要でチェックでき、進捗は端末に保存。出産予定日を設定すると「今週、あなたがやること」が表示されます。`,
  },
  zh: {
    title: '日本怀孕生产育儿清单｜期限与手续 | Sprout',
    description:
      `在日本从备孕到育儿共${TOTAL_ITEMS}项。出生申报14天、儿童津贴15天等期限和手续，按阶段与怀孕月份公开。无需注册即可勾选，进度保存在本机；设置预产期后首页会显示“这周你要做的”。`,
  },
  en: {
    title: 'Japan pregnancy and childcare checklist | deadlines and paperwork | Sprout',
    description:
      `${TOTAL_ITEMS} checklist items for pregnancy, birth and childcare in Japan, by stage and pregnancy month. Includes birth-registration and allowance deadlines. No sign-up: progress stays on your device. Set a due date to see “Your jobs this week”.`,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({ lang: locale, path: '/', ...COPY[locale] });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const articles = sortedArticleSummaries(ARTICLES, locale).slice(0, 6);
  return (
    <>
      <HomeJsonLd lang={locale} name={COPY[locale].title} description={COPY[locale].description} />
    <HomeContent
      {...contentIndexProps(locale)}
      articles={articles}
      deadlineItems={deadlineItemProps(locale)}
    />
    </>
  );
}
