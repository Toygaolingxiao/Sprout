import { test, expect, type Page } from '@playwright/test';

/**
 * Regression: soft navigation landed at the page bottom on month detail,
 * stage checklist, for-her, topic, article list and article pages.
 * Their page root was <div className="contents"> (display:contents, no
 * box), so Next's scroll handler skipped it and scrolled the trailing
 * ad block in <main> into view. Page roots must be real boxes.
 */

async function softNavigate(page: Page, href: string) {
  await page.evaluate((target) => {
    const a = document.createElement('a');
    a.href = target;
    a.textContent = 'nav';
    document.body.appendChild(a);
    a.click();
  }, href);
  await page.waitForURL(`**${href}`);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 5_000 })
    .toBeLessThan(await page.evaluate(() => window.innerHeight));
  return page.evaluate(() => ({
    scrollY: window.scrollY,
    innerHeight: window.innerHeight,
  }));
}

const TARGETS = [
  '/en/months/pregnancy-5',
  '/en/checklists/pregnancy',
  '/en/checklists/for-her',
  '/en/topics/danger-signs',
  '/en/articles',
  '/ja/months/pregnancy-5',
  '/zh/checklists/for-her',
] as const;

for (const target of TARGETS) {
  test(`soft navigation to ${target} starts at the top`, async ({ page }) => {
    await page.goto('/en');
    const { scrollY, innerHeight } = await softNavigate(page, target);
    expect(scrollY).toBeLessThan(innerHeight);
  });
}

test('anchor deep link still lands on the item', async ({ page }) => {
  await page.goto('/en/checklists/pregnancy');
  const hash = await page.evaluate(() => {
    const el = document.querySelector('[id^="item-"]');
    return el ? `#${el.id}` : null;
  });
  test.skip(!hash, 'no item anchor on page');
  await page.goto(`/en/checklists/pregnancy${hash as string}`);
  await page.waitForTimeout(600);
  const top = await page.evaluate((h) => {
    const el = document.querySelector(h);
    return el ? el.getBoundingClientRect().top : null;
  }, hash as string);
  expect(top).not.toBeNull();
  expect(Math.abs(top as number)).toBeLessThan(600);
});
