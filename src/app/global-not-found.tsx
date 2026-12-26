import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { NOT_FOUND_ILLUSTRATION } from '@/lib/illustrations';
import './globals.css';

export const metadata: Metadata = {
  title: 'ページが見つかりません | Sprout',
  description: 'お探しのページは存在しないか、移動した可能性があります。',
  robots: { index: false },
};

const COPY = [
  { lang: 'ja', href: '/ja', title: 'ページが見つかりません', body: 'お探しのページは存在しないか、移動した可能性があります。', cta: 'ホームに戻る' },
  { lang: 'zh-CN', href: '/zh', title: '页面不存在', body: '您要找的页面不存在或已被移动。', cta: '返回首页' },
  { lang: 'en', href: '/en', title: 'Page not found', body: 'The page you are looking for does not exist or may have moved.', cta: 'Back to home' },
] as const;

/**
 * Global 404 for unmatched URLs. The [lang] segment is the root layout, so
 * there is no single layout to compose a 404 from; this file returns a full
 * document (experimental.globalNotFound). Language is unknown here, so all
 * three languages are shown, each tagged with its own lang attribute.
 * Locale pages that call notFound() still have app/[lang]/not-found.tsx.
 */
export default function GlobalNotFound() {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <p className="font-heading text-[42px] font-normal leading-none">
            Sprout<span className="text-[var(--brand-deep)]">.</span>
          </p>
          <figure className="journal-photo mt-8 block">
            <Image
              src={NOT_FOUND_ILLUSTRATION.src}
              alt={NOT_FOUND_ILLUSTRATION.alt.ja}
              width={1280}
              height={720}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="h-auto w-full"
            />
          </figure>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {COPY.map((c) => (
              <div key={c.lang} lang={c.lang} className="journal-rule space-y-3">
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
