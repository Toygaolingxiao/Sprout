import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import type { PageIllustration as Illustration } from '@/lib/illustrations';

/** Journal-style header illustration, taped into the page like a photo. */
export function PageIllustration({
  illustration,
  locale,
  className = 'mt-6',
}: {
  illustration: Illustration;
  locale: Locale;
  className?: string;
}) {
  return (
    <figure className={`journal-photo block ${className}`}>
      <Image
        src={illustration.src}
        alt={illustration.alt[locale]}
        width={1280}
        height={720}
        sizes="(max-width: 1024px) 100vw, 896px"
        className="h-auto w-full"
        loading="lazy"
      />
    </figure>
  );
}
