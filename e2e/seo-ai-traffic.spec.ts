import { test, expect } from '@playwright/test';

test.describe('SEO / AI search / observatory', () => {
  test('ホームに WebSite と Organization の JSON-LD がある（三言語）', async ({ page }) => {
    for (const lang of ['ja', 'zh', 'en'] as const) {
      await page.goto(`/${lang}`);
      const blocks = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? '{}')));
      const graph = blocks.find((b: { '@graph'?: { '@type': string }[] }) => Array.isArray(b['@graph']))?.[
        '@graph'
      ];
      const types = (graph ?? []).map((n: { '@type': string }) => n['@type']);
      expect(types).toContain('WebSite');
      expect(types).toContain('Organization');
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('llms.txt は実在する公開ページだけを案内する', async ({ request }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toContain('# Sprout');
    expect(text).toContain('/ja/topics/postpartum-deadlines');
    expect(text).toContain('/zh/topics/postpartum-deadlines');
    expect(text).toContain('/en/articles/postpartum-three-deadlines');
    expect(text).not.toContain('/ops');
  });

  test('ops は noindex で、トークンなしでは集計を出さない', async ({ page, request }) => {
    await page.goto('/ja/ops');
    await expect(page.locator('h1')).toContainText('Observatory');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const denied = await request.get('/api/stats/summary?range=7d');
    expect(denied.status()).toBe(404);
  });
});
