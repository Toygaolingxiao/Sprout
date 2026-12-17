import { test, expect } from '@playwright/test';

test.describe('出産予定日とローカル進捗', () => {
  test('設定で予定日を入れるとホームに今の時期が出る', async ({ page }) => {
    await page.goto('/settings');
    const due = new Date(Date.now() + 56 * 86_400_000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const dueStr = `${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}`;
    await page.locator('input[type="date"]').fill(dueStr);
    await page.goto('/');
    await expect(page.getByText(/今の時期/)).toBeVisible();
  });
});
