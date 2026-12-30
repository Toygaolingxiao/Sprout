import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { NOT_FOUND_ILLUSTRATION } from '@/lib/illustrations';
import { THEME_INIT_SCRIPT } from '@/components/theme/theme-script';
import { t } from '@/lib/i18n';
import './globals.css';

export const metadata: Metadata = {
  title: 'ページが見つかりません | Sprout',
  description: 'お探しのページは存在しないか、移動した可能性があります。',
  robots: { index: false },
};

const COPY = [
  { key: 'ja', lang: 'ja', href: '/ja', title: 'ページが見つかりません', body: 'お探しのページは存在しないか、移動した可能性があります。', cta: 'ホームに戻る' },
  { key: 'zh', lang: 'zh-CN', href: '/zh', title: '页面不存在', body: '你要找的页面不存在或已被移动。', cta: '返回首页' },
  { key: 'en', lang: 'en', href: '/en', title: 'Page not found', body: 'The page you are looking for does not exist or may have moved.', cta: 'Back to home' },
] as const;

/**
 * global-not-found receives no props and skips normal rendering, so the
 * URL language cannot be read on the server. This inline head script
 * runs before first paint: it stamps the URL's language segment on
 * <html> (globals.css then shows only that block, so there is a single
 * <h1> and the document lang matches the visible text). The static
 * metadata <title> stays Japanese (React restores it after hydration).
 * Without JS, all three lang-tagged blocks render.
 */
const NF_LANG_SCRIPT = `(function(){try{var seg=window.location.pathname.split('/')[1];if(seg==='ja'||seg==='zh'||seg==='en'){var d=document.documentElement;d.setAttribute('data-nf-lang',seg);d.lang=seg==='zh'?'zh-CN':seg;}}catch(e){}})();`;

/**
 * Global 404 for unmatched URLs. The [lang] segment is the root layout, so
 * there is no single layout to compose a 404 from; this file returns a full
 * document (experimental.globalNotFound). Locale pages that call
 * notFound() still have app/[lang]/not-found.tsx.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ja" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: NF_LANG_SCRIPT }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-b border-dashed px-4 py-4 sm:px-6">
          <p className="font-heading text-3xl font-normal leading-none">
            Sprout<span className="text-[var(--brand-decor)]">.</span>
          </p>
          <nav className="flex gap-2" aria-label="Language / 言語 / 语言">
            {COPY.map(({ key, href, lang }) => (
              <Link key={key} href={href} lang={lang} className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-bold hover:underline">
                {{ ja: '日本語', zh: '中文', en: 'English' }[key]}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:py-20">
          <figure className="journal-photo md:order-last" aria-hidden="true">
            <Image
              src={NOT_FOUND_ILLUSTRATION.src}
              alt=""
              width={1280}
              height={720}
              sizes="(max-width: 1024px) calc(100vw - 32px), 896px"
              className="h-40 w-full object-cover md:h-auto"
            />
          </figure>
          <div className="grid gap-8">
            {COPY.map((c) => (
              <div key={c.key} lang={c.lang} data-nf={c.key} className="space-y-4">
                <h1 className="page-title">{c.title}</h1>
                <p className="reading-copy text-muted-foreground">{c.body}</p>
                <Link
                  href={c.href}
                  className="inline-flex min-h-11 items-center justify-center bg-primary px-4 text-sm font-medium text-primary-foreground"
                >
                  {c.cta}
                </Link>
              </div>
            ))}
          </div>
        </main>
        <footer className="bg-[var(--paper-deep)]">
          {COPY.map(({ key, href, lang }) => (
            <div key={key} lang={lang} data-nf={key}>
              <nav className="mx-auto flex max-w-6xl flex-wrap gap-x-6 px-4 py-6 font-semibold sm:px-6">
                <Link className="py-3 hover:underline" href={`${href}/checklists`}>{t(key, 'nav.checklist')}</Link>
                <Link className="py-3 hover:underline" href={`${href}/months`}>{t(key, 'nav.months')}</Link>
                <Link className="py-3 hover:underline" href={`${href}/topics`}>{t(key, 'content.topicsTitle')}</Link>
                <Link className="py-3 text-[var(--shu)] hover:underline" href={`${href}/topics/danger-signs`}>{t(key, 'nav.danger')}</Link>
              </nav>
            </div>
          ))}
        </footer>
      </body>
    </html>
  );
}
