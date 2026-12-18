import { test, expect } from '@playwright/test';

test.describe('法的ページ', () => {
  test('利用規約ページが表示される', async ({ page }) => {
    await page.goto('/terms');
    await expect(page).toHaveURL(/\/ja\/terms$/);
    await expect(page.locator('h1')).toContainText('利用規約');
    await expect(page.locator('text=第1条')).toBeVisible();
  });

  test('プライバシーポリシーページが表示される', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page).toHaveURL(/\/ja\/privacy$/);
    await expect(page.locator('h1')).toContainText('プライバシーポリシー');
    await expect(page.locator('text=取得する情報')).toBeVisible();
    // フィードバック収集と委託先・オプトアウトの明示（v1.22.1）
    await expect(page.getByText(/フィードバックフォーム/).first()).toBeVisible();
    await expect(page.getByText(/Supabase/).first()).toBeVisible();
    await expect(page.getByText(/オプトアウト/).first()).toBeVisible();
  });
});
