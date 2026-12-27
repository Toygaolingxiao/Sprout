'use client';

import { useState } from 'react';
import { useTranslation } from '@/lib/i18n/context';

/** Footer feedback. Thanks is shown only after an HTTP success. */
export function FeedbackForm() {
  const { t } = useTranslation();
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit() {
    const text = body.trim();
    if (!text || pending) return;
    setPending(true);
    setFailed(false);
    try {
      const res = await fetch('/api/public-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: text, page: window.location.pathname }),
      });
      // Thanks only when the server confirms the feedback was stored;
      // any error status (unconfigured storage, failed insert, …) or a
      // body without ok:true shows the trilingual failure message.
      const result = (await res.json().catch(() => null)) as { ok?: unknown } | null;
      if (!res.ok || result?.ok !== true) {
        setFailed(true);
        return;
      }
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return <p>{t('contentFeedback.thanks')}</p>;
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-bold text-foreground">{t('contentFeedback.title')}</p>
      <p>{t('contentFeedback.desc')}</p>
      <p className="text-xs">{t('contentFeedback.privacyNote')}</p>
      {failed && <p role="alert" className="text-xs font-semibold text-[var(--shu)]">{t('contentFeedback.fail')}</p>}
      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t('contentFeedback.placeholder')}
          rows={2}
          maxLength={1000}
          className="min-h-11 flex-1 rounded-none border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-[var(--brand-deep)] focus:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!body.trim() || pending}
          className="min-h-11 shrink-0 rounded-none border border-[var(--brand-deep)] px-4 py-2 text-sm font-bold text-[var(--brand-deep)] enabled:hover:bg-[var(--brand-solid)] enabled:hover:text-[var(--paper-solid)] disabled:opacity-50"
        >
          {t('contentFeedback.submit')}
        </button>
      </div>
    </div>
  );
}
