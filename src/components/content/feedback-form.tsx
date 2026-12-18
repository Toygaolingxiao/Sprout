'use client';

import { useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';

/** Low-key feedback box in the footer. Submission failures stay silent. */
export function FeedbackForm() {
  const { t } = useTranslation();
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  async function submit() {
    const text = body.trim();
    if (!text) return;
    setSent(true);
    try {
      await fetch('/api/public-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: text, page: window.location.pathname }),
      });
    } catch {
      // silent by design
    }
  }

  if (sent) {
    return <p>{t('contentFeedback.thanks')}</p>;
  }

  return (
    <div className="space-y-2">
      <p className="font-medium text-foreground">{t('contentFeedback.title')}</p>
      <p>{t('contentFeedback.desc')}</p>
      <p className="text-xs">{t('contentFeedback.privacyNote')}</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t('contentFeedback.placeholder')}
          rows={2}
          maxLength={1000}
          className="min-h-11 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!body.trim()}
          className="min-h-11 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground disabled:opacity-40"
        >
          {t('contentFeedback.submit')}
        </button>
      </div>
    </div>
  );
}
