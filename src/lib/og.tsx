import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

export type OgLang = 'ja' | 'zh' | 'en';

const FONT_FAMILY: Record<Exclude<OgLang, 'en'>, string> = {
  ja: 'Noto Sans JP',
  zh: 'Noto Sans SC',
};

const BADGE: Record<OgLang, string> = {
  ja: '登録不要・無料チェックリスト',
  zh: '无需注册・免费清单',
  en: 'Free checklists, no sign-up',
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
  const shownSubtitle = useFallback ? 'Pregnancy & baby checklists - no sign-up' : subtitle;
  const shownBadge = useFallback ? BADGE.en : badge;
  const fontFamily = font && lang !== 'en' ? FONT_FAMILY[lang] : 'sans-serif';
  // Long localized titles (en/zh topic labels) shrink to stay inside the card.
  const titleSize = shownTitle.length > 42 ? 52 : shownTitle.length > 26 ? 62 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          background: 'linear-gradient(135deg, #eef7ea 0%, #d9edd2 55%, #bfe3b4 100%)',
          fontFamily,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700, color: '#2f6b2a' }}>
          <svg width="52" height="52" viewBox="0 0 100 100">
            <path d="M50 54 C50 40 41 29 25 27 C25 43 34 54 50 54 Z" fill="#57a639" />
            <path d="M50 48 C50 32 59 20 76 18 C76 35 66 48 50 48 Z" fill="#2f7d32" />
            <path d="M50 86 L50 52" stroke="#2f7d32" strokeWidth="7" strokeLinecap="round" fill="none" />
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
            color: '#1c3319',
          }}
        >
          {shownTitle}
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 38, color: '#46603f' }}>
          {shownSubtitle}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 48,
            fontSize: 30,
            color: '#ffffff',
            background: '#3d8b37',
            borderRadius: 999,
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
