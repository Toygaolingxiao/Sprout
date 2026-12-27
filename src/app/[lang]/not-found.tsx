"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { NOT_FOUND_ILLUSTRATION } from "@/lib/illustrations";
import { useTranslation } from "@/lib/i18n/context";

export default function NotFound() {
  const { locale, t, lp } = useTranslation();
  return (
    <div className="py-8">
      <figure className="journal-photo block">
        <Image
          src={NOT_FOUND_ILLUSTRATION.src}
          alt={NOT_FOUND_ILLUSTRATION.alt[locale]}
          width={1280}
          height={720}
          sizes="(max-width: 1024px) calc(100vw - 32px), 896px"
          className="h-44 w-full object-cover sm:h-64"
        />
      </figure>
      <div className="journal-rule mt-8">
        <h1 className="text-[clamp(28px,5vw,44px)] font-normal leading-[1.28]">{t('notFound.title')}</h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.9] text-muted-foreground">{t('notFound.body')}</p>
        <Link href={lp('/')} className="mt-6 inline-block">
          <Button className="min-h-11 px-5">{t('notFound.cta')}</Button>
        </Link>
      </div>
    </div>
  );
}
