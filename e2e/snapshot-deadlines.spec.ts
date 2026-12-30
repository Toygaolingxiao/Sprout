import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

/**
 * v1.23.0: progress snapshot share links + hard-deadline .ics export.
 * Timezone is locked to Asia/Tokyo in playwright.config.ts — deadline dates
 * must be identical there (pure date-component arithmetic).
 */

async function seedProgress(
  page: import('@playwright/test').Page,
  completed: Record<string, string>,
  dueDate: string | null,
) {
  await page.addInitScript(
    ([completedArg, dueDateArg]) => {
      localStorage.setItem(
        'sprout-local-v1',
        JSON.stringify({ version: 1, completed: completedArg, dueDate: dueDateArg }),
      );
    },
    [completed, dueDate] as const,
  );
}

test.describe('進捗スナップショット共有', () => {
  test('リンク生成→読み取り専用表示→確認して取り込む（自分の進捗は消えない）', async ({
    page,
    context,
    browser,
  }) => {
    await seedProgress(
      page,
      { 'pregnancy-34': '2026-12-19', 'postpartum-1': '2026-12-19' },
      '2027-03-01',
    );
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/ja/checklists');
    await expect(page.getByText('パートナーに進捗を共有')).toBeVisible();
    // Default: due date NOT included.
    await page.getByRole('button', { name: '共有リンクをコピー' }).click();
    await expect(page.getByText('コピーしました')).toBeVisible();
    const url = await page.evaluate(() => navigator.clipboard.readText());
    expect(url).toContain('/ja/snapshot#s=');
    expect(url.length).toBeLessThan(120);

    // Partner device: separate context (own localStorage), different progress.
    const partnerContext = await browser.newContext({ timezoneId: 'Asia/Tokyo' });
    const partner = await partnerContext.newPage();
    await partner.addInitScript(() => {
      localStorage.setItem(
        'sprout-local-v1',
        JSON.stringify({
          version: 1,
          completed: { 'childcare-1': '2026-12-18' },
          dueDate: '2027-04-01',
        }),
      );
    });
    await partner.goto(url);
    await expect(partner.getByRole('heading', { name: '共有された進捗' })).toBeVisible();
    await expect(partner.getByText('読み取り専用')).toBeVisible();
    await expect(partner.getByText('残り 179')).toBeVisible();
    // No due date in the snapshot (not opted in).
    await expect(partner.getByText(/出産予定日：/)).toHaveCount(0);
    // Opening must not write local progress.
    const before = await partner.evaluate(() => localStorage.getItem('sprout-local-v1'));
    expect(JSON.parse(before ?? '{}').completed).toEqual({ 'childcare-1': '2026-12-18' });

    // Import requires the confirm step, then merges as a union.
    await partner.getByRole('button', { name: '自分の進捗に取り込む' }).click();
    await expect(partner.getByText('取り込む前に確認してください')).toBeVisible();
    await partner.getByRole('button', { name: '取り込む', exact: true }).click();
    await expect(partner.getByText('2件を取り込みました')).toBeVisible();
    const after = await partner.evaluate(() => localStorage.getItem('sprout-local-v1'));
    const parsed = JSON.parse(after ?? '{}');
    expect(Object.keys(parsed.completed).sort()).toEqual([
      'childcare-1',
      'postpartum-1',
      'pregnancy-34',
    ]);
    // Partner's own due date untouched.
    expect(parsed.dueDate).toBe('2027-04-01');
  });

  test('予定日を含める場合だけ予定日が入り、取り込み時に選べる', async ({ page, context, browser }) => {
    await seedProgress(page, { 'pregnancy-34': '2026-12-19' }, '2027-03-01');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/ja/checklists');
    await page.getByText('出産予定日もリンクに含める').click();
    await page.getByRole('button', { name: '共有リンクをコピー' }).click();
    await expect(page.getByText('コピーしました')).toBeVisible();
    const url = await page.evaluate(() => navigator.clipboard.readText());

    const partnerContext = await browser.newContext({ timezoneId: 'Asia/Tokyo' });
    const partner = await partnerContext.newPage();
    await partner.goto(url);
    await expect(partner.getByText('出産予定日：2027-03-01')).toBeVisible();
    await partner.getByRole('button', { name: '自分の進捗に取り込む' }).click();
    // No local due date yet: the checkbox defaults to applying it.
    await partner.getByRole('button', { name: '取り込む', exact: true }).click();
    await expect(partner.getByText('1件を取り込みました')).toBeVisible();
    const after = await partner.evaluate(() => localStorage.getItem('sprout-local-v1'));
    expect(JSON.parse(after ?? '{}').dueDate).toBe('2027-03-01');
  });

  test('壊れたリンク・空リンクはエラー表示で、進捗を書き換えない', async ({ page }) => {
    await seedProgress(page, { 'childcare-1': '2026-12-18' }, null);
    await page.goto('/ja/snapshot#s=garbage!!!');
    await expect(page.getByText(/読み取れませんでした/)).toBeVisible();
    await page.goto('/ja/snapshot');
    await expect(page.getByText(/進捗データが含まれていません/)).toBeVisible();
    const after = await page.evaluate(() => localStorage.getItem('sprout-local-v1'));
    expect(JSON.parse(after ?? '{}').completed).toEqual({ 'childcare-1': '2026-12-18' });
  });

  test('zh/enでもスナップショット画面が表示される', async ({ page }) => {
    await seedProgress(page, { 'pregnancy-34': '2026-12-19' }, null);
    await page.goto('/zh/checklists');
    await expect(page.getByText('把进度分享给伴侣')).toBeVisible();
    await page.goto('/en/checklists');
    await expect(page.getByText('Share progress with your partner')).toBeVisible();
  });
});

test.describe('期限カレンダー書き出し', () => {
  test('予定日2027-03-01の期限日付と.ics内容（JST）', async ({ page }) => {
    await seedProgress(page, {}, '2027-03-01');
    await page.goto('/ja/checklists');
    await expect(page.getByText('期限をカレンダーに入れる')).toBeVisible();
    // 出生届: birth day inclusive 14 days -> due+13. 児童手当: due+15.
    await expect(page.getByText('2027-03-14')).toBeVisible();
    await expect(page.getByText('2027-03-16')).toBeVisible();
    await expect(page.getByText('2027-02-07')).toBeVisible(); // RS 36w6d
    await expect(page.getByText('2027-06-13')).toBeVisible(); // ロタ 14w6d

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /選択した8件をまとめて書き出す/ }).click(),
    ]);
    expect(download.suggestedFilename()).toBe('sprout-deadlines.ics');
    const path = await download.path();
    const ics = readFileSync(path ?? '', 'utf8');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(8);
    // All-day floating dates, no timezone suffix.
    expect(ics).toContain('DTSTART;VALUE=DATE:20270314');
    expect(ics).toContain('DTEND;VALUE=DATE:20270315');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270316');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270207');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270613');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270330'); // 在留資格取得: birth day inclusive, due+29
    expect(ics).toContain('DTSTART;VALUE=DATE:20290103'); // 妊婦支援給付金2回目: (due-56d)+2y-1d
    expect(ics).toContain('DTSTART;VALUE=DATE:20290301'); // 一時金差額: due+2y (時効は翌日起算・2年後の前日満了)
    // Reminders: 7 days before at 09:00 local = -P6DT15H from midnight.
    expect(ics).toContain('TRIGGER:-P6DT15H');
    expect(ics).toContain('TRIGGER:PT9H'); // day-of 09:00 (health insurance)
    expect(ics).not.toMatch(/DTSTART;VALUE=DATE:\d{8}T/);
    // CRLF endings, folded lines within 75 octets.
    expect(ics).not.toMatch(/[^\r]\n/);
    for (const line of ics.split('\r\n')) {
      expect(Buffer.byteLength(line, 'utf8')).toBeLessThanOrEqual(75);
    }
  });

  test('予定日なしでは設定への案内が出る', async ({ page }) => {
    await seedProgress(page, {}, null);
    await page.goto('/ja/checklists');
    await expect(page.getByText(/出産予定日を設定すると、期限の日付が表示され/)).toBeVisible();
  });

  test('単条書き出し', async ({ page }) => {
    await seedProgress(page, {}, '2027-03-01');
    await page.goto('/ja/checklists');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page
        .getByRole('button', { name: /この期限を書き出す.*出生届/ })
        .click(),
    ]);
    expect(download.suggestedFilename()).toBe('sprout-deadline-postpartum-1.ics');
    const ics = readFileSync((await download.path()) ?? '', 'utf8');
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(ics).toContain('DTSTART;VALUE=DATE:20270314');
  });

  test('項目ページに期限チップが出る（目安日と別表示）', async ({ page }) => {
    await seedProgress(page, {}, '2027-03-01');
    await page.goto('/ja/checklists/postpartum#item-postpartum-1');
    const card = page.locator('#item-postpartum-1');
    await expect(card.getByText(/目安日: 2027-03-04/)).toBeVisible();
    await expect(card.getByText(/期限 2027-03-14/)).toBeVisible();
  });
});
