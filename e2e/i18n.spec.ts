import { test, expect } from '@playwright/test';

test.describe('三言語ルーティング（/ja /zh /en）', () => {
  test('プレフィックスなし旧URLは /ja へ308相当で着地する', async ({ page }) => {
    await page.goto('/checklists/pregnancy#item-pregnancy-34');
    await expect(page).toHaveURL(/\/ja\/checklists\/pregnancy#item-pregnancy-34$/);
    await expect(page.locator('#item-pregnancy-34')).toBeVisible();
  });

  test('zhページは中国語で描画され hreflang が揃う', async ({ page }) => {
    await page.goto('/zh/months/pregnancy-8');
    await expect(page.locator('h1')).toContainText('怀孕8个月');
    for (const lang of ['ja', 'zh-CN', 'en', 'x-default']) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveCount(1);
    }
  });

  test('言語切替は同じページの別言語URLへ遷移する', async ({ page }) => {
    await page.goto('/ja/months/pregnancy-8');
    await page.getByRole('button', { name: '中文（简体）' }).first().click();
    await expect(page).toHaveURL(/\/zh\/months\/pregnancy-8$/);
    await expect(page.locator('h1')).toContainText('怀孕8个月');
  });

  test('保存済み言語クッキーで旧URLがその言語へ寄る', async ({ page, context }) => {
    await context.addCookies([
      { name: 'sprout-locale', value: 'en', domain: 'localhost', path: '/' },
    ]);
    await page.goto('/topics/danger-signs');
    await expect(page).toHaveURL(/\/en\/topics\/danger-signs$/);
  });
});
