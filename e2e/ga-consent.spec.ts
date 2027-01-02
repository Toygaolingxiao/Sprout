import { test, expect } from '@playwright/test';

/**
 * GA4 consent gate regression:
 * - no consent -> gtag.js is never requested;
 * - consent granted -> gtag.js loads and every queued command is an
 *   Arguments object (gtag.js silently ignores plain-array entries, which
 *   once made js/config/page_view queue forever with zero GA hits).
 * The dev server gets a fake measurement ID via playwright.config webServer
 * env, and the real gtag.js request is intercepted so no hit leaves CI.
 */

test('同意なしではgtag.jsを読み込まない', async ({ page }) => {
  const gaRequests: string[] = [];
  page.on('request', (req) => {
    if (req.url().includes('googletagmanager.com')) gaRequests.push(req.url());
  });
  await page.goto('/ja');
  await page.waitForTimeout(1500);
  expect(gaRequests).toEqual([]);
});

test('同意後はgtag.jsを読み込み、dataLayerはArgumentsで積まれる', async ({ page }) => {
  const gaRequests: string[] = [];
  await page.route('**://www.googletagmanager.com/gtag/js**', async (route) => {
    gaRequests.push(route.request().url());
    await route.fulfill({ contentType: 'text/javascript', body: '' });
  });
  await page.addInitScript(() => {
    localStorage.setItem('sprout-ads-consent-v1', 'granted');
  });
  await page.goto('/ja');
  await expect.poll(() => gaRequests.length).toBeGreaterThan(0);
  expect(gaRequests[0]).toContain('id=G-');
  const entryTypes = await page.evaluate(() =>
    ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []).map((entry) =>
      Object.prototype.toString.call(entry),
    ),
  );
  expect(entryTypes.length).toBeGreaterThan(0);
  expect(entryTypes.every((t) => t === '[object Arguments]')).toBe(true);
});
