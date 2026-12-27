import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { TOPICS, TOPIC_MAP, RELATED_TOPICS, templatesForTopic, localizeItems, type TopicSlug } from '@/lib/content';
import { ChecklistItems } from '@/components/content/checklist-items';
import { ContentPageHeader } from '@/components/content/content-page-header';
import { ShareButtons } from '@/components/content/share-buttons';
import { MonthGuideCta } from '@/components/content/month-guide-cta';
import { ItemListJsonLd } from '@/components/content/structured-data';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { RelatedTopics } from '@/components/content/related-topics';
import { RelatedArticles } from '@/components/content/related-articles';
import { sortedArticleSummaries } from '@/components/content/article-list';
import { articlesForTopic } from '@/lib/articles';
import { TopicFaq } from '@/components/content/topic-faq';
import { faqsForTopic } from '@/lib/topic-faqs';
import { DeadlineCard } from '@/components/content/deadline-card';
import { deadlineItemProps } from '@/lib/content';
import { TOPIC_AUDIENCE } from '@/lib/topic-audience';
import { TOPIC_ILLUSTRATIONS } from '@/lib/illustrations';
import { PageIllustration } from '@/components/content/page-illustration';
import { pageMetadata } from '@/lib/seo';
import { isLocale, LOCALES, t, type Locale, type TranslationKey } from '@/lib/i18n';

interface Props {
  params: Promise<{ lang: string; topic: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TOPICS.map((topic) => ({ lang, topic: topic.slug })));
}

export const dynamicParams = false;

const NOTE: Record<Locale, string> = {
  ja: '登録不要でそのままチェックできます。',
  zh: '无需注册即可勾选。',
  en: 'No sign-up needed to check items off.',
};
const ITEMS: Record<Locale, string> = { ja: '項目', zh: '项', en: 'items' };
const UNIFIED_NOTE: Record<Locale, string> = {
  ja: '金額・期限・手続きは自治体・施設により異なります。申請・受診の前に最新の公式情報をご確認ください。',
  zh: '金额、期限与手续因自治体和机构而异。申请或就诊前请确认最新官方信息。',
  en: 'Amounts, deadlines and procedures vary by municipality and facility. Check the latest official information before applying or seeking care.',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) return {};
  const items = templatesForTopic(def.slug);
  const label = t(locale, `topic.${def.slug}` as TranslationKey);
  const intro = locale === 'zh' ? def.introZh : locale === 'en' ? def.introEn : def.introJa;
  // Labels that already carry a parenthetical get a separator instead of a
  // second bracket pair: 「…（14日・15日…）・8項目」 not 「…）（8項目）」.
  const hasParen = label.includes('（') || label.includes('(');
  const count =
    locale === 'en'
      ? hasParen
        ? ` - ${items.length} ${ITEMS[locale]}`
        : ` (${items.length} ${ITEMS[locale]})`
      : hasParen
        ? `・${items.length}${ITEMS[locale]}`
        : `（${items.length}${ITEMS[locale]}）`;
  return pageMetadata({
    lang: locale,
    path: `/topics/${def.slug}`,
    title: `${label}${count} | Sprout`,
    description: `${intro} ${NOTE[locale]}`,
    // No meta keywords on topic pages in any locale (2026-12-27): they were
    // Japanese-only, carry no search weight, and inventing zh/en sets for
    // consistency's sake would be filler. def.keywordsJa is now unused.
  });
}

export default async function TopicPage({ params }: Props) {
  const { lang, topic } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'ja';
  const def = TOPIC_MAP[topic as TopicSlug];
  if (!def) notFound();
  const items = templatesForTopic(def.slug);
  const label = t(locale, `topic.${def.slug}` as TranslationKey);

  return (
    <div className="contents">
      <ItemListJsonLd lang={locale} name={label} path={`/topics/${def.slug}`} items={items} />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: t(locale, 'content.topicsTitle'), path: '/checklists' },
          { name: label, path: `/topics/${def.slug}` },
        ]}
      />
      <ContentPageHeader
        titleKey={`topic.${def.slug}` as TranslationKey}
        intro={{ ja: def.introJa, zh: def.introZh, en: def.introEn }}
        itemCount={items.length}
      />
      {def.slug === 'danger-signs' ? (
        /* Action first: the 119 / call-your-hospital zone and the sign
           list itself must be in the first mobile screen. The journal
           illustration and the audience sticky note move below the list
           (emotion kept, just not in front of the action). */
        <DangerActionZone locale={locale} />
      ) : (
        <>
          {TOPIC_ILLUSTRATIONS[def.slug] && (
            <PageIllustration illustration={TOPIC_ILLUSTRATIONS[def.slug]} locale={locale} className="mt-6 mb-6" />
          )}
          <TopicAudience slug={def.slug} locale={locale} />
        </>
      )}
      {def.slug === 'postpartum-deadlines' && (
        <>
          <YearEndClosureNotice locale={locale} />
          <div className="mb-6">
            <DeadlineCard items={deadlineItemProps(locale)} />
          </div>
        </>
      )}
      {def.slug === 'omutsu-teikibin-tokyo' && (
        <TokyoProgramCompare locale={locale} />
      )}
      <div id={def.slug === 'danger-signs' ? 'danger-items' : undefined} className="contents scroll-mt-20">
      <ChecklistItems
        items={localizeItems(items, locale)}
        showStage
        preserveOrder
        hideFilters={def.slug === 'danger-signs'}
        hideProgress={def.slug === 'danger-signs'}
        collapsibleFilters={def.slug !== 'danger-signs'}
        showSponsorLinks={def.slug === 'shopping' || def.slug === 'hospital-bag'}
      />
      </div>
      {def.slug === 'danger-signs' && (
        <>
          <TopicAudience slug={def.slug} locale={locale} />
          {TOPIC_ILLUSTRATIONS[def.slug] && (
            <PageIllustration illustration={TOPIC_ILLUSTRATIONS[def.slug]} locale={locale} className="mt-6 mb-6" />
          )}
        </>
      )}
      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{UNIFIED_NOTE[locale]}</p>
      <MonthGuideCta />
      <TopicFaq lang={locale} entries={faqsForTopic(def.slug, locale)} />
      <RelatedTopics lang={locale} slugs={RELATED_TOPICS[def.slug]} />
      <RelatedArticles lang={locale} articles={sortedArticleSummaries(articlesForTopic(def.slug), locale)} />
      <div className="mt-5">
        <ShareButtons path={`/topics/${def.slug}`} title={locale === 'en' ? `${label} (${items.length} ${ITEMS[locale]})` : `${label}（${items.length}${ITEMS[locale]}）`} />
      </div>
    </div>
  );
}


/** Danger-signs action zone: call the hospital first, 119 if severe.
 *  Wording mirrors the topic intro / first checklist item; no new
 *  medical guidance is introduced here. */
function DangerActionZone({ locale }: { locale: Locale }) {
  const copy = {
    ja: {
      title: 'まず産院へ電話。重症・つながらないときは119',
      body: '出血・破水・胎動の減少など、下のサインがあれば様子を見ずに連絡してください。',
      call: '119に電話する',
      list: 'サイン一覧を見る',
    },
    zh: {
      title: '先给产院打电话；严重或联系不上时打119',
      body: '出现下面这些信号（出血、破水、胎动减少等），不要观望，马上联系医院。',
      call: '拨打119',
      list: '看信号清单',
    },
    en: {
      title: 'Call your maternity hospital first; call 119 if severe or unreachable',
      body: 'If you have any sign below — bleeding, waters breaking, reduced fetal movement — do not wait and see.',
      call: 'Call 119',
      list: 'See the sign list',
    },
  }[locale];
  return (
    <section aria-label={copy.title} className="mt-5 border-l-4 border-[var(--shu)] bg-[var(--paper-deep)] px-4 py-4">
      <h2 className="text-lg font-black leading-snug text-[var(--shu)]">{copy.title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed">{copy.body}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a
          href="tel:119"
          className="inline-flex min-h-11 items-center bg-[var(--shu-solid)] px-5 font-bold text-[var(--paper-solid)]"
        >
          {copy.call}
        </a>
        <a href="#danger-items" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
          {copy.list}
        </a>
      </div>
    </section>
  );
}

/** 「こんな人に」self-check, shown under the journal illustration. */
function TopicAudience({ slug, locale }: { slug: TopicSlug; locale: Locale }) {
  return (
    <section aria-label={t(locale, 'content.topicAudienceTitle')} className="sticky-note mb-6 mt-3 px-4 py-3 sm:px-5">
      <h2 className="text-sm font-black">{t(locale, 'content.topicAudienceTitle')}</h2>
      <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-relaxed">
        {TOPIC_AUDIENCE[slug][locale].map((line) => (
          <li key={line} className="flex gap-2">
            <span aria-hidden="true" className="font-black text-[var(--brand-deep)]">✓</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TokyoProgramCompare({ locale }: { locale: Locale }) {
  const copy = {
    ja: {
      title: '制度の対照',
      rows: [
        ['赤ちゃんファースト', '東京都の事業。出生日時点で都内住所の子どもを養育する家庭が対象。ギフトカードで育児用品等を選ぶ。'],
        ['おむつ定期便', '江戸川区・品川区など一部の区の見守り事業。実施の有無は区ごとに異なる。'],
        ['板橋区', '家庭向けおむつ定期便は区公式で確認できず。都の赤ちゃんファーストは対象になり得る。'],
      ],
      checks: [
        '018サポートと赤ちゃんファーストを同時申請する（重複申請は審査が遅れる）',
        '2026年度生まれの申請・カード登録・商品申込の期限を公式案内で確認する',
        '区独自の支援は居住区の公式ページと窓口で確認する',
      ],
    },
    zh: {
      title: '制度对照',
      rows: [
        ['赤ちゃんファースト', '东京都事业。孩子出生时住所在都内的家庭为对象，用礼品卡选育儿用品等。'],
        ['尿布定期便', '江户川区、品川区等部分区的探访事业，是否实施因区而异。'],
        ['板桥区', '区官方未确认家庭版尿布定期便；都的赤ちゃんファースト仍可能适用。'],
      ],
      checks: [
        '与018サポート同时申请赤ちゃんファースト（重复申请会拖慢审查）',
        '2026年度出生的申请、卡登录、商品订购期限以官方说明为准',
        '区独自支援请看居住区官方页面与窗口',
      ],
    },
    en: {
      title: 'Program comparison',
      rows: [
        ['Akachan First', 'Tokyo program for families whose child had a Tokyo address at birth; choose childcare goods with a gift card.'],
        ['Diaper home visits', 'Watch-over programs run by some wards such as Edogawa and Shinagawa; availability differs by ward.'],
        ['Itabashi', 'No home diaper program was confirmed on ward pages; Tokyo Akachan First may still apply.'],
      ],
      checks: [
        'Apply for Akachan First together with 018 Support (duplicate applications delay screening)',
        'Check official deadlines for FY2026 births: application, card registration, and orders',
        'Confirm ward-specific support on the ward’s official pages and desk',
      ],
    },
  }[locale];

  return (
    <section className="mb-6 space-y-4">
      <h2 className="text-lg font-bold">{copy.title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-y border-border text-left text-sm">
          <tbody>
            {copy.rows.map(([name, detail]) => (
              <tr key={name} className="border-b border-border/70">
                <th className="w-36 py-2 pr-3 align-top font-semibold">{name}</th>
                <td className="py-2 text-muted-foreground">{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="list-decimal space-y-1 pl-5 text-sm">
        {copy.checks.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </section>
  );
}

/** Year-end closure rules, surfaced on the deadlines topic itself (they
 *  previously lived only inside the related article). Evergreen wording:
 *  no year-specific dates, so it stays correct every December. */
function YearEndClosureNotice({ locale }: { locale: Locale }) {
  const copy = {
    ja: {
      title: '年末年始に期限が当たったら',
      body: '多くの市区町村は12月29日〜1月3日が閉庁で、年内最終開庁日は12月28日のことが多いです。出生届は14日目が閉庁日なら翌開庁日まで延びます。児童手当の15日目が延びるかどうかは明確でないので、閉庁前に済ませるか、郵送・電子申請ができるか先に確認してください。',
      link: '期限が閉庁日に当たる場合の詳しい説明',
    },
    zh: {
      title: '期限赶上年末闭厅时',
      body: '多数市/区12月29日到1月3日闭厅，年内最后开厅多为12月28日。出生申报第14天赶上闭厅，顺延到下一个开厅日。儿童津贴第15天是否顺延不明确，赶在闭厅前办，或先确认能不能邮寄、网上申请。',
      link: '看期限赶上闭厅的详细说明',
    },
    en: {
      title: 'If a deadline falls in the year-end closure',
      body: 'Most municipalities close from 29 December to 3 January, with the last open day of the year often 28 December. Birth registration moves to the next open day if day 14 is a closure day. Whether the Child Allowance day-15 deadline moves is unclear, so apply before the closure or check mail and online options first.',
      link: 'Read the detailed explanation',
    },
  }[locale];
  return (
    <section className="mb-6 border-y border-border py-4">
      <h2 className="text-base font-bold">{copy.title}</h2>
      <p className="mt-1.5 text-sm leading-relaxed">{copy.body}</p>
      <p className="mt-2 text-sm">
        <Link href={`/${locale}/articles/postpartum-three-deadlines`} className="font-semibold underline underline-offset-4">
          {copy.link}
        </Link>
      </p>
    </section>
  );
}
