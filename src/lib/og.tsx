import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Fetch a subset of Noto Sans JP containing only the glyphs we render.
 * Returns null on any failure so the caller can fall back to Latin text
 * (rendering Japanese without a CJK font would produce tofu boxes).
 */
async function loadJapaneseFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(text)}`;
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

export async function makeOgImage(titleJa: string, subtitleJa: string) {
  const fontText = `${titleJa}${subtitleJa}Sprout登録不要チェックリスト`;
  const font = await loadJapaneseFont(fontText);
  const title = font ? titleJa : 'Sprout';
  const subtitle = font ? subtitleJa : 'Pregnancy & baby checklists - no sign-up';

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
          fontFamily: font ? 'Noto Sans JP' : 'sans-serif',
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
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.25,
            color: '#1c3319',
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 38, color: '#46603f' }}>
          {subtitle}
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
          {font ? '登録不要・無料チェックリスト' : 'Free checklists, no sign-up'}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: font
        ? [{ name: 'Noto Sans JP', data: font, weight: 700 as const, style: 'normal' as const }]
        : undefined,
    },
  );
}
