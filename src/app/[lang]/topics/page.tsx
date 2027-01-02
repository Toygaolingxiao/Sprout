import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TOPICS } from '@/lib/content-defs';
import { TOPIC_ILLUSTRATIONS } from '@/lib/illustrations';
import { isLocale, localePath, t, type TranslationKey } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/content/breadcrumbs';
import { LinkListJsonLd } from '@/components/content/structured-data';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : 'ja';
  return pageMetadata({
    lang: locale,
    path: '/topics',
    title: `${t(locale, 'content.topicsIndexTitle')} | Sprout`,
    description: {
      ja: '妊活から育児まで、手続き・費用・体調についてテーマ別に探せます。',
      zh: '从备孕到育儿，按专题查找在日本要办的手续、费用和健康信息。',
      en: 'Browse paperwork, costs and health guides for pregnancy, birth and childcare in Japan.',
    }[locale],
  });
}

export default async function Topics({ params }: Props) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : 'ja';
  const topics = [...TOPICS].sort((a, b) => Number(b.slug === 'danger-signs') - Number(a.slug === 'danger-signs'));
  const title = t(locale, 'content.topicsIndexTitle');
  return (
    <div className="journal-rule">
      <LinkListJsonLd
        lang={locale}
        name={title}
        path="/topics"
        items={topics.map(({ slug }) => ({
          name: t(locale, `topic.${slug}` as TranslationKey),
          path: `/topics/${slug}`,
        }))}
      />
      <Breadcrumbs
        lang={locale}
        trail={[
          { name: t(locale, 'nav.home'), path: '/' },
          { name: title, path: '/topics' },
        ]}
      />
      <h1 className="page-title">{title}</h1>
      <ul className="mt-6 grid gap-x-10 lg:grid-cols-2">
        {topics.map(({ slug }) => {
          const photo = TOPIC_ILLUSTRATIONS[slug];
          return (
            <li key={slug} className="border-b border-dashed border-border">
              <Link href={localePath(locale, `/topics/${slug}`)}
                className="group flex h-full min-h-16 items-center gap-4 py-4">
                {photo && <Image src={photo.src} alt="" width={176} height={112} sizes="88px" className="h-14 w-20 shrink-0 object-cover sm:w-22" />}
                <span className={`font-semibold leading-relaxed group-hover:underline ${slug === 'danger-signs' ? 'text-[var(--shu)]' : ''}`}>
                  {t(locale, `topic.${slug}` as TranslationKey)}
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
