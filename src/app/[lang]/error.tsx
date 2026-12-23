"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Frown } from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    void fetch('/api/monitoring/error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: error.message,
        name: error.name,
        stack: error.stack,
        digest: error.digest,
      }),
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="pt-8 pb-6 space-y-4">
          <Frown size={52} className="mx-auto text-muted-foreground" aria-hidden="true" />
          <h1 className="text-xl font-bold">{t('error.title')}</h1>
          <p className="text-sm text-muted-foreground">{t('error.body')}</p>
          <Button onClick={reset} className="mt-2">
            {t('error.retry')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
