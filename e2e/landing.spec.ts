import { test, expect } from '@playwright/test';

test.describe('内容ホーム（content-first）', () => {
  test('登録不要の内容ホームが表示される', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/ja$/);
    await expect(page.locator('h1')).toContainText('月ごとに並べたチェックリストです');
    await expect(page.getByText(/263項目/).first()).toBeVisible();
    await expect(page.locator('header a[href="/login"]')).toHaveCount(0);
  });

  test('ステージと月別ガイドへ進める', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /妊娠8ヶ月/ }).first().click();
    await expect(page).toHaveURL(/\/ja\/months\/pregnancy-8$/);
    await expect(page.locator('h1')).toContainText('妊娠8ヶ月');
  });

  test('フッターに法律ページへのリンクがある', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer a[href="/ja/terms"]')).toBeVisible();
    await expect(page.locator('footer a[href="/ja/privacy"]')).toBeVisible();
  });
});
