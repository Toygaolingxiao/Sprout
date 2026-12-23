import { test, expect } from '@playwright/test';

test.describe('公開前の公開面', () => {
  test('特定商取引法のページが表示される', async ({ page }) => {
    await page.goto('/tokusho');
    await expect(page).toHaveURL(/\/ja\/tokusho$/);
    await expect(page.locator('h1')).toContainText('特定商取引法に基づく表記');
    await expect(page.getByText('有料プラン・有料コンテンツ等の販売を行っていません')).toBeVisible();
  });

  test('ランディングページから特商法ページへ進める', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: '特定商取引法に基づく表記' }).click();
    await expect(page).toHaveURL(/\/ja\/tokusho$/);
    await expect(page.locator('h1')).toContainText('特定商取引法');
  });

  test('旧APIは削除済み、healthは静的OK', async ({ request }) => {
    const seed = await request.post('/api/seed');
    expect(seed.status()).toBe(404);
    const health = await request.get('/api/health');
    expect(health.status()).toBe(200);
    const body = await health.json();
    expect(body.mode).toBe('content-first');
    expect(body.templates).toBe(181);
    expect(body.version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test('オフライン用の静的ファイルを取得できる', async ({ request }) => {
    const offline = await request.get('/offline.html');
    expect(offline.status()).toBe(200);
    expect(await offline.text()).toContain('オフラインです');

    const worker = await request.get('/sw.js');
    expect(worker.status()).toBe(200);
    expect(worker.headers()['content-type']).toContain('javascript');
  });
});
