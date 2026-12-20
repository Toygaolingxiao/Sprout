import type { Locale } from '@/lib/i18n/shared';
import { FaqJsonLd } from '@/components/content/structured-data';

const HEADING: Record<Locale, string> = {
  ja: 'よくある質問',
  zh: '常见问题',
  en: 'Frequently asked questions',
};

/**
 * Visible FAQ section + FAQPage JSON-LD from the same entries array
 * (src/lib/topic-faqs.ts), so structured data always mirrors visible text.
 */
export function TopicFaq({
  lang,
  entries,
}: {
  lang: Locale;
  entries: { question: string; answer: string }[];
}) {
  if (entries.length === 0) return null;
  return (
    <section aria-label={HEADING[lang]} className="mt-10">
      <FaqJsonLd entries={entries} />
      <h2 className="border-b border-border pb-2 text-[13px] font-bold uppercase tracking-wider text-muted-foreground">
        {HEADING[lang]}
      </h2>
      <div>
        {entries.map((e) => (
          <div key={e.question} className="border-b border-border py-4">
            <h3 className="flex gap-2 text-[15px] font-bold leading-relaxed tracking-tight">
              <span className="num shrink-0 text-primary" aria-hidden="true">
                Q
              </span>
              {e.question}
            </h3>
            <p className="mt-1.5 pl-6 text-[14px] leading-[1.85] text-muted-foreground">{e.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
