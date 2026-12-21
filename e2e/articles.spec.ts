import { test, expect } from '@playwright/test';

/**
 * Articles section: trilingual index + detail pages, Article JSON-LD,
 * bidirectional internal links with topic guides, home/nav entry points.
 */

const LIST_TITLES: Record<string, string> = { ja: '記事', zh: '文章', en: 'Articles' };
const FIRST_SLUG = 'postpartum-three-deadlines';
const FIRST_TITLES: Record<string, RegExp> = {
  ja: /産後の14日・15日・30日/,
  zh: /日本生娃后14\/15\/30三期限/,
  en: /After Birth in Japan/,
};

test.describe('記事一覧・詳細', () => {
  for (const lang of ['ja', 'zh', 'en']) {
    test(`${lang} 記事一覧に6本並び、詳細へ遷移できる`, async ({ page }) => {
      await page.goto(`/${lang}/articles`);
      await expect(page.getByRole('heading', { level: 1, name: LIST_TITLES[lang] })).toBeVisible();
      const detailLinks = page.locator(`a[href^="/${lang}/articles/"]`);
      await expect(detailLinks).toHaveCount(6);
      await page.goto(`/${lang}/articles/${FIRST_SLUG}`);
      await expect(page.locator('h1')).toContainText(FIRST_TITLES[lang]);
    });
  }

  test('詳細ページに Article JSON-LD・出典・関連テーマ・パンくずがある', async ({ page }) => {
    await page.goto(`/ja/articles/${FIRST_SLUG}`);
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? '{}')));
    const article = blocks.find((b) => b['@type'] === 'Article');
    expect(article).toBeTruthy();
    expect(article.headline).toMatch(FIRST_TITLES.ja);
    expect(article.datePublished).toBe('2026-12-21');
    expect(article.dateModified).toBe('2026-12-21');
    expect(article.inLanguage).toBe('ja');
    expect(article.author).toMatchObject({ '@type': 'Organization', name: 'Sprout' });
    expect(article.mainEntityOfPage['@id']).toContain(`/ja/articles/${FIRST_SLUG}`);

    // Breadcrumb: ホーム > 記事 > 标题
    await expect(
      page.locator('nav[aria-label="パンくずリスト"] a[href="/ja/articles"]'),
    ).toBeVisible();
    // Sources + disclaimer
    await expect(page.getByRole('heading', { name: '出典・参考資料' })).toBeVisible();
    await expect(page.getByText(/医療上の助言に代わるものではありません/).first()).toBeVisible();
    // Related topic guides (article -> topic)
    await expect(
      page.locator('a[href="/ja/topics/postpartum-deadlines"]:visible').first(),
    ).toBeVisible();
    // More articles list links to the other five
    await expect(page.getByRole('heading', { name: 'ほかの記事' })).toBeVisible();
  });

  test('テーマページから関連記事へ逆リンクがある', async ({ page }) => {
    await page.goto('/ja/topics/postpartum-deadlines');
    await expect(page.getByRole('heading', { name: '関連記事' })).toBeVisible();
    await expect(page.locator(`a[href="/ja/articles/${FIRST_SLUG}"]:visible`).first()).toBeVisible();
  });

  test('ホームに記事セクションと入口があり、設定はフッターから到達できる', async ({ page }) => {
    await page.goto('/ja');
    await expect(page.getByRole('heading', { level: 2, name: '記事' })).toBeVisible();
    await expect(page.getByRole('link', { name: /記事一覧を見る/ })).toBeVisible();
    await expect(page.locator(`a[href="/ja/articles/${FIRST_SLUG}"]`).first()).toBeVisible();
    // Nav entry (header on desktop / bottom nav on mobile)
    await expect(page.locator('a[href="/ja/articles"]:visible').first()).toBeVisible();
    // Settings left the bottom nav; footer keeps it reachable
    await expect(page.locator('footer a[href="/ja/settings"]')).toBeVisible();
  });

  test('サイトマップに記事一覧と詳細が三言語分入る', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    for (const lang of ['ja', 'zh', 'en']) {
      expect(xml).toContain(`/${lang}/articles<`);
      expect(xml).toContain(`/${lang}/articles/${FIRST_SLUG}`);
    }
  });
});
