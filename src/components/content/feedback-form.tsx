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
      if (!res.ok) {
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
      <p className="text-sm font-bold text-[var(--paper-solid)]">{t('contentFeedback.title')}</p>
      <p>{t('contentFeedback.desc')}</p>
      <p className="text-xs">{t('contentFeedback.privacyNote')}</p>
      {failed && <p className="text-xs font-semibold text-[#FFB199]">{t('contentFeedback.fail')}</p>}
      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t('contentFeedback.placeholder')}
          rows={2}
          maxLength={1000}
          className="min-h-11 flex-1 rounded-none border border-[var(--paper-solid)]/60 bg-transparent px-3 py-2 text-sm text-[var(--paper-solid)] placeholder:text-[var(--paper-solid)]/55 focus:border-[var(--paper-solid)] focus:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!body.trim() || pending}
          className="min-h-11 shrink-0 rounded-none border border-[var(--paper-solid)] px-4 py-2 text-sm font-bold text-[var(--paper-solid)] enabled:hover:bg-[var(--paper-solid)] enabled:hover:text-[var(--ink-solid)] disabled:opacity-50"
        >
          {t('contentFeedback.submit')}
        </button>
      </div>
    </div>
  );
}
