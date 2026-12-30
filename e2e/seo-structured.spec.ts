import { test, expect, type Page } from '@playwright/test';

/**
 * Technical SEO batch: visible breadcrumbs + BreadcrumbList JSON-LD,
 * FAQ pilot (visible text mirrors FAQPage), curated related-topic links.
 */

interface JsonLd {
  '@type': string;
  itemListElement?: { item: string }[];
  numberOfItems?: number;
  mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
}

async function jsonLdByType(page: Page): Promise<Record<string, JsonLd>> {
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? '{}')));
  return Object.fromEntries((blocks as JsonLd[]).map((b) => [b['@type'], b]));
}

test.describe('パンくずと構造化データ', () => {
  test('テーマページ: 可見パンくずと BreadcrumbList が一致する', async ({ page }) => {
    await page.goto('/ja/topics/postpartum-deadlines');
    const crumbs = page.getByRole('navigation', { name: 'パンくずリスト' });
    await expect(crumbs).toBeVisible();
    await expect(crumbs.getByRole('link', { name: 'ホーム' })).toHaveAttribute('href', '/ja');
    await expect(crumbs.locator('[aria-current="page"]')).toContainText('産後手続き期限カレンダー');
    const ld = await jsonLdByType(page);
    expect(ld.BreadcrumbList.itemListElement).toHaveLength(3);
    expect(ld.BreadcrumbList.itemListElement?.[2].item).toContain('/ja/topics/postpartum-deadlines');
    expect(ld.ItemList.numberOfItems).toBe(8);
  });

  test('FAQ 试点ページ: 可見テキストと FAQPage が一致する（三言語）', async ({ page }) => {
    for (const lang of ['ja', 'zh', 'en']) {
      await page.goto(`/${lang}/topics/foreign-residents-japan`);
      const ld = await jsonLdByType(page);
      expect(ld.FAQPage.mainEntity?.length).toBeGreaterThanOrEqual(3);
      for (const e of ld.FAQPage.mainEntity ?? []) {
        await expect(page.getByRole('heading', { name: e.name })).toBeVisible();
        await expect(page.getByText(e.acceptedAnswer.text)).toBeVisible();
      }
    }
  });

  test('FAQ 非试点ページには FAQPage がない', async ({ page }) => {
    await page.goto('/ja/topics/hospital-bag');
    const ld = await jsonLdByType(page);
    expect(ld.FAQPage).toBeUndefined();
    expect(ld.BreadcrumbList).toBeTruthy();
  });

  test('関連テーマは精選5件で全量リストではない', async ({ page }) => {
    await page.goto('/ja/topics/morning-sickness');
    const nav = page.getByRole('navigation', { name: '関連するテーマ別ガイド' });
    await expect(nav.getByRole('link')).toHaveCount(5);
    await expect(nav.getByRole('link', { name: /妊娠初期の症状/ })).toBeVisible();
    await expect(nav.getByRole('link', { name: /母子健康手帳のもらい方/ })).toBeVisible();
  });

  test('月別・ステージページにもパンくずと関連テーマがある', async ({ page }) => {
    await page.goto('/zh/months/pregnancy-8');
    await expect(page.getByRole('navigation', { name: '面包屑导航' })).toBeVisible();
    const related = page.getByRole('navigation', { name: '相关专题指南' });
    await expect(related.getByRole('link')).toHaveCount(5);
    await expect(related.getByRole('link', { name: /住院包清单/ })).toBeVisible();

    await page.goto('/en/checklists/pregnancy');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
    const ld = await jsonLdByType(page);
    expect(ld.BreadcrumbList.itemListElement).toHaveLength(3);
  });
});
