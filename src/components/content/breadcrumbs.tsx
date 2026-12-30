import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { localePath, type Locale } from '@/lib/i18n/shared';
import { BreadcrumbJsonLd } from '@/components/content/structured-data';

const ARIA: Record<Locale, string> = {
  ja: 'パンくずリスト',
  zh: '面包屑导航',
  en: 'Breadcrumb',
};

/**
 * Visible breadcrumb + matching BreadcrumbList JSON-LD (same trail array,
 * so names/URLs cannot drift). Last item is the current page.
 */
export function Breadcrumbs({
  lang,
  trail,
}: {
  lang: Locale;
  trail: { name: string; path: string }[];
}) {
  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={trail} />
      <nav aria-label={ARIA[lang]} className="mt-1">
        <ol className="flex flex-wrap items-center gap-x-1 text-xs leading-relaxed text-muted-foreground">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.path} className={`flex min-w-0 items-center gap-1 ${last ? 'flex-1' : 'shrink-0'}`}>
                {i > 0 && <ChevronRight size={13} className="shrink-0 opacity-60" aria-hidden="true" />}
                {last ? (
                  <span aria-current="page" className="flex min-h-11 min-w-0 items-center font-bold text-foreground">
                    <span className="break-words">{item.name}</span>
                  </span>
                ) : (
                  <Link
                    href={localePath(lang, item.path)}
                    className="inline-flex min-h-11 min-w-11 items-center px-1 underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
