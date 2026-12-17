import { CHECKLIST_TEMPLATES, type TemplateItem } from '@/data/seed/templates';
import type { LifeStage } from '@/types';

/**
 * Content-first grouping logic.
 *
 * Month口径 (grill-yourself で検証済み):
 * - 出産予定日 = 妊娠40週0日 = 最終月経から280日。妊娠週数(日) = 280 + days_offset。
 * - 妊娠Nヶ月 = (N-1)*28日 〜 N*28-1日（1ヶ月=0〜3週、2ヶ月=4〜7週、…、10ヶ月=36〜39週）。
 *   既存の月別買い物テンプレート（妊娠3ヶ月=-210=10週、妊娠8ヶ月=-70=30週 等）と一致する。
 * - 妊娠1ヶ月（0〜3週）は気づく前の期間で該当テンプレートが0件のため、
 *   空ページを作らず「妊娠1〜2ヶ月」として1ページにまとめる（slug は pregnancy-1）。
 * - 産後1ヶ月 = 出産日〜30日。31日以降と days_offset=null（妊活など時期指定なし）は
 *   月別ページには入れず、ステージページで全件をカバーする。
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sprout-rose.vercel.app'
).replace(/\/$/, '');

export interface MonthDef {
  slug: string;
  /** Japanese label used for SEO metadata / SSR. UI label comes from i18n keys. */
  labelJa: string;
  weeksJa: string;
  weeksZh: string;
  weeksEn: string;
  introJa: string;
  introZh: string;
  introEn: string;
}

export const MONTHS: MonthDef[] = [
  {
    slug: 'pregnancy-1',
    labelJa: '妊娠1〜2ヶ月',
    weeksJa: '0〜7週',
    weeksZh: '0〜7周',
    weeksEn: 'Weeks 0–7',
    introJa:
      '妊娠1ヶ月（0〜3週）はまだ気づかないことが多い時期です。検査薬が陽性になったら産婦人科を予約し、つわり対策と危険サインを先に押さえましょう。',
    introZh: '怀孕1个月（0〜3周）时很多人还没察觉。验孕阳性后尽快预约妇产科，并先了解孕吐对策与危险信号。',
    introEn: "Many people don't notice month 1 (weeks 0–3) yet. Once a test is positive, book an OB/GYN visit and learn the morning-sickness tips and danger signs first.",
  },
  {
    slug: 'pregnancy-3',
    labelJa: '妊娠3ヶ月',
    weeksJa: '8〜11週',
    weeksZh: '8〜11周',
    weeksEn: 'Weeks 8–11',
    introJa: '母子手帳の受け取りと妊婦健診の開始が中心。つわりのピークとも重なるので、無理のない過ごし方を二人で決めましょう。',
    introZh: '以领取母子健康手册、开始产检为中心。这也是孕吐高峰期，和伴侣商量好不勉强的过法。',
    introEn: "Centered on getting the maternal health handbook and starting prenatal checkups. Morning sickness peaks now, so agree on a pace that doesn't overdo it.",
  },
  {
    slug: 'pregnancy-4',
    labelJa: '妊娠4ヶ月',
    weeksJa: '12〜15週',
    weeksZh: '12〜15周',
    weeksEn: 'Weeks 12–15',
    introJa: '出産する病院を決め、出生前検査について話し合う時期。体調が落ち着いてきたら今後の手続きとお金の見通しも確認を。',
    introZh: '决定分娩医院、商量产前筛查的时期。身体稳定后也确认后续手续与费用安排。',
    introEn: "Time to choose a delivery hospital and discuss prenatal screening. Once you feel steadier, check the paperwork and money outlook too.",
  },
  {
    slug: 'pregnancy-5',
    labelJa: '妊娠5ヶ月',
    weeksJa: '16〜19週',
    weeksZh: '16〜19周',
    weeksEn: 'Weeks 16–19',
    introJa: '安定期に入り、職場への報告や産休手続きを進める時期。安産祈願と大物の下見もこの頃から。',
    introZh: '进入安定期，推进向职场报告与产假手续。安产祈愿和大件用品的考察也从这时开始。',
    introEn: "The stable period begins: tell your workplace and start maternity-leave paperwork. Safe-delivery prayers and scouting big items start around now.",
  },
  {
    slug: 'pregnancy-6',
    labelJa: '妊娠6ヶ月',
    weeksJa: '20〜23週',
    weeksZh: '20〜23周',
    weeksEn: 'Weeks 20–23',
    introJa: '胎動を感じ始める時期。大物を揃え始め、マタニティ歯科健診や貧血・便秘対策も忘れずに。',
    introZh: '开始感受到胎动。陆续备齐大件用品，别忘了孕期牙科检查与贫血、便秘对策。',
    introEn: "You'll start feeling fetal movement. Begin gathering big items, and don't forget the maternity dental checkup and anemia/constipation care.",
  },
  {
    slug: 'pregnancy-7',
    labelJa: '妊娠7ヶ月',
    weeksJa: '24〜27週',
    weeksZh: '24〜27周',
    weeksEn: 'Weeks 24–27',
    introJa: '妊娠糖尿病スクリーニング（24〜28週頃）の時期。新生児用品は少量ずつ、出産育児一時金などの制度確認も。',
    introZh: '妊娠糖尿病筛查（约24〜28周）的时期。新生儿用品少量备齐，也确认分娩育儿补助等制度。',
    introEn: "Gestational diabetes screening time (around weeks 24–28). Buy newborn items in small amounts and confirm benefits like the childbirth lump sum.",
  },
  {
    slug: 'pregnancy-8',
    labelJa: '妊娠8ヶ月',
    weeksJa: '28〜31週',
    weeksZh: '28〜31周',
    weeksEn: 'Weeks 28–31',
    introJa: '入院バッグを完成させ、両親学級に参加する時期。高額療養費制度の確認も済ませておきましょう。',
    introZh: '完成住院包、参加双亲课堂的时期。高额疗养费制度也一并确认好。',
    introEn: "Finish the hospital bag and attend a parents' class. Confirm the high-cost medical expense system as well.",
  },
  {
    slug: 'pregnancy-9',
    labelJa: '妊娠9ヶ月',
    weeksJa: '32〜35週',
    weeksZh: '32〜35周',
    weeksEn: 'Weeks 32–35',
    introJa: 'ベビー用品の設置練習と備蓄、産後の分担決めが中心。名前の候補も絞っていきましょう。',
    introZh: '以婴儿用品的安装练习、储备物资和产后分工为中心。名字候选也逐步缩小范围。',
    introEn: "Practice setting up baby gear, stock up, and decide postpartum roles. Narrow down name candidates too.",
  },
  {
    slug: 'pregnancy-10',
    labelJa: '妊娠10ヶ月',
    weeksJa: '36〜39週',
    weeksZh: '36〜39周',
    weeksEn: 'Weeks 36–39',
    introJa: 'いよいよ臨月。陣痛・破水時の対応と連絡先を確認し、買い足しは不足分だけに絞りましょう。',
    introZh: '临产在即。确认阵痛、破水时的应对与联系方式，补购只补不足的部分。',
    introEn: "Almost there. Confirm what to do when contractions or water-breaking start, and only top up what's missing.",
  },
  {
    slug: 'postpartum-1',
    labelJa: '産後1ヶ月',
    weeksJa: '出産〜生後30日',
    weeksZh: '分娩〜出生后30天',
    weeksEn: 'Birth to day 30',
    introJa: '出生届（14日以内）・児童手当（15日以内）など期限のある手続きが集中する時期。母体の回復と授乳リズムの確立も最優先です。',
    introZh: '出生申报（14天内）、儿童津贴（15天内）等有期限的手续集中的时期。母体恢复与建立哺乳节奏同样优先。',
    introEn: "Deadline paperwork clusters here: birth registration (14 days) and child allowance (15 days). Recovery and establishing feeding rhythm come first too.",
  },
];

export const MONTH_MAP = Object.fromEntries(MONTHS.map((m) => [m.slug, m])) as Record<
  string,
  MonthDef
>;

/** Which month page (slug) a template belongs to, or null if it has no month page. */
export function monthSlugForOffset(daysOffset: number | null | undefined): string | null {
  if (daysOffset === null || daysOffset === undefined) return null;
  if (daysOffset < 0) {
    const gestationalDays = 280 + daysOffset;
    const month = Math.min(10, Math.max(1, Math.floor(gestationalDays / 28) + 1));
    // 妊娠1ヶ月は該当0件のため1〜2ヶ月を pregnancy-1 に集約
    return month <= 2 ? 'pregnancy-1' : `pregnancy-${month}`;
  }
  if (daysOffset <= 30) return 'postpartum-1';
  return null;
}

export function templatesForMonth(slug: string): TemplateItem[] {
  return CHECKLIST_TEMPLATES.filter((t) => monthSlugForOffset(t.days_offset) === slug).sort(
    (a, b) => (a.days_offset ?? 0) - (b.days_offset ?? 0) || a.sort_order - b.sort_order,
  );
}

export function templatesForStage(stageId: LifeStage): TemplateItem[] {
  return CHECKLIST_TEMPLATES.filter((t) => t.stage_id === stageId).sort(
    (a, b) => a.sort_order - b.sort_order,
  );
}

export type TopicSlug = 'danger-signs' | 'procedures-money' | 'shopping';

export interface TopicDef {
  slug: TopicSlug;
  labelJa: string;
  introJa: string;
  introZh: string;
  introEn: string;
  keywordsJa: string[];
}

/**
 * 危険サインはカテゴリでは拾えない（health/other に分散）ため明示リストで管理する。
 * 追加時はここに id を足すこと（対帳スクリプトが存在チェックする）。
 */
export const DANGER_SIGN_IDS = [
  'pregnancy-34', // 危険サインを知る：すぐ産院へ連絡、重症は119
  'pregnancy-30', // 検査薬陽性後、強い腹痛・出血・めまいは待たずに受診（子宮外妊娠の赤信号）
  'pregnancy-41', // 妊娠中の気持ちの変化（自傷念慮は119）
  'pregnancy-39', // 陣痛・破水が来たときの対応
  'pregnancy-36', // 胎動のパターン
  'pregnancy-6', // つわり（脱水・妊娠悪阻の受診目安）
  'pregnancy-9', // 妊娠糖尿病・妊娠高血圧症候群
  'pregnancy-33', // 妊娠中の薬の飲み方
  'postpartum-12', // 産後うつのサイン
  'postpartum-19', // 産後うつのセルフチェック
  'postpartum-20', // パートナーの産後うつ
  'postpartum-13', // パタニティブルー
  'postpartum-10', // 産後の体の回復（異常な出血は受診）
  'postpartum-11', // 授乳・ミルク（乳腺炎の発熱）
] as const;

export const TOPICS: TopicDef[] = [
  {
    slug: 'danger-signs',
    labelJa: '危険サイン・受診の目安',
    introJa:
      '大量の出血、破水、胎動の減少、激しい頭痛など、様子を見ずに産院へ連絡すべきサインと、産後うつの兆候をまとめました。迷ったらまずかかりつけの産院へ電話、重症の場合は119へ。',
    introZh: '大量出血、破水、胎动减少、剧烈头痛等不要观望、应立即联系产院的信号，以及产后抑郁的征兆汇总。拿不准时先给产院打电话，严重时拨打119。',
    introEn: "Signs to contact your maternity hospital about right away — heavy bleeding, water breaking, reduced fetal movement, severe headache — plus postpartum depression signs. When in doubt, call your hospital first; call 119 if severe.",
    keywordsJa: ['妊娠 危険サイン', '破水 対応', '胎動 減った', '産後うつ サイン'],
  },
  {
    slug: 'procedures-money',
    labelJa: '手続きとお金',
    introJa:
      '母子手帳、出生届（14日以内）、児童手当（15日以内）、出産育児一時金など、妊活から育児までの手続きと給付金を時系列でまとめました。金額・期限は自治体により異なる場合があります。',
    introZh: '母子健康手册、出生申报（14天内）、儿童津贴（15天内）、分娩育儿补助金等，从备孕到育儿的手续与补助按时间顺序汇总。金额与期限可能因自治体而异。',
    introEn: "Paperwork and benefits from trying to conceive through childcare in timeline order: maternal handbook, birth registration (14 days), child allowance (15 days), childbirth lump sum. Amounts and deadlines vary by municipality.",
    keywordsJa: ['出生届 14日', '児童手当 15日以内', '出産育児一時金', '妊婦支援給付金'],
  },
  {
    slug: 'shopping',
    labelJa: '買い物タイムライン',
    introJa:
      '妊娠月数ごとに「買うもの・まだ買わないもの」を整理しました。大物は下見から、入院バッグは妊娠8ヶ月までに完成が目安です。',
    introZh: '按怀孕月份整理「该买的・还不用买的」。大件先考察，住院包以怀孕8个月前完成为目标。',
    introEn: "What to buy — and what to wait on — by pregnancy month. Scout big items first; aim to finish the hospital bag by month 8.",
    keywordsJa: ['妊娠8ヶ月 買うもの', '出産準備 リスト', '入院バッグ 中身', 'ベビー用品 いつ買う'],
  },
];

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.slug, t])) as Record<
  TopicSlug,
  TopicDef
>;

function byOffsetThenSort(a: TemplateItem, b: TemplateItem): number {
  const ao = a.days_offset ?? Number.NEGATIVE_INFINITY;
  const bo = b.days_offset ?? Number.NEGATIVE_INFINITY;
  return ao - bo || a.sort_order - b.sort_order;
}

export function templatesForTopic(slug: TopicSlug): TemplateItem[] {
  if (slug === 'danger-signs') {
    const byId = new Map(CHECKLIST_TEMPLATES.map((t) => [t.id, t]));
    return DANGER_SIGN_IDS.map((id) => byId.get(id)).filter(
      (t): t is TemplateItem => t !== undefined,
    );
  }
  if (slug === 'procedures-money') {
    return CHECKLIST_TEMPLATES.filter(
      (t) => t.category_id === 'procedure' || t.category_id === 'money',
    ).sort(byOffsetThenSort);
  }
  return CHECKLIST_TEMPLATES.filter((t) => t.category_id === 'shopping').sort(byOffsetThenSort);
}

/** Anchor id for a single checklist item, e.g. #item-pregnancy-34 */
export function itemAnchorId(templateId: string): string {
  return `item-${templateId}`;
}

/** Canonical path of the stage page that contains an item (for cross-page anchor links). */
export function stagePathForItem(item: TemplateItem): string {
  return `/checklists/${item.stage_id}#${itemAnchorId(item.id)}`;
}

/** Due-date (YYYY-MM-DD) + days_offset → concrete date string (YYYY-MM-DD), local time safe. */
export function dateForOffset(dueDate: string, daysOffset: number): string {
  const [y, m, d] = dueDate.split('-').map(Number);
  if (!y || !m || !d) return '';
  const date = new Date(y, m - 1, d + daysOffset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Current month slug for a due date relative to today, or null when outside
 * the covered range (before pregnancy / after postpartum month 1).
 */
export function currentMonthSlug(dueDate: string, today = new Date()): string | null {
  const [y, m, d] = dueDate.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const offset = Math.round((start.getTime() - due.getTime()) / 86_400_000);
  // Due date more than 280 days out = before pregnancy (or a typo'd year):
  // monthSlugForOffset would clamp to pregnancy-1, which would be wrong here.
  if (offset < -280) return null;
  return monthSlugForOffset(offset);
}
