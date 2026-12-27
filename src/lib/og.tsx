import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** Journal illustration backgrounds, embedded as data URIs for satori. */
async function illustrationDataUri(name: string): Promise<string | null> {
  try {
    const buf = await readFile(path.join(process.cwd(), 'public', 'illustrations', name));
    return `data:image/jpeg;base64,${buf.toString('base64')}`;
  } catch {
    return null;
  }
}

export const OG_SIZE = { width: 1200, height: 630 };

export type OgLang = 'ja' | 'zh' | 'en';

const FONT_FAMILY: Record<Exclude<OgLang, 'en'>, string> = {
  ja: 'Noto Sans JP',
  zh: 'Noto Sans SC',
};

const BADGE: Record<OgLang, string> = {
  ja: '日本での出産手続きチェックリスト',
  zh: '日本孕产手续清单',
  en: 'Japan pregnancy paperwork',
};

/**
 * Fetch a subset of the locale's Noto Sans containing only the glyphs we
 * render. Returns null on any failure so the caller can fall back to Latin
 * text (rendering CJK without a CJK font would produce tofu boxes).
 */
async function loadCjkFont(lang: Exclude<OgLang, 'en'>, text: string): Promise<ArrayBuffer | null> {
  try {
    const family = FONT_FAMILY[lang].replace(/ /g, '+');
    const cssUrl = `https://fonts.googleapis.com/css2?family=${family}:wght@700&text=${encodeURIComponent(text)}`;
    const css = await (
      await fetch(cssUrl, {
        // Old UA makes Google Fonts serve TTF, which satori supports.
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MSIE 9.0; Windows NT 6.1)' },
      })
    ).text();
    const match = css.match(/src: url\((https:[^)]+)\) format\('(?:truetype|woff)'\)/);
    if (!match) return null;
    const response = await fetch(match[1]);
    if (!response.ok) return null;
    return await response.arrayBuffer();
  } catch {
    return null;
  }
}

/**
 * Localized OG image. `title`/`subtitle` are already in `lang`; for ja/zh a
 * glyph-subset font is fetched and any failure falls back to the generic
 * English card rather than tofu. English needs no webfont.
 */
export async function makeOgImage(title: string, subtitle: string, lang: OgLang = 'ja') {
  const badge = BADGE[lang];
  const font =
    lang === 'en' ? null : await loadCjkFont(lang, `${title}${subtitle}${badge}Sprout`);
  const useFallback = lang !== 'en' && !font;
  const shownTitle = useFallback ? 'Sprout' : title;
  const shownSubtitle = useFallback ? 'Pregnancy and baby paperwork in Japan' : subtitle;
  const shownBadge = useFallback ? BADGE.en : badge;
  const fontFamily = font && lang !== 'en' ? FONT_FAMILY[lang] : 'sans-serif';
  // Long localized titles (en/zh topic labels) shrink to stay inside the card.
  const titleSize = shownTitle.length > 42 ? 52 : shownTitle.length > 26 ? 62 : 76;
  // Pre-softened background (blur + cream blend, 600x315): the original
  // paper-grain illustration made satori's PNG ~1.27MB; the soft version
  // keeps the flower/shadow shapes and lands the card well under 300KB
  // (simulated composite ~196KB before text). Share cards keep the
  // original background — they are posting素材, not link previews.
  const bg = await illustrationDataUri('og-background-soft.jpg');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '64px 72px',
          background: '#FFF6E8',
          ...(bg ? { backgroundImage: `url(${bg})`, backgroundSize: '1200px 630px' } : {}),
          borderTop: '18px solid #C45C6A',
          borderBottom: '6px solid #4A3228',
          fontFamily,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700, color: '#3A2A20' }}>
          <svg width="52" height="52" viewBox="0 0 100 100">
            <path d="M50 54 C50 40 41 29 25 27 C25 43 34 54 50 54 Z" fill="#1E7A34" />
            <path d="M50 48 C50 32 59 20 76 18 C76 35 66 48 50 48 Z" fill="#176B2E" />
            <path d="M50 86 L50 52" stroke="#176B2E" strokeWidth="7" strokeLinecap="round" fill="none" />
          </svg>
          Sprout
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 36,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.25,
            color: '#3A2A20',
          }}
        >
          {shownTitle}
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 38, color: '#6E5847' }}>
          {shownSubtitle}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 48,
            fontSize: 30,
            color: '#ffffff',
            background: '#C45C6A',
            borderRadius: 0,
            padding: '12px 28px',
            alignSelf: 'flex-start',
          }}
        >
          {shownBadge}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: font
        ? [{ name: fontFamily, data: font, weight: 700 as const, style: 'normal' as const }]
        : undefined,
    },
  );
}

export const SHARE_CARD_SIZE = { width: 1080, height: 1440 };

const SHARE_FOOTER: Record<OgLang, string> = {
  ja: 'Sprout チェックリスト・2026年12月確認',
  zh: 'Sprout 信息截至2026年12月',
  en: 'Sprout checklist - Information as of Dec 2026',
};

/**
 * 3:4 vertical share card (1080x1440) for social posting素材 (e.g. Xiaohongshu
 * covers). Self-contained: title + checklist lines + source-date footer.
 * Deliberately no URL, QR code, or contact info (platform anti-引流 rules,
 * docs/seo-plan.md §6.1). Font-subset failure falls back to English text.
 */
export async function makeShareCardImage(title: string, lines: string[], lang: OgLang) {
  const footer = SHARE_FOOTER[lang];
  const font =
    lang === 'en'
      ? null
      : await loadCjkFont(lang, `${title}${lines.join('')}${footer}Sprout`);
  const useFallback = lang !== 'en' && !font;
  const shownTitle = useFallback ? 'Sprout checklist' : title;
  const shownLines = useFallback ? ['Pregnancy paperwork in Japan', 'Sorted by month'] : lines;
  const shownFooter = useFallback ? SHARE_FOOTER.en : footer;
  const fontFamily = font && lang !== 'en' ? FONT_FAMILY[lang] : 'sans-serif';
  const titleSize = shownTitle.length > 30 ? 58 : shownTitle.length > 18 ? 68 : 80;
  const bg = await illustrationDataUri('share-card-background.jpg');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '84px 76px',
          background: '#FFF6E8',
          ...(bg ? { backgroundImage: `linear-gradient(rgba(255,246,232,0.88), rgba(255,246,232,0.88)), url(${bg})`, backgroundSize: '1080px 1440px' } : {}),
          borderTop: '22px solid #C45C6A',
          borderBottom: '8px solid #4A3228',
          fontFamily,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 42, fontWeight: 700, color: '#3A2A20' }}>
          <svg width="54" height="54" viewBox="0 0 100 100">
            <path d="M50 54 C50 40 41 29 25 27 C25 43 34 54 50 54 Z" fill="#1E7A34" />
            <path d="M50 48 C50 32 59 20 76 18 C76 35 66 48 50 48 Z" fill="#176B2E" />
            <path d="M50 86 L50 52" stroke="#176B2E" strokeWidth="7" strokeLinecap="round" fill="none" />
          </svg>
          Sprout
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 56,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.3,
            color: '#3A2A20',
          }}
        >
          {shownTitle}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 64, gap: 34 }}>
          {shownLines.map((line) => (
            <div key={line} style={{ display: 'flex', alignItems: 'flex-start', gap: 22 }}>
              <div
                style={{
                  display: 'flex',
                  width: 34,
                  height: 34,
                  marginTop: 10,
                  border: '5px solid #C45C6A',
                  borderRadius: 0,
                  flexShrink: 0,
                }}
              />
              <div style={{ display: 'flex', fontSize: 42, lineHeight: 1.45, color: '#3A2A20' }}>
                {line}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', marginTop: 'auto', fontSize: 30, color: '#6E5847' }}>
          {shownFooter}
        </div>
      </div>
    ),
    {
      ...SHARE_CARD_SIZE,
      headers: { 'X-Robots-Tag': 'noindex' },
      fonts: font
        ? [{ name: fontFamily, data: font, weight: 700 as const, style: 'normal' as const }]
        : undefined,
    },
  );
}
