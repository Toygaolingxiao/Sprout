import { test, expect } from '@playwright/test';

test.describe('旧アカウント系ルートは内容ページへリダイレクト', () => {
  for (const [from, to] of [
    ['/login', '/checklists'],
    ['/signup', '/checklists'],
    ['/dashboard', '/'],
    ['/family', '/checklists'],
  ] as const) {
    test(`${from} -> ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to === '/' ? '/$' : `${to}$`}`));
    });
  }

  test('チェックはリロード後も保持される（localStorage）', async ({ page }) => {
    await page.goto('/months/pregnancy-8');
    const checkbox = page.locator('[data-slot="checkbox"]').first();
    await checkbox.click();
    await expect(checkbox).toHaveAttribute('aria-checked', 'true');
    await page.reload();
    await expect(page.locator('[data-slot="checkbox"]').first()).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });
});
