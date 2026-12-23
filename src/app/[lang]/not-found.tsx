"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SproutLogo } from "@/components/brand/sprout-logo";
import { useTranslation } from "@/lib/i18n/context";

export default function NotFound() {
  const { t, lp } = useTranslation();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="space-y-6 pt-8 pb-6">
          <SproutLogo size={56} className="mx-auto" />
          <div className="space-y-2">
            <h1 className="text-xl font-bold">{t('notFound.title')}</h1>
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
