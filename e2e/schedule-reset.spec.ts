import { test, expect } from '@playwright/test';

test.describe('出産予定日とローカル進捗', () => {
  test('設定で予定日を入れるとホームに今の時期が出る（JSTで保持）', async ({ page }) => {
    await page.goto('/settings');
    await expect(page).toHaveURL(/\/ja\/settings$/);
    const due = new Date(Date.now() + 56 * 86_400_000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const dueStr = `${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}`;
    // Filling before hydration completes can be reset by React; retry until
    // the value is actually persisted.
    await expect(async () => {
      await page.locator('input[type="date"]').fill('');
      await page.locator('input[type="date"]').fill(dueStr);
      const stored = await page.evaluate(() => localStorage.getItem('sprout-local-v1') ?? '');
      expect(stored).toContain(dueStr);
    }).toPass({ timeout: 15_000 });
    await page.reload();
    await expect(page.locator('input[type="date"]')).toHaveValue(dueStr);
    await page.goto('/');
    await expect(page.getByText(/今の時期/).first()).toBeVisible();
  });
});
