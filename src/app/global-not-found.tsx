import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import { SproutLogo } from '@/components/brand/sprout-logo';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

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
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <main className="flex min-h-screen items-center justify-center px-4">
          <div className="w-full max-w-md space-y-6 rounded-xl border bg-card px-6 pt-8 pb-6 text-center text-card-foreground shadow-sm">
            <SproutLogo size={56} className="mx-auto" />
            {COPY.map((c) => (
              <div key={c.lang} lang={c.lang} className="space-y-2">
                <h1 className="text-xl font-bold">{c.title}</h1>
                <p className="text-sm text-muted-foreground">{c.body}</p>
                <Link
                  href={c.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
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
