/**
 * Client-safe content definitions (month/topic metadata + date helpers).
 * Split from lib/content.ts so client components don't bundle the 167-item
 * template dataset or the trilingual task dictionaries.
 */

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

export type TopicSlug =
  | 'danger-signs'
  | 'procedures-money'
  | 'shopping'
  | 'early-pregnancy-symptoms'
  | 'morning-sickness'
  | 'maternal-health-handbook'
  | 'hospital-bag'
  | 'painless-delivery'
  | 'parental-leave'
  | 'childbirth-cost'
  | 'nursery-application'
  | 'nursery-application-timing';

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
  'pregnancy-65', // 破水したときの対応を確認する
  'pregnancy-36', // 胎動のパターン
  'pregnancy-67', // 胎動カウントの方法と連絡の目安
  'pregnancy-6', // つわり（脱水・妊娠悪阻の受診目安）
  'pregnancy-9', // 妊娠糖尿病・妊娠高血圧症候群
  'pregnancy-69', // 妊娠高血圧症候群のサインと家庭血圧の記録
  'pregnancy-33', // 妊娠中の薬の飲み方
  'postpartum-12', // 産後うつのサイン
  'postpartum-19', // 産後うつのセルフチェック
  'postpartum-20', // パートナーの産後うつ
  'postpartum-13', // パタニティブルー
  'postpartum-10', // 産後の体の回復（異常な出血は受診）
  'postpartum-11', // 授乳・ミルク（乳腺炎の発熱）
  'pregnancy-56', // 切迫早産のサイン
  'postpartum-28', // 夜間・休日の小児救急（#8000）
  'childcare-28', // 安全な睡眠環境（SIDS・窒息予防）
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
    introZh: '按怀孕月份整理“该买的·还不用买的”。大件先考察，住院包以怀孕8个月前完成为目标。',
    introEn: "What to buy — and what to wait on — by pregnancy month. Scout big items first; aim to finish the hospital bag by month 8.",
    keywordsJa: ['妊娠8ヶ月 買うもの', '出産準備 リスト', '入院バッグ 中身', 'ベビー用品 いつ買う'],
  },
  {
    slug: 'early-pregnancy-symptoms',
    labelJa: '妊娠初期の症状と受診の目安',
    introJa:
      '眠気・胸の張り・頻尿・便秘・つわりなど妊娠初期によくある変化をまとめました。これらは生理前や体調不良でも起こるため、症状だけで妊娠かどうかは判定できません。強い腹痛・出血・めまいがある場合は、検査薬の結果や健診を待たずに受診してください。本ページは一般的な情報であり、診断ではありません。',
    introZh: '汇总嗜睡、胸部胀痛、尿频、便秘、孕吐等孕初期常见变化。这些在月经前或身体不适时也会出现，仅凭症状无法判定是否怀孕。有强烈腹痛、出血、头晕时，不要等验孕结果或产检，应就医。本页为一般信息，不是诊断。',
    introEn: "Common early-pregnancy changes — sleepiness, breast tenderness, frequent urination, constipation, nausea. These also happen before a period or when unwell, so symptoms alone can't confirm pregnancy. With severe abdominal pain, bleeding, or dizziness, seek care without waiting for a test result or checkup. This page is general information, not a diagnosis.",
    keywordsJa: ['妊娠初期 症状', '妊娠初期 いつから', '妊娠初期 おりもの', '生理前 妊娠初期 違い'],
  },
  {
    slug: 'morning-sickness',
    labelJa: 'つわり対策（食べ方・水分・受診ライン）',
    introJa:
      'つわりは妊娠5〜16週頃に多い症状です。少量頻回の食事とこまめな水分、におい対策、パートナーの分担をまとめました。24時間以上水分が摂れない、尿が少ない、めまい、急な体重減少がある場合は妊娠悪阻の可能性があり、当日受診してください。我慢するものではありません。',
    introZh: '孕吐多见于怀孕5〜16周左右。汇总少量多餐与勤补水、气味对策、伴侣分工。24小时以上无法摄入水分、尿少、头晕、体重急减时可能是妊娠剧吐，应当天就医。孕吐不是要忍耐的事。',
    introEn: "Morning sickness is common around weeks 5–16. Small frequent meals, steady fluids, smell countermeasures, and partner roles. If you can't keep fluids down for over 24 hours, urinate little, feel dizzy, or lose weight quickly, it may be hyperemesis — seek care the same day. It is not something to just endure.",
    keywordsJa: ['つわり対策', 'つわり いつから いつまで', 'つわり 食べ物', '妊娠悪阻 受診'],
  },
  {
    slug: 'maternal-health-handbook',
    labelJa: '母子手帳のもらい方（妊娠届出・受診票・紛失時）',
    introJa:
      '産院で妊娠を確認し心拍が確認できたら、住所地の市区町村へ妊娠届出をして母子健康手帳と妊婦健診の受診票を受け取ります。時期は妊娠6〜10週頃が目安です。窓口・予約・面談の有無、代理申請の可否、受診票の助成額は自治体により異なるため、事前に確認しましょう。',
    introZh: '在产院确认怀孕并看到胎心后，向住所地市区町村提交妊娠届出，领取母子健康手册和产检受诊票。时间以怀孕6〜10周左右为参考。窗口、预约、面谈有无、能否代办、受诊票补助额因自治体而异，请事先确认。',
    introEn: "Once a heartbeat is confirmed at your clinic, file a pregnancy notification with your municipality to receive the maternal health handbook and prenatal checkup vouchers, around weeks 6–10. Offices, appointments, interviews, proxy applications, and voucher amounts vary by municipality, so check in advance.",
    keywordsJa: ['母子手帳 もらい方', '母子手帳 いつもらう', '妊娠届出書', '母子手帳 紛失'],
  },
  {
    slug: 'hospital-bag',
    labelJa: '入院バッグの中身リスト',
    introJa:
      '入院バッグの中身を、妊娠7ヶ月から臨月の最終確認まで時系列でまとめました。完成の目安は妊娠8ヶ月（28〜31週）まで。中身は陣痛バッグ・入院バッグ・退院用の三袋に分け、産院の持ち物リストで要否を確認してから買いましょう。',
    introZh: '住院包的内容按时间顺序汇总：从怀孕7个月到临产前的最终确认。目标是怀孕8个月（28〜31周）前备好。分装成阵痛包、住院包、退院包三袋，先对照产院的携带清单确认要否再买。',
    introEn: "What's in the hospital bag, in timeline order from month 7 to the final check before birth. Aim to finish by month 8 (weeks 28–31), split into three bags — labor, hospital stay, and going home — and check your hospital's packing list before buying.",
    keywordsJa: ['入院バッグ 中身', '入院準備 リスト', '陣痛バッグ', '入院バッグ いつまでに', '出産 入院 持ち物'],
  },
  {
    slug: 'painless-delivery',
    labelJa: '無痛分娩の費用と予約時期',
    introJa:
      '無痛分娩の費用は自由診療で通常の分娩費用に加算され、施設公表例では10〜15万円程度です。実施施設は分娩取扱施設の約3割（2023年調査）のため、希望する場合は妊娠初期の施設選びの時点で可否と予約枠を確認しましょう。東京都では最大10万円の助成もあります。',
    introZh: '无痛分娩费用为自费项目，在普通分娩费用之外加算，设施公布的例子约10〜15万日元。开展无痛分娩的设施约占分娩设施的3成（2023年调查），希望的话要在孕早期选医院时就确认能否做、预约名额。东京都还有最高10万日元的补助。',
    introEn: "Painless delivery is charged on top of regular delivery fees as an elective cost — published facility examples run about ¥100,000–150,000. Only about 3 in 10 delivery facilities offer it (2023 survey), so check availability and booking slots when choosing your hospital early in pregnancy. Tokyo also offers a subsidy of up to ¥100,000.",
    keywordsJa: ['無痛分娩 費用', '無痛分娩 いくら', '無痛分娩 予約 いつ', '無痛分娩 助成金 東京'],
  },
  {
    slug: 'parental-leave',
    labelJa: '産休・育休の手続きと給付金',
    introJa:
      '産休・育休の手続きを、職場への報告から復職準備までまとめました。産前休業は出産予定日の6週間前から、育児休業の申出は開始予定日の1か月前までが目安。育児休業給付金は休業開始から180日目まで賃金の67％、以降50％が目安です。2025年4月からは、夫婦とも対象期間に14日以上休むなどの条件で出生後休業支援給付金として13％が最大28日分上乗せされ、合計80％になる場合があります。',
    introZh: '产假与育儿假的手续汇总：从向职场报告到复职准备。产前休假从预产期6周前起，育儿假申请以开始预定日1个月前为目标。育儿假补助金在休假开始后180天内约为工资的67%，之后为50%。2025年4月起，夫妻双方在对象期间各休14天以上等条件下，出生后休业支援给付金再加发13%、最多28天，合计可达80%。',
    introEn: "Maternity and parental leave procedures, from telling your workplace to preparing to return. Maternity leave starts 6 weeks before the due date; apply for parental leave at least 1 month before it starts. The parental leave benefit is about 67% of wages for the first 180 days, then 50%. Since April 2025, when both parents take at least 14 days of leave in the eligible period, a post-birth leave support benefit adds 13% for up to 28 days, bringing the total to 80%.",
    keywordsJa: ['産休 手続き', '育休 手続き', '育児休業給付金 67%', '出産手当金', '産後パパ育休'],
  },
  {
    slug: 'childbirth-cost',
    labelJa: '出産費用はいくら？一時金50万円と自己負担',
    introJa:
      '出産費用の平均は約52万円、室料差額等を含む合計負担額は約59万円（厚生労働省集計・2024年度）で、出産育児一時金は原則50万円です。妊婦支援給付金（妊娠時・出産後各5万円）や高額療養費制度、医療費控除まで、お金の項目を時系列でまとめました。',
    introZh: '分娩费用平均约52万日元，加上单间差额等合计负担约59万日元（厚生劳动省2024年度统计），分娩育儿补助金原则上为50万日元。从孕妇支援补助（孕期与产后各5万日元）、高额疗养费制度到医疗费扣除，费用项目按时间顺序汇总。',
    introEn: "Average childbirth cost is about ¥520,000, and about ¥590,000 including room charges (MHLW FY2024 figures), against a childbirth lump sum of ¥500,000 in principle. Money items in timeline order, from the pregnancy support grants (¥50,000 during pregnancy and ¥50,000 after birth) to the high-cost medical expense system and medical expense deduction.",
    keywordsJa: ['出産費用 平均', '出産育児一時金 50万円', '出産費用 自己負担', '妊婦支援給付金 5万円'],
  },
  {
    slug: 'nursery-application',
    labelJa: '保活の進め方（見学・申込時期）',
    introJa:
      '保活は妊娠中から始めるのが目安です。認可保育園の4月入園申込は前年秋（10〜12月頃、自治体により異なる）が一般的で、結果は1〜2月頃。見学・申込・慣らし保育から復職準備までをまとめました。',
    introZh: '保活（找保育园）以孕期开始为目标。认可保育园4月入园的申请一般在前一年秋天（约10〜12月，因自治体而异），结果在1〜2月左右。从参观、申请、适应保育到复职准备一并汇总。',
    introEn: "Start nursery hunting (hokatsu) during pregnancy. Applications for April entry to licensed nurseries usually open the previous autumn (around October–December, varying by municipality), with results around January–February. Tours, application, settling-in care, and returning to work, in order.",
    keywordsJa: ['保活 いつから', '保育園 申込 時期', '4月入園 申込', '保育園 見学'],
  },
  {
    slug: 'nursery-application-timing',
    labelJa: '保育園申込の時期はいつ？（4月入園・途中入園）',
    introJa:
      '認可保育園の4月入園申込は前年秋（10〜12月頃）が一般的で、結果は1〜2月頃。途中入園は空きが出た場合のみで、申込締切は自治体ごとに決まっています。0歳児クラスか1歳児クラスか、出生前申込の可否も含め、正確な時期は自治体により大きく異なるため「入園のしおり」と窓口で確認してください。見学から復職までの全体の進め方は保活ガイドにまとめています。',
    introZh: '认可保育园4月入园申请一般在前一年秋天（约10〜12月），结果在1〜2月左右。途中入园只有出现空位时才可能，申请截止由各自治体规定。进0岁班还是1岁班、能否出生前申请等，准确时机因自治体差异很大，请看“入园指南”并向窗口确认。从参观到复职的整体流程见保活指南。',
    introEn: "Applications for April entry to licensed nurseries usually open the previous autumn (around October–December), with results around January–February. Mid-year entry depends on vacancies, and deadlines are set by each municipality. Exact timing — including age-0 vs age-1 class and whether you can apply before birth — varies greatly by municipality, so check the enrollment guide and the childcare desk. The full process from tours to returning to work is in the hokatsu guide.",
    keywordsJa: ['保育園 申込 いつ', '保育園 途中入園 申込', '0歳 1歳 保育園 どちら', '保育園 出生前申込'],
  },
];


/**
 * 検索专题（SEO topics）: 既存項目の再編成が基本。新規の医療・制度数字は
 * 入れず、導読文の数字は各項目本文に既出のものだけを引用する。
 * 症状系ページは危険サイン項目を上位に置き、診断と誤読されない導読にする。
 * 保育園申込時期は「時期の決め方」に絞り、全体の進め方（nursery-application）
 * と検索意図を分ける。
 * カテゴリでは拾えないため明示リストで管理（対帳スクリプトが存在チェック）。
 * 並び順は読者が進める順（時系列・手続き順）。
 */
export const TOPIC_ITEM_IDS: Partial<Record<TopicSlug, readonly string[]>> = {
  'hospital-bag': [
    'pregnancy-50', // 妊娠7ヶ月：新生児用品を少量揃える
    'pregnancy-19', // ベビー用品の準備リストを作る
    'pregnancy-51', // 妊娠8ヶ月：入院バッグを完成させる
    'pregnancy-52', // 妊娠9ヶ月：設置練習と備蓄
    'pregnancy-22', // 出産時の連絡先リストを作る
    'pregnancy-57', // 陣痛タクシー・送迎手段を登録しておく
    'pregnancy-20', // 入院準備バッグを用意する（三袋分け）
    'pregnancy-58', // チャイルドシートを選んで設置練習をする
    'pregnancy-53', // 妊娠10ヶ月：買い足しは不足分だけ
    'pregnancy-59', // 出産直前の最終確認（入院バッグ・連絡網・書類）
  ],
  'painless-delivery': [
    'pregnancy-2', // 出産する病院を決める
    'pregnancy-61', // 無痛分娩を希望するなら施設選びの時点で確認する
    'pregnancy-60', // バースプランを書いて産院と共有する
    'pregnancy-14', // 出産育児一時金を確認する
    'pregnancy-16', // 高額療養費制度を確認する
    'pregnancy-62', // 計画分娩・分娩誘発の流れを知る
    'pregnancy-63', // 帝王切開の流れと術後の回復を知る
    'pregnancy-64', // 陣痛の段階と入院の目安を知る
    'pregnancy-65', // 破水したときの対応を確認する
  ],
  'parental-leave': [
    'prenatal_care-17', // 育休取得について調べる
    'prenatal_care-16', // 仕事との両立プランを考える
    'pregnancy-3', // 職場への妊娠報告・産休手続き
    'pregnancy-4', // 職場に「父親になる」ことを報告する
    'pregnancy-70', // 産休・育休の申請期限と会社提出書類を整理する
    'pregnancy-15', // 出産手当金を確認する
    'postpartum-6', // 育児休業給付金の申請準備
    'postpartum-7', // 育児休業給付金の申請（男性）
    'childcare-32', // 慣らし保育と復職直後の分担を決める
    'childcare-13', // 復職の準備をする
  ],
  'childbirth-cost': [
    'prenatal_care-14', // 出産〜育児にかかる費用の概算を立てる
    'prenatal_care-13', // 医療保険の確認・加入検討
    'pregnancy-32', // 妊婦健診の補助券と自己負担を確認する
    'pregnancy-31', // 妊婦支援給付金（妊娠時5万円）を申請する
    'pregnancy-14', // 出産育児一時金を確認する（原則50万円）
    'pregnancy-15', // 出産手当金を確認する
    'pregnancy-16', // 高額療養費制度を確認する
    'pregnancy-17', // 医療費控除の対象をメモする
    'postpartum-24', // 妊婦支援給付金（出産後・子ども1人5万円）を申請する
    'postpartum-5', // 出産育児一時金の差額がある場合に申請する
    'postpartum-3', // 乳幼児医療費助成（マル乳）の申請
    'postpartum-4', // 児童手当を申請する
    'postpartum-8', // 確定申告（医療費控除）の準備
  ],
  'nursery-application': [
    'pregnancy-73', // 妊娠中から保育園の見学・申込時期を調べる（保活）
    'childcare-11', // 保育園・幼稚園・こども園を調べる
    'childcare-12', // 保育園の申込をする
    'childcare-29', // 病児保育・ファミリーサポートに事前登録する
    'childcare-24', // 地域の子育て支援サービスに登録する
    'childcare-32', // 慣らし保育と復職直後の分担を決める
    'childcare-13', // 復職の準備をする
    'childcare-16', // 幼児教育無償化の内容を確認する
  ],
  'early-pregnancy-symptoms': [
    'pregnancy-74', // 妊娠初期の症状：よくある変化と受診を急ぐサイン
    'pregnancy-34', // 危険サインを知る：すぐ産院へ連絡、重症は119
    'pregnancy-30', // 検査薬陽性後、強い腹痛・出血・めまいは待たずに受診
    'pregnancy-6', // つわり対策を知る（脱水・妊娠悪阻の受診目安）
    'pregnancy-33', // 妊娠中の薬の飲み方を確認する
    'pregnancy-8', // 妊娠中に避けるべき食品を確認する
    'pregnancy-28', // 十分な睡眠を確保する
    'pregnancy-29', // 妊娠中の栄養管理を意識する
    'pregnancy-41', // 妊娠中の気持ちの変化と相談先を知る
  ],
  'morning-sickness': [
    'pregnancy-6', // つわり対策を知る（脱水・妊娠悪阻の受診目安）
    'pregnancy-7', // パートナーのつわりをサポートする
    'pregnancy-34', // 危険サインを知る：すぐ産院へ連絡、重症は119
    'pregnancy-33', // 妊娠中の薬の飲み方を確認する
    'pregnancy-8', // 妊娠中に避けるべき食品を確認する
    'pregnancy-3', // 職場への妊娠報告・産休手続き（母性健康管理の相談）
    'pregnancy-41', // 妊娠中の気持ちの変化と相談先を知る
  ],
  'maternal-health-handbook': [
    'pregnancy-30', // 妊娠検査薬が陽性になったら産婦人科を予約する
    'pregnancy-1', // 妊娠届出書を提出し母子手帳を受け取る
    'pregnancy-75', // 母子手帳を受け取ったら最初にやること（紛失・引っ越し時も）
    'pregnancy-31', // 妊婦支援給付金（妊娠時5万円）を申請する
    'pregnancy-32', // 妊婦健診の補助券と自己負担を確認する
    'pregnancy-5', // 妊婦健診を定期的に受ける
    'pregnancy-44', // 健診記録を一か所にまとめる
    'pregnancy-55', // 里帰り出産の予約と紹介状・受診票の扱いを確認する
  ],
  'nursery-application-timing': [
    'pregnancy-76', // 保育園申込の時期の決め方（4月入園・途中入園・0歳／1歳）
    'pregnancy-73', // 妊娠中から保育園の見学・申込時期を調べる（保活）
    'pregnancy-70', // 産休・育休の申請期限と会社提出書類を整理する
    'childcare-11', // 保育園・幼稚園・こども園を調べる
    'childcare-12', // 保育園の申込をする
    'childcare-32', // 慣らし保育と復職直後の分担を決める
  ],
};

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.slug, t])) as Record<
  TopicSlug,
  TopicDef
>;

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

export function monthSlugForOffset(daysOffset: number | null | undefined): string | null {
  if (daysOffset === null || daysOffset === undefined) return null;
  if (daysOffset < 0) {
    const gestationalDays = 280 + daysOffset;
    const month = Math.min(10, Math.max(1, Math.floor(gestationalDays / 28) + 1));
    return month <= 2 ? 'pregnancy-1' : `pregnancy-${month}`;
  }
  if (daysOffset <= 30) return 'postpartum-1';
  return null;
}

/**
 * 「今週やること」window for the home page.
 *
 * Item anchors (days_offset) sit on a 14-day grid during pregnancy
 * (-238, -224, -210, …), so a strict 7-day window would be empty every
 * other week. The home section therefore shows the anchor cohort whose
 * target date falls within (today-7, today+7] — exactly one cohort at any
 * time, preparation-friendly in the week before the anchor and catch-up
 * in the week after. The UI subtitle states this口径 explicitly.
 *
 * Returns null when the due date is implausible for "this week": more
 * than 280 days out (before pregnancy / typo'd year, same guard as
 * currentMonthSlug) or more than a year past (stale due date; childcare
 * cohorts beyond that are on the stage pages).
 */
export function weekWindow(
  dueDate: string,
  today = new Date(),
): { todayOffset: number; startExclusive: number; endInclusive: number } | null {
  const [y, m, d] = dueDate.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayOffset = Math.round((start.getTime() - due.getTime()) / 86_400_000);
  if (todayOffset < -280 || todayOffset > 365) return null;
  return { todayOffset, startExclusive: todayOffset - 7, endInclusive: todayOffset + 7 };
}

/** Gestational week number (floor) for a due date, or null outside pregnancy. */
export function gestationalWeek(dueDate: string, today = new Date()): number | null {
  const win = weekWindow(dueDate, today);
  if (!win || win.todayOffset >= 0) return null;
  return Math.floor((280 + win.todayOffset) / 7);
}
