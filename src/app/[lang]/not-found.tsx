"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { NOT_FOUND_ILLUSTRATION } from "@/lib/illustrations";
import { useTranslation } from "@/lib/i18n/context";

export default function NotFound() {
  const { locale, t, lp } = useTranslation();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="space-y-6 pt-8 pb-6">
          <figure className="journal-photo"><Image src={NOT_FOUND_ILLUSTRATION.src} alt={NOT_FOUND_ILLUSTRATION.alt[locale]} width={1280} height={720} sizes="(max-width: 640px) 100vw, 448px" className="h-auto w-full" loading="lazy" /></figure>
          <div className="space-y-2">
            <h1 className="text-xl">{t('notFound.title')}</h1>
            <p className="text-sm text-muted-foreground">{t('notFound.body')}</p>
            <Link href={lp('/')} className="inline-block">
              <Button className="min-h-11">{t('notFound.cta')}</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
