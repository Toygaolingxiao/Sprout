import type { Metadata } from 'next';
import { HomeContent } from '@/components/content/home-content';
import { contentIndexProps, deadlineItemProps } from '@/lib/content';
import { ARTICLES } from '@/lib/articles';
import { sortedArticleSummaries } from '@/components/content/article-list';
import { pageMetadata } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';
import { TOTAL_ITEMS } from '@/lib/total-items';

const COPY: Record<Locale, { title: string; description: string }> = {
  ja: {
    title: 'Sprout - 彼女のために、あなたがやること',
    description:
      `妊活から育児まで${TOTAL_ITEMS}項目のチェックリストをステージ別・妊娠月数別に公開。登録不要でそのままチェックでき、進捗は端末に保存。出産予定日を設定すると「今週、あなたがやること」がホームに表示されます。妊娠初期の症状・つわり対策・母子健康手帳のもらい方・保育園申込の時期・危険サインなどのガイド付き。`,
  },
  zh: {
    title: 'Sprout - 能为她做什么，这里都列好了',
    description:
      `从备孕到育儿的${TOTAL_ITEMS}项清单，按阶段与怀孕月份公开。无需注册即可勾选，进度保存在本机；设置预产期后首页会显示“这周你来做”。附孕初期症状、孕吐对策、母子健康手册领取、保育园申请时机、危险信号等指南。`,
  },
  en: {
    title: 'Sprout - What you can do for her, all in one list',
    description:
      `${TOTAL_ITEMS} checklist items from trying to conceive through childcare, by stage and pregnancy month. No sign-up: check items off and keep progress on your device. Set a due date to see “Your jobs this week” on the home page. Guides include early pregnancy symptoms, morning sickness, the Maternal and Child Health Handbook, nursery application timing, and warning signs.`,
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
    <HomeContent
      {...contentIndexProps(locale)}
      articles={articles}
      deadlineItems={deadlineItemProps(locale)}
    />
  );
}
