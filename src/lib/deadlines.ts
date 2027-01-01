import { addDaysToDate, addYearsToDate, isValidDateString } from '@/lib/item-utils';
import type { Locale } from '@/lib/i18n';

/**
 * Hard deadlines that can be computed from the due date alone.
 *
 * `days_offset` on templates is a 目安日 (suggested timing), NOT a deadline
 * — e.g. 出生届 has offset +3 but the legal limit is 14 days including the
 * birth day. So deadlines are curated here, each with its basis stated in
 * the item's own content. Anything whose date depends on the municipality,
 * the employer, or a chosen start date is deliberately excluded (the UI
 * lists the exclusions and why).
 *
 * All dates are computed from the due date as a stand-in for the birth
 * date; the UI and the .ics description say plainly that real deadlines
 * run from the actual birth date and shift if birth differs.
 */
export interface DeadlineDef {
  itemId: string;
  /** Deadline date from due date (YYYY-MM-DD). */
  dateForDueDate: (dueDate: string) => string;
  /** Reminder lead times in days before the deadline (09:00 local). */
  reminderLeadDays: readonly number[];
  /** Short event label per locale (more specific than the item title). */
  label: Record<Locale, string>;
  /** Why this date — the rule, in one or two sentences. */
  basis: Record<Locale, string>;
}

export const DEADLINES: readonly DeadlineDef[] = [
  {
    itemId: 'pregnancy-54',
    // 妊娠36週6日 = 40週0日（予定日）の22日前
    dateForDueDate: (due) => addDaysToDate(due, -22),
    reminderLeadDays: [14, 3],
    label: {
      ja: 'RSウイルス母子免疫ワクチン接種期限（妊娠36週6日まで）',
      zh: 'RSV（RS病毒）母体免疫疫苗接种期限（不晚于妊娠36周6天（含当日））',
      en: 'RSV maternal vaccine deadline (by 36w6d of pregnancy)',
    },
    basis: {
      ja: '定期接種の対象は妊娠28週0日から36週6日まで。36週6日を過ぎると接種できません。',
      zh: '定期接种对象是怀孕28周0天到36周6天，过了36周6天就不能打。',
      en: 'Routine vaccination covers 28w0d to 36w6d of pregnancy; after 36w6d it is no longer available.',
    },
  },
  {
    itemId: 'postpartum-2',
    // 被扶養者（異動）届は事実発生から5日以内。国保は14日以内だが、
    // 早い方に合わせておけばどちらの保険でも遅れない。
    dateForDueDate: (due) => addDaysToDate(due, 5),
    reminderLeadDays: [2, 0],
    label: {
      ja: '赤ちゃんの健康保険加入（被扶養者届・出生から5日以内）',
      zh: '宝宝加入健康保险（被扶养者申报·出生后5天内）',
      en: "Add baby to health insurance (dependent filing, within 5 days of birth)",
    },
    basis: {
      ja: '健康保険の被扶養者（異動）届は、協会けんぽでは原則、出生から5日以内です。健康保険組合の期限は勤務先に確認してください。国民健康保険の加入届は14日以内です。早い方の日付で登録しています。',
      zh: '健康保险的被扶养者（异动）申报，协会健保原则上是出生后5天内。健康保险组合的期限向单位确认。国民健康保险的加入申报是14天内。这里按较早的日期登记。',
      en: 'For Kyokai Kenpo, the health-insurance dependent filing is due within 5 days of birth. Confirm a health-insurance society deadline with the employer. National Health Insurance allows 14 days. This uses the earlier date.',
    },
  },
  {
    itemId: 'postpartum-1',
    // 出生日を含めて14日以内 → 出生日+13日
    dateForDueDate: (due) => addDaysToDate(due, 13),
    reminderLeadDays: [7, 2],
    label: {
      ja: '出生届の提出期限（出生日を含めて14日以内）',
      zh: '出生申报提交期限（含出生日在内14天内）',
      en: 'Birth registration deadline (within 14 days including birth day)',
    },
    basis: {
      ja: '出生届は出生日を含めて14日以内が期限で、正当な理由なく遅れると、5万円以下の過料の対象になる場合があります。期限を過ぎても届出は受理されます。',
      zh: '出生申报要在含出生日一共14天内办。没有正当理由而交晚了，可能会被处以5万日元以下的过料（非刑事处罚）。逾期后申报仍会被受理。',
      en: 'The birth registration must be filed within 14 days including the day of birth; filing late without a valid reason can lead to a non-criminal penalty of up to ¥50,000. A late filing is still accepted.',
    },
  },
  {
    itemId: 'postpartum-4',
    // 出生翌日から15日以内 → 出生日+15日
    dateForDueDate: (due) => addDaysToDate(due, 15),
    reminderLeadDays: [7, 2],
    label: {
      ja: '児童手当の申請期限（出生翌日から15日以内）',
      zh: '儿童津贴申请期限（出生次日起15天内）',
      en: 'Child allowance application deadline (within 15 days from day after birth)',
    },
    basis: {
      ja: '児童手当は出生翌日から15日以内の申請が原則です（月末出生には特例があります）。遅れた月の分は原則受け取れません。',
      zh: '儿童津贴一般要在出生第二天起15天内申请（月末出生有特例）。晚交的月份一般不补发。',
      en: 'Apply within 15 days from the day after birth (a month-end exception exists). Months claimed late are generally not paid.',
    },
  },
  {
    itemId: 'postpartum-31',
    // 出生日から30日以内 → 出生日+29日（例: 3月1日生まれなら3月30日）
    dateForDueDate: (due) => addDaysToDate(due, 29),
    reminderLeadDays: [14, 3],
    label: {
      ja: '赤ちゃんの在留資格取得申請期限（外国籍・出生日から30日以内）',
      zh: '宝宝在留资格取得申请期限（外国籍·出生日起30天内）',
      en: "Baby's status of residence application deadline (foreign nationals, within 30 days of the birth day)",
    },
    basis: {
      ja: '外国籍の子が出生後60日を超えて日本に滞在する場合は、出生日から30日以内に在留資格取得許可申請が必要です。出生日を1日目に数えるかは条文に書かれていないため、数え方は入管に確認してください。カレンダーは早めの日付を登録しています。該当しない家庭は対象外です。',
      zh: '外国籍宝宝出生后在日本停留超过60天时，要在出生日起30天内申请在留资格取得许可。出生日算不算第1天，条文没有写明，怎么数问入管。日历按较早的日期登记。不适用的家庭不用办这项。',
      en: 'A foreign-national child staying in Japan beyond 60 days after birth needs the status-of-residence application within 30 days of the birth day. The statute does not say whether the birth day is day 1, so confirm the count with immigration. This calendar uses the earlier date. Not applicable to other families.',
    },
  },
  {
    itemId: 'childcare-1',
    // ロタウイルス初回は生後14週6日まで = 出生日+104日
    dateForDueDate: (due) => addDaysToDate(due, 104),
    reminderLeadDays: [14, 3],
    label: {
      ja: 'ロタウイルスワクチン初回接種期限（生後14週6日まで）',
      zh: '轮状病毒疫苗首次接种期限（不晚于出生后14周6天（含当日））',
      en: 'Rotavirus first dose deadline (by 14 weeks 6 days old)',
    },
    basis: {
      ja: 'ロタウイルスワクチンの初回の標準的な接種期間は生後14週6日まで。過ぎると定期接種の対象外になるため最優先で予約し、15週0日以降は医師に相談してください。',
      zh: '轮状病毒第一剂的标准接种期最晚到出生后14周6天（含当天）。过了这个期限就不属于定期接种，要优先预约；15周0天以后问医生。',
      en: 'The standard period for the first rotavirus dose is by 14 weeks 6 days of age. After that it is outside the routine schedule; ask a doctor about a first dose from 15 weeks 0 days.',
    },
  },
  {
    itemId: 'postpartum-24',
    // 申請開始日=出産予定日の8週間前、申請期限はその日の2年後の前日まで
    dateForDueDate: (due) => addDaysToDate(addYearsToDate(addDaysToDate(due, -56), 2), -1),
    reminderLeadDays: [30, 7],
    label: {
      ja: '妊婦のための支援給付（2回目・胎児1人5万円）の申請期限',
      zh: '孕妇支援给付（第2次·每个胎儿5万日元）申请期限',
      en: 'Second pregnancy support payment (¥50,000 per fetus) deadline',
    },
    basis: {
      ja: '2回目は出産予定日の8週間前から申請でき、申請期限は出産予定日の8週間前の日から2年以内です。',
      zh: '第二次可以从预产期前8周起申请，期限是预产期前8周之日起2年内。',
      en: 'The second payment can be claimed from 8 weeks before the due date, within 2 years of that start date.',
    },
  },
  {
    itemId: 'postpartum-5',
    // 時効は出産日の翌日から起算し2年後の前日に満了＝出産日の2年後の同日（差額がある場合のみ）
    dateForDueDate: (due) => addYearsToDate(due, 2),
    reminderLeadDays: [30, 7],
    label: {
      ja: '出産育児一時金の差額申請期限（該当する場合のみ）',
      zh: '生育育儿一次性补助（出産育児一時金）差额申请期限（仅限符合条件者）',
      en: 'Childbirth and childcare lump-sum difference claim deadline (only if applicable)',
    },
    basis: {
      ja: '出産費用が一時金より少なかった場合だけ差額を請求できます。期限は出産日の翌日から2年以内です。',
      zh: '只有分娩费用低于生育育儿一次性补助时，才能申请差额，期限是生完第二天起2年内。',
      en: 'Only claimable if birth costs were below the lump sum. The deadline is 2 years from the day after birth.',
    },
  },
];

export const DEADLINE_BY_ITEM_ID = new Map(DEADLINES.map((d) => [d.itemId, d]));

export interface DeadlineEvent {
  def: DeadlineDef;
  /** YYYY-MM-DD */
  date: string;
}

/** All deadline events for a due date, sorted by date. [] if due date invalid. */
export function deadlineEvents(dueDate: string | null): DeadlineEvent[] {
  if (!dueDate || !isValidDateString(dueDate)) return [];
  return DEADLINES.map((def) => ({ def, date: def.dateForDueDate(dueDate) }))
    .filter((e) => e.date !== '')
    .sort((a, b) => a.date.localeCompare(b.date));
}

/* ------------------------------------------------------------------ */
/* .ics generation (all-day floating dates, no timezone conversion)   */
/* ------------------------------------------------------------------ */

function escapeIcsText(text: string): string {
  return text
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll('\r\n', '\\n')
    .replaceAll('\n', '\\n');
}

/** Fold a content line to ≤75 octets per RFC 5545, UTF-8 aware. */
function foldLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = '';
  let currentBytes = 0;
  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    // Continuation lines start with one space, so their budget is 74.
    const budget = parts.length === 0 ? 75 : 74;
    if (currentBytes + charBytes > budget) {
      parts.push(current);
      current = char;
      currentBytes = charBytes;
    } else {
      current += char;
      currentBytes += charBytes;
    }
  }
  if (current) parts.push(current);
  return parts.join('\r\n ');
}

/**
 * Alarm trigger for "leadDays before, at 09:00 local" on an all-day event.
 * DTSTART is floating midnight, so 09:00 the day before is -PT15H,
 * 09:00 on the day itself is +PT9H, etc. Floating (no Z) keeps the
 * reminder at 09:00 in whatever timezone the calendar is viewed in.
 */
function alarmTrigger(leadDays: number): string {
  const hoursBeforeMidnight = leadDays * 24 - 9;
  if (hoursBeforeMidnight <= 0) return `PT${-hoursBeforeMidnight}H`;
  const days = Math.floor(hoursBeforeMidnight / 24);
  const hours = hoursBeforeMidnight % 24;
  return days > 0 ? `-P${days}DT${hours}H` : `-PT${hours}H`;
}

function compactDate(dateStr: string): string {
  return dateStr.replaceAll('-', '');
}

export interface IcsEventInput {
  event: DeadlineEvent;
  locale: Locale;
  /** Absolute URL of the checklist item, included in the description. */
  itemUrl: string;
  /** Localized caveat: dates assume birth on the due date. */
  caveat: string;
}

/** Build a VCALENDAR string (CRLF line endings) for the given events. */
export function buildIcs(inputs: readonly IcsEventInput[], now: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const dtstamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sprout//Deadlines//JA',
    'CALSCALE:GREGORIAN',
  ];

  for (const { event, locale, itemUrl, caveat } of inputs) {
    const { def, date } = event;
    lines.push(
      'BEGIN:VEVENT',
      // Stable per item+date so re-importing an updated file can dedupe.
      `UID:sprout-deadline-${def.itemId}-${compactDate(date)}@sprout.sommeatlas.com`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${compactDate(date)}`,
      `DTEND;VALUE=DATE:${compactDate(addDaysToDate(date, 1))}`,
      `SUMMARY:${escapeIcsText(def.label[locale])}`,
      `DESCRIPTION:${escapeIcsText(`${def.basis[locale]}\n${caveat}\n${itemUrl}`)}`,
      `URL:${itemUrl}`,
    );
    for (const lead of def.reminderLeadDays) {
      lines.push(
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeIcsText(def.label[locale])}`,
        `TRIGGER:${alarmTrigger(lead)}`,
        'END:VALARM',
      );
    }
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

/** Trigger a browser download of an .ics file. Client-only. */
export function downloadIcs(filename: string, icsText: string): void {
  const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
