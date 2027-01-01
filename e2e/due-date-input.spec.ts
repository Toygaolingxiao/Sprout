import { test, expect } from '@playwright/test';

/**
 * Issue #12: the native date control's placeholder follows the OS locale,
 * so the English page showed 年/月/日 on a Chinese system. The due-date
 * field is now a text input whose placeholder comes from the page locale.
 */

const PLACEHOLDERS = [
  { path: '/en/settings', label: 'Due date', placeholder: 'yyyy-mm-dd' },
  { path: '/ja/settings', label: '出産予定日', placeholder: '年-月-日' },
  { path: '/zh/settings', label: '预产期', placeholder: '年-月-日' },
] as const;

for (const { path, label, placeholder } of PLACEHOLDERS) {
  test(`${path} shows its own placeholder`, async ({ page }) => {
    await page.goto(path);
    const input = page.getByLabel(label);
    await expect(input).toHaveAttribute('placeholder', placeholder);
    await expect(input).toHaveAttribute('type', 'text');
  });
}

test('English page accepts 2027/3/1 style input and saves YYYY-MM-DD', async ({ page }) => {
  await page.goto('/en/settings');
  const due = new Date(Date.now() + 56 * 86_400_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  const canonical = `${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}`;
  const typed = `${due.getFullYear()}/${due.getMonth() + 1}/${due.getDate()}`;
  await expect(async () => {
    await page.getByLabel('Due date').fill(typed);
    await page.getByRole('button', { name: 'Set due date' }).click();
    const stored = await page.evaluate(() => localStorage.getItem('sprout-local-v1') ?? '');
    expect(stored).toContain(canonical);
  }).toPass({ timeout: 15_000 });
  await expect(page.getByLabel('Due date')).toHaveValue(canonical);
  await page.reload();
  await expect(page.getByLabel('Due date')).toHaveValue(canonical);
});

test('invalid date shows the localized error and saves nothing', async ({ page }) => {
  await page.goto('/en/settings');
  await expect(async () => {
    await page.getByLabel('Due date').fill('2027-02-30');
    await page.getByRole('button', { name: 'Set due date' }).click();
    await expect(page.getByText('Enter a date like 2027-03-01.')).toBeVisible();
  }).toPass({ timeout: 15_000 });
  const stored = await page.evaluate(() => localStorage.getItem('sprout-local-v1') ?? '');
  expect(stored).not.toContain('2027-02-30');
});
