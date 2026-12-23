/**
 * Client-safe content definitions (month/topic metadata + date helpers).
 * Split from lib/content.ts so client components don't bundle the 176-item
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
  | 'nursery-application-timing'
  | 'postpartum-deadlines'
  | 'satogaeri-delivery'
  | 'foreign-residents-japan'
  | 'vaccination-schedule'
  | 'trying-to-conceive'
  | 'weaning-food'
  | 'omutsu-teikibin-tokyo';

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
    labelJa: '母子手帳のもらい方（妊娠届出・受診票・外国語版・紛失時）',
    introJa:
      '産院で妊娠を確認し心拍が確認できたら、住所地の市区町村へ妊娠届出をして母子健康手帳と妊婦健診の受診票を受け取ります。時期は妊娠6〜10週頃が目安です。窓口・予約・面談の有無、代理申請の可否、受診票の助成額は自治体により異なるため、事前に確認しましょう。',
    introZh: '在日本“建档”对应的手续是妊娠届出：在产院确认怀孕并看到胎心后，向住所地市区町村提交，领取母子健康手册和产检受诊票，时间以怀孕6～10周左右为参考。中文版母子健康手册由自治体交付，建档时提出希望即可，对应语言与交付方式因自治体而异。国内说的“唐筛、大排畸、四维”在日本没有同名项目，接近的是NT测量、出生前检查（NIPT等）和中期超声，具体项目与时期请向产院确认，本页不做诊断。窗口、预约、面谈、能否代办、受诊票补助额也因自治体而异。',
    introEn: "Once a heartbeat is confirmed at your clinic, file a pregnancy notification with your municipality to receive the maternal health handbook and prenatal checkup vouchers, around weeks 6–10. Offices, appointments, interviews, proxy applications, and voucher amounts vary by municipality, so check in advance.",
    keywordsJa: ['母子手帳 もらい方', '母子手帳 いつもらう', '妊娠届出書', '母子手帳 紛失', '外国語版 母子健康手帳'],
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
  },  {
    slug: 'postpartum-deadlines',
    labelJa: '産後手続き期限カレンダー（出生届14日・児童手当15日）',
    introJa:
      '出産後の手続きは期限の短い順に進めます。健康保険の扶養届は出生から5日以内（社会保険）、出生届は出生日を含めて14日以内、児童手当は出生翌日から15日以内が原則です。外国籍の子は在留資格取得の30日以内も加わります。金額・必要書類は自治体・加入保険により異なるため、退院前に担当と窓口を決めておきましょう。',
    introZh: '生娃后的手续按期限短的顺序办：健康保险扶养申报出生后5天内（社会保险）、出生申报含出生日在内14天内、儿童津贴出生次日起15天内为原则。外国籍宝宝还要加在留资格取得的30天内。金额与材料因自治体、保险而异，退院前先定好谁去哪个窗口。',
    introEn: "Postpartum paperwork in deadline order: health-insurance dependent filing within 5 days of birth (employee insurance), birth registration within 14 days including the birth day, and child allowance within 15 days from the day after birth. Foreign-national babies add the 30-day status-of-residence application. Amounts and documents vary by municipality and insurer, so assign owners and offices before discharge.",
    keywordsJa: ['産後 手続き 期限', '出生届 14日以内', '児童手当 15日以内', '赤ちゃん 健康保険 5日'],
  },
  {
    slug: 'satogaeri-delivery',
    labelJa: '里帰り出産スケジュール（予約・紹介状・受診票）',
    introJa:
      '里帰り出産は分娩予約が妊娠8〜12週頃から始まる施設もあり、里帰り先の初診は妊娠32〜34週頃までが目安の施設が多いです。紹介状と母子健康手帳、妊婦健診受診票の償還払いの扱い、児童手当など住民地での申請、里帰りしない場合の産後サポートまでを時系列でまとめました。施設・自治体により異なるため事前確認が前提です。',
    introZh: '回老家分娩（里帰り）的分娩预约有些设施怀孕8～12周就开始，里帰り先的初诊多以怀孕32～34周前为参考。汇总介绍信、母子健康手册、产检受诊票的偿还支付、儿童津贴等在住民地的申请，以及不回老家时的产后支援。设施与自治体各异，务必事先确认。',
    introEn: "Satogaeri (returning to family for birth): some facilities take delivery bookings from weeks 8-12, and the first visit at the satogaeri hospital is often by weeks 32-34. Referral letters, the handbook, voucher reimbursement, applying for child allowance at your registered address, and support if you do not return home — in timeline order. Rules vary by facility and municipality, so confirm in advance.",
    keywordsJa: ['里帰り出産 いつから', '里帰り出産 予約', '里帰り 紹介状', '妊婦健診 受診票 償還払い'],
  },
  {
    slug: 'foreign-residents-japan',
    labelJa: '在日外国人・国際カップルの妊娠・出産手続き',
    introJa:
      '在日外国人・国際カップルの妊娠から出産後の手続きをまとめました。妊娠届出と外国語版母子健康手帳、妊婦支援給付金（妊娠時・出産後各5万円）、出生届14日以内、外国籍の子の在留資格取得30日以内、国籍・パスポートの確認まで。金額・期限・必要書類は自治体と入管、大使館・領事館の最新案内で確認してください。',
    introZh: '在日华人、国际夫妻从怀孕到产后的手续汇总：妊娠届出（建档）与中文版母子健康手册、孕妇支援补助（孕期与产后各5万日元）、出生申报14天内、外国籍宝宝在留资格取得30天内、国籍与护照确认。金额、期限与材料请以自治体、入管、大使馆领事馆的最新说明为准。',
    introEn: "Pregnancy and birth procedures for foreign residents and international couples in Japan: pregnancy registration and foreign-language handbook, pregnancy support grants (¥50,000 during pregnancy and ¥50,000 after birth), birth registration within 14 days, the baby's status of residence within 30 days, and nationality/passport checks. Confirm amounts, deadlines and documents with your municipality, immigration, and embassy or consulate.",
    keywordsJa: ['外国人 出産 手続き 日本', '赤ちゃん 在留資格 30日', '外国語版 母子健康手帳', '国際結婚 出生届'],
  },
  {
    slug: 'vaccination-schedule',
    labelJa: '予防接種スケジュール（生後2か月から・副反応・遅れた場合）',
    introJa:
      '定期接種は生後2か月から五種混合・肺炎球菌・B型肝炎・ロタウイルスが始まります。ロタウイルス初回は生後14週6日までで、過ぎると接種できません。副反応と受診の目安、遅れた場合・同時接種・接種券をなくした場合、健診の時期までまとめました。接種券・費用・予約方法は自治体により異なります。',
    introZh: '定期疫苗从出生后2个月开始：五联、肺炎球菌、乙肝、轮状病毒。轮状病毒首剂须在出生后14周6天前，过期无法补种。汇总副反应与就医时机、晚打怎么办、同时接种、接种券丢失，以及健诊时期。接种券、费用与预约方式因自治体而异。',
    introEn: "Routine vaccination starts at 2 months: 5-in-1, pneumococcal, hepatitis B, and rotavirus. The first rotavirus dose is due by 14 weeks 6 days and cannot be given after. Side effects and when to seek care, delays, combined vaccination, lost vouchers, and health-check timing. Vouchers, costs, and booking vary by municipality.",
    keywordsJa: ['予防接種 スケジュール 生後2か月', 'ロタウイルス 14週6日', '予防接種 副反応 発熱', '予防接種 遅れた'],
  },
  {
    slug: 'trying-to-conceive',
    labelJa: '妊活チェックリスト（葉酸・風疹抗体・検査の目安）',
    introJa:
      '妊活の土台をまとめました。葉酸は食事に加えて400μg/日（妊娠1か月以上前〜妊娠3か月が目安）で、サプリ・強化食品には上限があります。風疹抗体は妊娠前に確認し、接種後は2か月程度の避妊期間が目安です。ブライダルチェック、受診の目安期間、妊娠検査薬の判定時期まで。本ページは一般的な情報であり、診断ではありません。',
    introZh: '备孕的基础清单：叶酸在饮食之外每天400μg（怀孕前1个月以上至怀孕3个月为参考），补充剂与强化食品有上限。风疹抗体要在怀孕前确认，接种后约2个月避孕期为参考。还有婚前检查、就诊参考时期、验孕棒判定时期。本页为一般信息，不是诊断。',
    introEn: "Trying-to-conceive basics: folic acid 400µg/day on top of food (from at least 1 month before to month 3 of pregnancy), with an upper limit for supplements and fortified foods. Check rubella antibodies before pregnancy, with about 2 months of contraception after vaccination. Preconception checks, when to seek care, and pregnancy-test timing. This page is general information, not a diagnosis.",
    keywordsJa: ['妊活 チェックリスト', '葉酸 いつから 400μg', '風疹抗体 妊活', 'ブライダルチェック'],
  },
  {
    slug: 'weaning-food',
    labelJa: '離乳食はいつから？開始サインと月齢別の進め方',
    introJa:
      '離乳食は生後5〜6か月頃、首がすわり支えると座れる、食べ物に興味を示す、スプーンを押し出さない頃が開始の目安です。最初はなめらかな10倍がゆを小さじ1から。月齢別の固さと回数、アレルギー対策と卵の進め方、食べない時期の見直し、はちみつなど避ける食材までまとめました。',
    introZh: '辅食从出生后5～6个月左右开始：脖子稳、扶着能坐、对食物感兴趣、勺子放进嘴里不往外推，是开始的信号。最初从顺滑的10倍粥小勺1勺开始。汇总按月龄的硬度与次数、过敏对策与鸡蛋推进、不吃时期的调整，以及蜂蜜等要避开的食材。',
    introEn: "Weaning food starts around 5-6 months: head steady, sits with support, shows interest in food, and does not push the spoon out. Start with a teaspoon of smooth 10x porridge. Texture and frequency by month, allergy care and egg progression, refusal phases, and foods to avoid such as honey.",
    keywordsJa: ['離乳食 いつから', '離乳食 開始 サイン', '離乳食 月齢別 進め方', '離乳食 食べない'],
  },
  {
    slug: 'omutsu-teikibin-tokyo',
    labelJa: 'おむつ定期便と赤ちゃんファースト（東京都・板橋区）',
    introJa:
      '「おむつ定期便」と東京都の「赤ちゃんファースト」は別の制度です。赤ちゃんファースト（東京都出産・子育て応援事業）は、出生日時点で都内に住所がある子どもを養育する家庭へ、育児用品や子育てサービスを選べる10万円相当のギフトカードを届ける東京都の事業で、専用サイトの商品にはおむつ・ミルクなど700点以上が掲載されています。2026年1月1日から2027年3月31日までに生まれた子どもは「赤ちゃんファースト＋」3万円相当が上乗せされ、合計13万円相当です。申請は018サポート（月額5,000円）と同時申請が基本で、重複申請は審査が遅れる原因になります。2026年度（2026年4月1日〜2027年3月31日生まれ）は2027年9月15日までに申請し、カード到着後は初回登録期限（2028年1月31日）までに登録、商品申込は登録から6か月以内かつ2028年2月28日までが最終期限です。申請からカード送付まではおおむね4か月程度かかります。一方「おむつ定期便」は江戸川区・品川区など一部の区が実施する見守り事業で、0歳の家庭へ月1回程度訪問しておむつ等を渡すもので、実施の有無・金額・回数・申請方法は区ごとに大きく異なります。板橋区では家庭向けのおむつ定期便は区公式ページで確認できておらず（保育園のおむつサブスクとは別です）、板橋区在住でも東京都の赤ちゃんファーストは対象になります。板橋区の方はまず018サポートと赤ちゃんファーストの同時申請を済ませ、区独自の支援は板橋区公式ページと窓口で最新情報を確認してください。出典：東京都福祉局「東京都出産・子育て応援事業～赤ちゃんファースト～」、江戸川区・品川区公式ページ。金額・期限は年度により変わるため、申請前に公式案内で確認してください。',
    introZh:
      '“尿布定期便（おむつ定期便）”和东京都的“赤ちゃんファースト”是两个不同的制度。赤ちゃんファースト（东京都出产·育儿支援事业）是东京都的事业：孩子出生时住所地在东京都内的家庭，可领取价值10万日元的礼品卡，在专用网站选购育儿用品和育儿服务，商品包括尿布、奶粉等700件以上。2026年1月1日至2027年3月31日出生的孩子再加“赤ちゃんファースト＋”3万日元，合计13万日元。申请原则上与018サポート（每月5,000日元）同时办理，重复申请会拖慢审查。2026年度（2026年4月1日～2027年3月31日出生）须在2027年9月15日前申请；卡到后在初回登录期限（2028年1月31日）前登录，商品订购为登录后6个月内、最终期限2028年2月28日。从申请到寄卡约需4个月。而“おむつ定期便”是江户川区、品川区等部分区实施的见守り（探访关怀）事业，每月约1次上门并送尿布等，是否实施、金额、次数、申请方法各区差异很大。板桥区家庭版尿布定期便在区官方页面未确认到（与保育园尿布订阅是两回事），但住在板桥区同样是东京都赤ちゃんファースト的对象。板桥区的家庭先办018サポート与赤ちゃんファースト的同时申请，区独自支援请看板桥区官方页面与窗口的最新信息。出典：东京都福祉局、江户川区·品川区官方页面。金额与期限随年度变化，申请前请确认官方说明。',
    introEn:
      "The diaper delivery service (omutsu teikibin) and Tokyo's Akachan First are different programs. Akachan First is a Tokyo Metropolitan Government program: families whose child had a Tokyo address at birth receive a gift card worth ¥100,000 to choose childcare goods and services on a dedicated site with 700+ items including diapers and formula. Children born between January 1, 2026 and March 31, 2027 get an extra ¥30,000 (Akachan First Plus), ¥130,000 in total. Apply together with 018 Support (¥5,000/month); duplicate applications delay screening. For FY2026 births (April 1, 2026–March 31, 2027), apply by September 15, 2027, register the card by January 31, 2028, and order within 6 months of registration and by February 28, 2028 at the latest. The card takes about 4 months to arrive. Omutsu teikibin, by contrast, is a home-visit watch-over service run by some wards such as Edogawa and Shinagawa, delivering diapers roughly monthly to families with a baby under 1; availability, amounts, frequency, and application differ greatly by ward. No home diaper-delivery program for Itabashi Ward could be confirmed on the ward's official pages (separate from nursery diaper subscriptions), but Itabashi residents are still eligible for Tokyo's Akachan First. Sources: Tokyo Metropolitan Bureau of Social Welfare and official Edogawa/Shinagawa ward pages. Amounts and deadlines change by fiscal year, so check official guidance before applying.",
    keywordsJa: ['おむつ定期便 赤ちゃんファースト', '東京都 おむつ定期便', '板橋区 おむつ定期便', '赤ちゃんファースト 申請', '赤ちゃんファースト いくら'],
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
    'pregnancy-78', // 外国語版母子健康手帳を妊娠届出の窓口で確認する
  ],
  'nursery-application-timing': [
    'pregnancy-76', // 保育園申込の時期の決め方（4月入園・途中入園・0歳／1歳）
    'pregnancy-73', // 妊娠中から保育園の見学・申込時期を調べる（保活）
    'pregnancy-70', // 産休・育休の申請期限と会社提出書類を整理する
    'childcare-11', // 保育園・幼稚園・こども園を調べる
    'childcare-12', // 保育園の申込をする
    'childcare-32', // 慣らし保育と復職直後の分担を決める
  ],
  'postpartum-deadlines': [
    'postpartum-2',
    'postpartum-1',
    'postpartum-4',
    'postpartum-3',
    'postpartum-18',
    'postpartum-30',
    'postpartum-24',
    'postpartum-5',
  ],
  'satogaeri-delivery': [
    'pregnancy-55',
    'pregnancy-2',
    'pregnancy-32',
    'pregnancy-1',
    'pregnancy-75',
    'pregnancy-44',
    'pregnancy-71',
    'pregnancy-77',
    'postpartum-4',
    'postpartum-14',
    'postpartum-26',
  ],
  'foreign-residents-japan': [
    'pregnancy-78',
    'pregnancy-1',
    'pregnancy-31',
    'postpartum-1',
    'postpartum-31',
    'postpartum-32',
    'postpartum-2',
    'postpartum-3',
    'postpartum-4',
    'postpartum-24',
  ],
  'vaccination-schedule': [
    'childcare-1',
    'childcare-34',
    'childcare-35',
    'childcare-7',
    'childcare-2',
    'childcare-3',
    'childcare-5',
    'childcare-6',
    'postpartum-28',
    'pregnancy-54',
  ],
  'trying-to-conceive': [
    'prenatal_care-2',
    'prenatal_care-30',
    'prenatal_care-5',
    'prenatal_care-28',
    'prenatal_care-3',
    'prenatal_care-4',
    'prenatal_care-8',
    'prenatal_care-1',
    'prenatal_care-25',
    'prenatal_care-27',
    'prenatal_care-29',
  ],
  'omutsu-teikibin-tokyo': [
    'pregnancy-31', // 妊婦支援給付金（妊娠時5万円）
    'postpartum-24', // 妊婦支援給付金（出産後5万円）
    'postpartum-4', // 児童手当（15日以内）
    'postpartum-3', // 乳幼児医療費助成
    'childcare-24', // 地域の子育て支援サービス登録
    'childcare-29', // 病児保育・ファミリーサポート事前登録
  ],
  'weaning-food': [
    'childcare-4',
    'childcare-33',
    'childcare-36',
    'childcare-37',
    'childcare-3',
    'childcare-10',
    'childcare-14',
  ],
};

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.slug, t])) as Record<
  TopicSlug,
  TopicDef
>;

/**
 * Curated related-topic links (internal linking by search intent, not the
 * full 18-topic list). Each topic links to 5 neighbours in its cluster
 * (docs/seo-plan.md §3.1): deadline cluster, pregnancy-progress cluster,
 * postpartum/childcare cluster, entry funnel. Anchor text is the target
 * page's own search-word title (topic.* i18n label), never 「こちら」.
 */
export const RELATED_TOPICS: Record<TopicSlug, TopicSlug[]> = {
  'danger-signs': ['early-pregnancy-symptoms', 'morning-sickness', 'vaccination-schedule', 'hospital-bag', 'painless-delivery'],
  'procedures-money': ['postpartum-deadlines', 'childbirth-cost', 'omutsu-teikibin-tokyo', 'maternal-health-handbook', 'foreign-residents-japan'],
  shopping: ['hospital-bag', 'childbirth-cost', 'nursery-application', 'satogaeri-delivery', 'danger-signs'],
  'early-pregnancy-symptoms': ['morning-sickness', 'maternal-health-handbook', 'danger-signs', 'trying-to-conceive', 'procedures-money'],
  'morning-sickness': ['early-pregnancy-symptoms', 'maternal-health-handbook', 'danger-signs', 'parental-leave', 'shopping'],
  'maternal-health-handbook': ['foreign-residents-japan', 'early-pregnancy-symptoms', 'procedures-money', 'satogaeri-delivery', 'childbirth-cost'],
  'hospital-bag': ['satogaeri-delivery', 'shopping', 'painless-delivery', 'postpartum-deadlines', 'danger-signs'],
  'painless-delivery': ['childbirth-cost', 'hospital-bag', 'satogaeri-delivery', 'danger-signs', 'parental-leave'],
  'parental-leave': ['nursery-application', 'nursery-application-timing', 'childbirth-cost', 'procedures-money', 'postpartum-deadlines'],
  'childbirth-cost': ['procedures-money', 'postpartum-deadlines', 'painless-delivery', 'parental-leave', 'foreign-residents-japan'],
  'nursery-application': ['nursery-application-timing', 'parental-leave', 'weaning-food', 'vaccination-schedule', 'shopping'],
  'nursery-application-timing': ['nursery-application', 'parental-leave', 'postpartum-deadlines', 'weaning-food', 'procedures-money'],
  'postpartum-deadlines': ['foreign-residents-japan', 'procedures-money', 'childbirth-cost', 'satogaeri-delivery', 'vaccination-schedule'],
  'satogaeri-delivery': ['hospital-bag', 'postpartum-deadlines', 'maternal-health-handbook', 'painless-delivery', 'childbirth-cost'],
  'foreign-residents-japan': ['postpartum-deadlines', 'maternal-health-handbook', 'procedures-money', 'childbirth-cost', 'vaccination-schedule'],
  'vaccination-schedule': ['weaning-food', 'danger-signs', 'postpartum-deadlines', 'nursery-application', 'foreign-residents-japan'],
  'trying-to-conceive': ['early-pregnancy-symptoms', 'maternal-health-handbook', 'danger-signs', 'procedures-money', 'childbirth-cost'],
  'weaning-food': ['vaccination-schedule', 'nursery-application', 'danger-signs', 'shopping', 'nursery-application-timing'],
  'omutsu-teikibin-tokyo': ['procedures-money', 'childbirth-cost', 'postpartum-deadlines', 'shopping', 'foreign-residents-japan'],
};

/** Related topics shown at the foot of each month page (4–5, intent-matched). */
export const MONTH_RELATED_TOPICS: Record<string, TopicSlug[]> = {
  'pregnancy-1': ['early-pregnancy-symptoms', 'morning-sickness', 'maternal-health-handbook', 'danger-signs', 'trying-to-conceive'],
  'pregnancy-3': ['maternal-health-handbook', 'morning-sickness', 'foreign-residents-japan', 'procedures-money', 'danger-signs'],
  'pregnancy-4': ['painless-delivery', 'satogaeri-delivery', 'childbirth-cost', 'procedures-money', 'danger-signs'],
  'pregnancy-5': ['parental-leave', 'shopping', 'nursery-application', 'childbirth-cost', 'satogaeri-delivery'],
  'pregnancy-6': ['shopping', 'nursery-application-timing', 'parental-leave', 'danger-signs', 'hospital-bag'],
  'pregnancy-7': ['hospital-bag', 'shopping', 'childbirth-cost', 'danger-signs', 'satogaeri-delivery'],
  'pregnancy-8': ['hospital-bag', 'satogaeri-delivery', 'painless-delivery', 'danger-signs', 'postpartum-deadlines'],
  'pregnancy-9': ['hospital-bag', 'postpartum-deadlines', 'shopping', 'danger-signs', 'parental-leave'],
  'pregnancy-10': ['hospital-bag', 'danger-signs', 'postpartum-deadlines', 'foreign-residents-japan', 'painless-delivery'],
  'postpartum-1': ['postpartum-deadlines', 'foreign-residents-japan', 'vaccination-schedule', 'procedures-money', 'danger-signs'],
};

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
