import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import type { PageIllustration as Illustration } from '@/lib/illustrations';

/**
 * Journal-style header illustration, taped into the page like a photo.
 * `banner` caps the height (index/tool/stage pages) so the first action
 * or checklist item stays in the first mobile screen; `full` keeps the
 * whole illustration on content pages where it is part of the reading.
 */
export function PageIllustration({
  illustration,
  locale,
  className = 'mt-6',
  variant = 'full',
}: {
  illustration: Illustration;
  locale: Locale;
  className?: string;
  variant?: 'full' | 'banner';
}) {
  return (
    <figure className={`journal-photo block ${className}`}>
      <Image
        src={illustration.src}
        alt={illustration.alt[locale]}
        width={1280}
        height={720}
        sizes="(max-width: 1024px) calc(100vw - 32px), 896px"
        className={
          variant === 'banner'
            ? 'h-24 w-full object-cover sm:h-44'
            : 'h-auto w-full'
        }
        loading="lazy"
      />
    </figure>
  );
}
