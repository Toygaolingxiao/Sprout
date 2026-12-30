import { expect, test } from '@playwright/test';

for (const lang of ['ja', 'zh', 'en']) {
  test(`${lang}: topic navigation and first-screen actions`, async ({ page, isMobile }) => {
    await page.setViewportSize(isMobile ? { width: 390, height: 844 } : { width: 1280, height: 800 });
    await page.goto(`/${lang}/topics`);
    const danger = page.locator(`main a[href="/${lang}/topics/danger-signs"]`).first();
    await expect(danger).toBeVisible();
    await danger.click();
    await expect(page.locator(`main nav a[href="/${lang}/topics"]`)).toBeVisible();
    for (const [path, selector] of [
      ['topics/danger-signs', 'a[href="tel:119"]'],
      ['checklists', 'main a[href*="/checklists/"]'],
      ['checklists/pregnancy', 'article[id^="item-"] h3'],
      ['months', 'main ol > li:nth-child(3) a'],
      ['topics/hospital-bag', 'article[id^="item-"] h3'],
    ]) {
      await page.goto(`/${lang}/${path}`);
      const first = page.locator(selector).first();
      await expect(first).toBeVisible();
      const space = await first.evaluate(el => {
        const y = document.querySelector('nav.fixed')?.getBoundingClientRect().top || innerHeight;
        return y - el.getBoundingClientRect().bottom;
      });
      expect(space, `${path} must fit above the bottom bar`).toBeGreaterThanOrEqual(0);
    }
  });

  test(`${lang}: reading measure, reflow and recovery`, async ({ page }) => {
    await page.goto(`/${lang}/privacy`);
    const width = await page.locator('main section p').first().evaluate(el => el.clientWidth);
    expect(width).toBeLessThanOrEqual(660);
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(`/${lang}/months/pregnancy-6`);
    await page.locator('main details summary').click();
    await expect(page.locator('main button[aria-pressed]').first()).toBeVisible();
    expect(await page.locator('main button[aria-pressed]').first().evaluate(el => el.clientWidth)).toBeGreaterThanOrEqual(44);
    await page.addStyleTag({ content: '* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p {margin-bottom:2em!important}' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    const res = await page.goto(`/${lang}/missing-layout-test`);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator(`a[href="/${lang}/checklists"]:visible`).first()).toBeVisible();
  });
}
