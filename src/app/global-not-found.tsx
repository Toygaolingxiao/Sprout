import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { NOT_FOUND_ILLUSTRATION } from '@/lib/illustrations';
import { THEME_INIT_SCRIPT } from '@/components/theme/theme-script';
import './globals.css';

export const metadata: Metadata = {
  title: 'ページが見つかりません | Sprout',
  description: 'お探しのページは存在しないか、移動した可能性があります。',
  robots: { index: false },
};

const COPY = [
  { key: 'ja', lang: 'ja', href: '/ja', title: 'ページが見つかりません', body: 'お探しのページは存在しないか、移動した可能性があります。', cta: 'ホームに戻る' },
  { key: 'zh', lang: 'zh-CN', href: '/zh', title: '页面不存在', body: '您要找的页面不存在或已被移动。', cta: '返回首页' },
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
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <p className="font-heading text-[42px] font-normal leading-none">
            Sprout<span className="text-[var(--brand-decor)]">.</span>
          </p>
          <figure className="journal-photo mt-8 block" aria-hidden="true">
            <Image
              src={NOT_FOUND_ILLUSTRATION.src}
              alt=""
              width={1280}
              height={720}
              sizes="(max-width: 1024px) calc(100vw - 32px), 896px"
              className="h-44 w-full object-cover sm:h-64"
            />
          </figure>
          <div className="mt-10 grid max-w-xl gap-8">
            {COPY.map((c) => (
              <div key={c.key} lang={c.lang} data-nf={c.key} className="journal-rule space-y-3">
                <h1 className="text-xl font-normal">{c.title}</h1>
                <p className="text-sm leading-[1.9] text-muted-foreground">{c.body}</p>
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
      </body>
    </html>
  );
}
