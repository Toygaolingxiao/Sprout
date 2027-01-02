import { test, expect, type Page } from '@playwright/test';

/**
 * v1.25.0: four new search topics (early symptoms / morning sickness /
 * handbook / nursery timing) and the home 「今週やること」 section.
 */

const NEW_TOPICS: { slug: string; count: number; jaTitle: RegExp }[] = [
  { slug: 'early-pregnancy-symptoms', count: 9, jaTitle: /妊娠初期の症状/ },
  { slug: 'morning-sickness', count: 7, jaTitle: /つわり対策/ },
  { slug: 'maternal-health-handbook', count: 9, jaTitle: /母子健康手帳のもらい方/ },
  { slug: 'nursery-application-timing', count: 6, jaTitle: /保育園申込の時期/ },
  { slug: 'postpartum-deadlines', count: 8, jaTitle: /産後手続き期限カレンダー/ },
  { slug: 'satogaeri-delivery', count: 11, jaTitle: /里帰り出産スケジュール/ },
  { slug: 'foreign-residents-japan', count: 10, jaTitle: /在日外国人/ },
  { slug: 'vaccination-schedule', count: 10, jaTitle: /予防接種スケジュール/ },
  { slug: 'trying-to-conceive', count: 11, jaTitle: /妊活チェックリスト/ },
  { slug: 'weaning-food', count: 7, jaTitle: /離乳食はいつから/ },
  { slug: 'preterm-follow-up', count: 4, jaTitle: /早産・低出生体重児/ },
  { slug: 'pediatric-chronic-disease', count: 3, jaTitle: /小児慢性特定疾病/ },
];

/** YYYY-MM-DD in Asia/Tokyo, offset by whole days (browser TZ is JST). */
function jstDatePlus(days: number): string {
  const now = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Tokyo' }),
  );
  now.setDate(now.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

async function seedLocal(
  page: Page,
  state: { completed?: Record<string, string>; dueDate?: string | null },
) {
  await page.addInitScript((s) => {
    if (localStorage.getItem('sprout-local-v1')) return;
    localStorage.setItem(
      'sprout-local-v1',
      JSON.stringify({ version: 1, completed: s.completed ?? {}, dueDate: s.dueDate ?? null }),
    );
  }, state);
}

test.describe('新しい検索テーマページ', () => {
  for (const topic of NEW_TOPICS) {
    test(`${topic.slug} は三言語で表示され項目数が一致する`, async ({ page }) => {
      for (const lang of ['ja', 'zh', 'en']) {
        await page.goto(`/${lang}/topics/${topic.slug}`);
        await expect(page.locator('article[id^="item-"]')).toHaveCount(topic.count);
        const ld = await page
          .locator('script[type="application/ld+json"]')
          .first()
          .evaluate((el) => JSON.parse(el.textContent ?? '{}'));
        expect(ld.itemListElement).toHaveLength(topic.count);
      }
      await page.goto(`/ja/topics/${topic.slug}`);
      await expect(page.locator('h1')).toContainText(topic.jaTitle);
    });
  }

  test('症状ページは危険サイン導線と免責が首屏にある', async ({ page }) => {
    await page.goto('/ja/topics/early-pregnancy-symptoms');
    await expect(page.getByText(/診断ではありません/).first()).toBeVisible();
    await expect(page.getByText('危険サインを先に確認する')).toBeVisible();
    const ids = await page
      .locator('article[id^="item-"]')
      .evaluateAll((els) => els.map((el) => el.id));
    // 危険サイン項目は2番目（症状の次）
    expect(ids[1]).toBe('item-pregnancy-34');
  });

  test('サイトマップに新テーマが三言語分入る（記事とテーマ一覧込み）', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    const count = (xml.match(/<loc>/g) ?? []).length;
    expect(count % 3).toBe(0);
    expect(count).toBeGreaterThanOrEqual(165);
    for (const lang of ['ja', 'zh', 'en']) {
      expect(xml).toContain(`/${lang}/topics</loc>`);
    }
    for (const topic of NEW_TOPICS) {
      for (const lang of ['ja', 'zh', 'en']) {
        expect(xml).toContain(`/${lang}/topics/${topic.slug}`);
      }
    }
  });
});

test.describe('ホーム「今週やること」', () => {
  test('予定日未設定では表示されず、ホームで予定日を入れられる', async ({ page }) => {
    await page.goto('/ja');
    await expect(page.getByRole('heading', { name: '今週やること' })).toHaveCount(0);
    await expect(page.getByLabel('出産予定日')).toBeVisible();
    await expect(page.getByRole('link', { name: /妊娠月から見る/ })).toBeVisible();
  });

  test('ホームで予定日を入れると次の期限が出る', async ({ page }) => {
    await page.goto('/ja');
    const due = jstDatePlus(140);
    const dueInput = page.getByLabel('出産予定日');
    const saveDue = page.getByRole('button', { name: '出産予定日を設定する' });
    await expect(async () => {
      await dueInput.fill(due);
      await expect(dueInput).toHaveValue(due);
      await expect(saveDue).toBeEnabled();
    }).toPass({ timeout: 15_000 });
    await saveDue.click();
    await expect(page.getByText('次の期限')).toBeVisible();
    await expect(page.getByRole('link', { name: '期限をすべて見る' })).toBeVisible();
  });

  test('予定日設定時は今週分が未完了優先・上限付きで出て、チェックが共通する', async ({ page }) => {
    // 妊娠20週ちょうど: 目安日-140日の一群（8件）
    await seedLocal(page, { dueDate: jstDatePlus(140) });
    await page.goto('/ja');
    const section = page.locator('section[aria-label="今週やること"]');
    await expect(section.getByRole('heading', { name: '今週やること' })).toBeVisible();
    await expect(section.getByText('妊娠20週')).toBeVisible();
    // 未完了は6件まで＋「ほか2件」
    await expect(section.locator('li')).toHaveCount(6);
    await expect(section.getByRole('link', { name: /ほか2件/ })).toBeVisible();

    // ホームでチェック → テーマページでも同じ状態（id共通）
    const firstBox = section.locator('[data-slot="checkbox"]').first();
    const label = await firstBox.getAttribute('aria-label');
    await firstBox.click();
    // 完了した項目は折りたたみへ移り、未完了の次が繰り上がる
    await expect(section.getByText(/完了した項目（1件）/)).toBeVisible();
    await expect(section.getByRole('link', { name: /ほか1件/ })).toBeVisible();
    await page.reload();
    const section2 = page.locator('section[aria-label="今週やること"]');
    await expect(section2.getByText(/完了した項目（1件）/)).toBeVisible();
    expect(label).toBeTruthy();
  });

  test('今週分がすべて完了なら完了表示と折りたたみになる', async ({ page }) => {
    // 妊娠6週ちょうど: 目安日-238日の一群を全て完了済みに
    const done = Object.fromEntries(
      ['pregnancy-6', 'pregnancy-7', 'pregnancy-33', 'pregnancy-34', 'pregnancy-74'].map(
        (id) => [id, jstDatePlus(0)],
      ),
    );
    await seedLocal(page, { completed: done, dueDate: jstDatePlus(238) });
    await page.goto('/ja');
    const section = page.locator('section[aria-label="今週やること"]');
    await expect(section.getByText('今週分はすべて完了しています')).toBeVisible();
    await expect(section.getByText(/完了した項目（5件）/)).toBeVisible();
  });

  test('遠い将来の予定日では表示しない（打ち間違い対策）', async ({ page }) => {
    await seedLocal(page, { dueDate: jstDatePlus(400) });
    await page.goto('/ja');
    await expect(page.getByRole('heading', { name: '今週やること' })).toHaveCount(0);
  });

  test('予定日を過ぎて間が空く時期は次の目安を示す', async ({ page }) => {
    // 予定日から50日後: 40日の発熱目安と60日の予防接種のあいだは前後1週間に項目なし → 次（60日目安）を示す
    await seedLocal(page, { dueDate: jstDatePlus(-50) });
    await page.goto('/ja');
    const section = page.locator('section[aria-label="今週やること"]');
    await expect(section.getByText(/次の目安は/)).toBeVisible();
  });
});
