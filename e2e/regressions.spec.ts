import { test, expect } from '@playwright/test';

/**
 * v1.22.1 regressions (timezone locked to Asia/Tokyo in playwright.config):
 * - local-progress date validation rejected every date in JST, wiping
 *   checks / due date / imports on reload.
 * - topic pages regrouped items by category, breaking the curated order
 *   (and disagreeing with the ItemList JSON-LD).
 * - analytics opt-out must stop the beacon entirely.
 */

test.describe('ローカル進捗（JST）', () => {
  test('既存のlocalStorageデータが復旧する（チェック＋予定日）', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'sprout-local-v1',
        JSON.stringify({
          version: 1,
          completed: { 'pregnancy-34': '2026-12-19' },
          dueDate: '2027-03-01',
        }),
      );
    });
    await page.goto('/ja/topics/danger-signs');
    await expect(
      page.locator('#item-pregnancy-34 [data-slot="checkbox"]'),
    ).toHaveAttribute('aria-checked', 'true');
    await page.goto('/ja/settings');
    await expect(page.locator('input[type="date"]')).toHaveValue('2027-03-01');
  });

  test('エクスポートJSONをインポートできる', async ({ page }) => {
    page.on('dialog', (dialog) => dialog.accept());
    await page.goto('/ja/settings');
    await expect(page.getByRole('heading', { name: '設定', exact: true })).toBeVisible();
    await expect(page.locator('figure.journal-photo img').first()).toBeVisible();
    await page.locator('input[type="file"]').setInputFiles({
      name: 'sprout-progress.json',
      mimeType: 'application/json',
      buffer: Buffer.from(
        JSON.stringify({
          app: 'sprout',
          exportedAt: '2026-12-19T00:00:00.000Z',
          version: 1,
          completed: { 'pregnancy-34': '2026-12-19' },
          dueDate: '2027-03-01',
        }),
      ),
    });
    await expect(page.getByText('インポートしました')).toBeVisible();
    await page.reload();
    await expect(page.locator('input[type="date"]')).toHaveValue('2027-03-01');
    await page.goto('/ja/topics/danger-signs');
    await expect(
      page.locator('#item-pregnancy-34 [data-slot="checkbox"]'),
    ).toHaveAttribute('aria-checked', 'true');
  });
});

test.describe('テーマ別ページの順序と首屏', () => {
  test('danger-signsは時系列順で、JSON-LDと一致し、首項が首屏内', async ({ page }) => {
    await page.goto('/ja/topics/danger-signs');
    const articles = page.locator('article[id^="item-"]');
    const ids = await articles.evaluateAll((els) => els.map((el) => el.id));
    // 破水（pregnancy-65）は上位に来る。カテゴリ再編で末尾に落ちない。
    expect(ids.slice(0, 5)).toEqual([
      'item-pregnancy-34',
      'item-pregnancy-30',
      'item-pregnancy-41',
      'item-pregnancy-39',
      'item-pregnancy-65',
    ]);
    expect(ids).toContain('item-pregnancy-67');
    expect(ids).toContain('item-pregnancy-69');

    const domTitles = await articles.evaluateAll((els) =>
      els.map((el) => el.querySelector('h3')?.textContent?.trim()),
    );
    const ld = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .evaluate((el) => JSON.parse(el.textContent ?? '{}'));
    const ldTitles = (ld.itemListElement as { name: string }[]).map((e) => e.name);
    expect(domTitles).toEqual(ldTitles);

    // フィルターと自ページへのCTAは出さない
    await expect(page.locator('input[type="search"]')).toHaveCount(0);
    await expect(page.getByText('危険サイン・受診の目安を先に確認')).toHaveCount(0);

    await expect(page.locator('figure.journal-photo img').first()).toBeVisible();
    await articles.first().scrollIntoViewIfNeeded();
    await expect(articles.first()).toBeVisible();
  });

  test('hospital-bagは編集順を保持する', async ({ page }) => {
    await page.goto('/ja/topics/hospital-bag');
    const ids = await page
      .locator('article[id^="item-"]')
      .evaluateAll((els) => els.map((el) => el.id));
    expect(ids.slice(0, 4)).toEqual([
      'item-pregnancy-50',
      'item-pregnancy-19',
      'item-pregnancy-51',
      'item-pregnancy-52',
    ]);
  });
});

test.describe('アクセス解析オプトアウト', () => {
  test('停止後はbeaconリクエストが飛ばない', async ({ page }) => {
    await page.goto('/ja/settings');
    await page.getByRole('button', { name: '解析を停止する' }).click();
    await expect(page.getByText('現在、アクセス解析は停止中です。')).toBeVisible();

    const beaconRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('/api/analytics/event')) beaconRequests.push(req.url());
    });
    await page.goto('/ja');
    await page.goto('/ja/topics/danger-signs');
    await page.waitForTimeout(800);
    expect(beaconRequests).toEqual([]);
  });
});
