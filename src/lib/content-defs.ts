/**
 * Client-safe content definitions (month/topic metadata + date helpers).
 * Split from lib/content.ts so client components don't bundle the checklist-item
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
    introZh: '怀孕1个月（0〜3周）时，很多人还没察觉。验孕阳性后尽快预约妇产科，先看清孕吐怎么办、哪些是危险信号。',
    introEn: "Many people don't notice month 1 (weeks 0–3) yet. Once a test is positive, book an OB/GYN visit and learn the morning-sickness tips and danger signs first.",
  },
  {
    slug: 'pregnancy-3',
    labelJa: '妊娠3ヶ月',
    weeksJa: '8〜11週',
    weeksZh: '8〜11周',
    weeksEn: 'Weeks 8–11',
    introJa: '母子健康手帳の受け取りと妊婦健診の開始が中心。つわりのピークとも重なるので、無理のない過ごし方を二人で決めましょう。',
    introZh: '这段时间主要是领母子健康手册、开始产检。也正赶上孕吐最厉害的时候，和伴侣商量好，别硬撑。',
    introEn: "Centered on getting the Maternal and Child Health Handbook and starting prenatal checkups. Morning sickness peaks now, so agree on a pace that doesn't overdo it.",
  },
  {
    slug: 'pregnancy-4',
    labelJa: '妊娠4ヶ月',
    weeksJa: '12〜15週',
    weeksZh: '12〜15周',
    weeksEn: 'Weeks 12–15',
    introJa: '出産する病院を決め、出生前検査について話し合う時期。体調が落ち着いてきたら今後の手続きとお金の見通しも確認を。',
    introZh: '该定下准备生产的医院了，也和家人商量要不要做产前筛查。身体稳一点后，再看后面的手续和费用怎么安排。',
    introEn: "Time to choose a delivery hospital and discuss prenatal screening. Once you feel steadier, check the paperwork and money outlook too.",
  },
  {
    slug: 'pregnancy-5',
    labelJa: '妊娠5ヶ月',
    weeksJa: '16〜19週',
    weeksZh: '16〜19周',
    weeksEn: 'Weeks 16–19',
    introJa: '安定期に入り、職場への報告や産休手続きを進める時期。安産祈願と大物の下見もこの頃から。',
    introZh: '进入安定期，要告诉公司、办产假手续。安产祈愿、大件用品先去看看，也从这时开始。',
    introEn: "The stable period begins: tell your workplace and start maternity-leave paperwork. Safe-delivery prayers and scouting big items start around now.",
  },
  {
    slug: 'pregnancy-6',
    labelJa: '妊娠6ヶ月',
    weeksJa: '20〜23週',
    weeksZh: '20〜23周',
    weeksEn: 'Weeks 20–23',
    introJa: '胎動を感じ始める時期。大物を揃え始め、マタニティ歯科健診や貧血・便秘対策も忘れずに。',
    introZh: '开始能感觉到胎动了。大件用品陆续备起来，别忘了孕期牙科检查，贫血、便秘也要注意。',
    introEn: "You'll start feeling fetal movement. Begin gathering big items, and don't forget the maternity dental checkup and anemia/constipation care.",
  },
  {
    slug: 'pregnancy-7',
    labelJa: '妊娠7ヶ月',
    weeksJa: '24〜27週',
    weeksZh: '24〜27周',
    weeksEn: 'Weeks 24–27',
    introJa: '妊娠糖尿病スクリーニング（24〜28週頃）の時期。新生児用品は少量ずつ、出産育児一時金などの制度確認も。',
    introZh: '要做妊娠糖尿病筛查（约24〜28周）。新生儿用品少量先备，也确认生育育儿一次性补助（出産育児一時金）等制度。',
    introEn: "Gestational diabetes screening time (around weeks 24–28). Buy newborn items in small amounts and confirm benefits like the childbirth and childcare lump-sum allowance.",
  },
  {
    slug: 'pregnancy-8',
    labelJa: '妊娠8ヶ月',
    weeksJa: '28〜31週',
    weeksZh: '28〜31周',
    weeksEn: 'Weeks 28–31',
    introJa: '入院バッグを完成させ、両親学級に参加する時期。高額療養費制度の確認も済ませておきましょう。',
    introZh: '把住院包备好，去上双亲课堂。高额疗养费制度也一并问清。',
    introEn: "Finish the hospital bag and attend a parents' class. Confirm the high-cost medical expense system as well.",
  },
  {
    slug: 'pregnancy-9',
    labelJa: '妊娠9ヶ月',
    weeksJa: '32〜35週',
    weeksZh: '32〜35周',
    weeksEn: 'Weeks 32–35',
    introJa: 'ベビー用品の設置練習と備蓄、産後の分担決めが中心。名前の候補も絞っていきましょう。',
    introZh: '练一下婴儿用品怎么装，备些物资，商量好产后怎么分工。名字候选也慢慢缩小范围。',
    introEn: "Practice setting up baby gear, stock up, and decide postpartum roles. Narrow down name candidates too.",
  },
  {
    slug: 'pregnancy-10',
    labelJa: '妊娠10ヶ月',
    weeksJa: '36〜39週',
    weeksZh: '36〜39周',
    weeksEn: 'Weeks 36–39',
    introJa: 'いよいよ臨月。陣痛・破水時の対応と連絡先を確認し、買い足しは不足分だけに絞りましょう。',
    introZh: '快到预产期了。确认阵痛、破水时怎么办、打给谁，东西只补缺的。',
    introEn: "Almost there. Confirm what to do when contractions or water-breaking start, and only top up what's missing.",
  },
  {
    slug: 'postpartum-1',
    labelJa: '産後1ヶ月',
    weeksJa: '出産〜生後30日',
    weeksZh: '分娩〜出生后30天',
    weeksEn: 'Birth to day 30',
    introJa: '出生届（14日以内）・児童手当（15日以内）など期限のある手続きが集中する時期。母体の回復と授乳リズムの確立も最優先です。',
    introZh: '出生申报含出生日一共14天内，儿童津贴从出生日第二天起15天内。妈妈身体恢复、把哺乳节奏定下来，同样重要。',
    introEn: "Deadline paperwork clusters here: birth registration within 14 days including the birth day, and child allowance within 15 days from the day after birth. Recovery and feeding also come first.",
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
  | 'omutsu-teikibin-tokyo'
  | 'preterm-follow-up'
  | 'pediatric-chronic-disease'
  | 'food-in-pregnancy'
  | 'medicine-in-pregnancy';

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
  'postpartum-28', // 夜間・休日のこども医療電話相談（#8000）
  'childcare-41', // 乳児の発熱と受診の目安
  'childcare-28', // 安全な睡眠環境（SIDS・窒息予防）
  'postpartum-26', // 産後2週間健診（産後の出血・高血圧・血栓の危険サイン）
] as const;

export const TOPICS: TopicDef[] = [
  {
    slug: 'danger-signs',
    labelJa: '妊娠中の危険サイン｜様子を見ずに産院へ連絡する目安',
    introJa:
      '大量の出血（妊娠後期は少量でも、前置胎盤では量にかかわらず）、破水、胎動の減少、激しい頭痛など、様子を見ずに産院へ連絡すべきサイン、産後の体の危険サイン（出血・高血圧・血栓）、産後うつの観察と相談先、赤ちゃんの発熱時の受診目安をまとめました。迷ったらまずかかりつけの産院へ電話、重症の場合は119へ。このページは診断ではありません。',
    introZh: '大量出血（孕晚期少量也要联系，前置胎盘不管量多少）、破水、胎动减少、剧烈头痛——出现这些不要观望，马上联系准备生产的医院。还有产后身体的危险信号（出血、高血压、血栓）、产后抑郁怎么观察去哪求助，宝宝发烧什么时候去看医生。拿不准先给医院打电话，严重时打119。本页不是诊断。',
    introEn: "Signs to contact your maternity hospital about right away — heavy bleeding (even a small amount in late pregnancy, and any bleeding with placenta previa), water breaking, reduced fetal movement, severe headache — plus postpartum physical warning signs (bleeding, high blood pressure, blood clots), postpartum depression watch-points, and infant fever care. When in doubt, call your hospital first; call 119 if severe. This page is not a diagnosis.",
    keywordsJa: ['妊娠 危険サイン', '破水 対応', '胎動 減った', '産後うつ サイン', '赤ちゃん 発熱 受診'],
  },
  {
    slug: 'procedures-money',
    labelJa: '妊娠・出産の手続きとお金｜期限と金額を時系列で',
    introJa:
      '母子健康手帳、出生届（出生日を含めて14日以内）、児童手当（出生日の翌日から15日以内）、出産育児一時金など、妊活から育児までの手続きと給付金を時系列でまとめました。金額・期限は自治体により異なる場合があります。',
    introZh: '母子健康手册、出生申报（含出生日14天内）、儿童津贴（児童手当，从出生日第二天起15天内）、生育育儿一次性补助（出産育児一時金）等，从备孕到育儿的手续和补助，按时间顺序整理好了。金额和期限各市/区可能不一样。',
    introEn: "Paperwork and benefits from trying to conceive through childcare in timeline order: the Maternal and Child Health Handbook, birth registration (14 days including the birth day), child allowance (15 days from the day after birth), and the childbirth and childcare lump-sum allowance. Amounts and deadlines vary by municipality.",
    keywordsJa: ['出生届 14日', '児童手当 15日以内', '出産育児一時金', '妊婦支援給付金'],
  },
  {
    slug: 'shopping',
    labelJa: '出産準備の買い物｜買う時期と、まだ買わないもの',
    introJa:
      '妊娠月数ごとに「買うもの・まだ買わないもの」を整理しました。大物は下見から、入院バッグは妊娠8ヶ月（28〜31週）頃までに完成が目安です。',
    introZh: '按怀孕月份整理“该买的、还不用买的”。大件先去看看，住院包争取在怀孕8个月（28～31周）左右备好。',
    introEn: "What to buy — and what to wait on — by pregnancy month. Scout big items first; aim to finish the hospital bag by around month 8 (weeks 28–31).",
    keywordsJa: ['妊娠8ヶ月 買うもの', '出産準備 リスト', '入院バッグ 中身', 'ベビー用品 いつ買う'],
  },
  {
    slug: 'early-pregnancy-symptoms',
    labelJa: '妊娠初期の症状と受診の目安',
    introJa:
      '眠気・胸の張り・頻尿・便秘・つわりなど妊娠初期によくある変化をまとめました。これらは生理前や体調不良でも起こるため、症状だけで妊娠かどうかは判定できません。強い腹痛・出血・めまいがある場合は、検査薬の結果や健診を待たずに受診してください。本ページは一般的な情報であり、診断ではありません。',
    introZh: '嗜睡、胸胀痛、尿频、便秘、孕吐，这些孕初期常见的变化都整理在这里。月经前或身体不舒服时也会这样，光凭症状判断不了是不是怀孕。有强烈腹痛、出血、头晕时，别等验孕结果或产检，直接去看医生。本页只是一般信息，不是诊断。',
    introEn: "Common early-pregnancy changes — sleepiness, breast tenderness, frequent urination, constipation, nausea. These also happen before a period or when unwell, so symptoms alone can't confirm pregnancy. With severe abdominal pain, bleeding, or dizziness, seek care without waiting for a test result or checkup. This page is general information, not a diagnosis.",
    keywordsJa: ['妊娠初期 症状', '妊娠初期 いつから', '妊娠初期 おりもの', '生理前 妊娠初期 違い'],
  },
  {
    slug: 'morning-sickness',
    labelJa: 'つわり対策（食べ方・水分・受診ライン）',
    introJa:
      'つわりは妊娠5〜16週頃に多い症状です。少量頻回の食事とこまめな水分、におい対策、パートナーの分担をまとめました。水分が摂れない、尿が少ない、めまい、急な体重減少がある場合は妊娠悪阻の可能性があり、当日受診してください。24時間という数字は全国一律の基準としては確認できていないため、産院の案内に従ってください。我慢するものではありません。',
    introZh: '孕吐多在怀孕5〜16周左右。少量多餐、勤喝水、避开气味的办法、伴侣怎么分工，都写在这里。喝不下水、尿少、头晕、体重掉得快，可能是妊娠剧吐，要当天去看医生。24小时这个数字没有全国统一标准，按医院的说明来。孕吐不用硬忍。',
    introEn: "Morning sickness is common around weeks 5–16. Small frequent meals, steady fluids, smell countermeasures, and partner roles. If you can't keep fluids down, urinate little, feel dizzy, or lose weight quickly, it may be hyperemesis — seek care the same day. A 24-hour figure is not a nationwide standard; follow your facility. It is not something to just endure.",
    keywordsJa: ['つわり対策', 'つわり いつから いつまで', 'つわり 食べ物', '妊娠悪阻 受診'],
  },
  {
    slug: 'maternal-health-handbook',
    labelJa: '母子健康手帳のもらい方（妊娠届出・受診票・外国語版・紛失時）',
    introJa:
      '産院で妊娠を確認し心拍が確認できたら、住所地の市区町村へ妊娠届出をして母子健康手帳と妊婦健診の受診票を受け取ります。法律上の期限は「速やかに」で、週数の全国一律の決まりはありません。心拍確認後、早めに市区町村へ行き、窓口の目安は自治体に確認してください。窓口・予約・面談の有無、代理申請の可否、受診票の助成額は自治体により異なるため、事前に確認しましょう。',
    introZh: '国内常说的“建档”，在日本对应的是怀孕申报（妊娠届出）：在医院确认怀孕、看到胎心后，去住的地方的市/区役所办，领母子健康手册和产检补助券（受診票），没有全国统一的周数期限，确认胎心后尽快去办，窗口的参考时间向你住的市/区确认。中文版母子健康手册由你住的市/区发放，申报时说一声想要就行，有哪些语言、怎么发，各市/区不一样。国内说的“唐筛、大排畸、四维”在日本没有同名项目，接近的是NT测量、出生前检查（NIPT等）和中期超声，具体项目和时间向医院问清，本页不做诊断。柜台、预约、面谈、能不能代办、补助券能补多少，也各市/区不一样。',
    introEn: "Once a heartbeat is confirmed at your clinic, file a pregnancy notification with your municipality promptly. The legal duty is to file promptly; there is no nationwide week deadline. Ask your municipality for its usual timing. Offices, appointments, interviews, proxy applications, and voucher amounts vary by municipality, so check in advance.",
    keywordsJa: ['母子手帳 もらい方', '母子手帳 いつもらう', '妊娠届出書', '母子手帳 紛失', '外国語版 母子健康手帳'],
  },
  {
    slug: 'hospital-bag',
    labelJa: '入院バッグの中身リスト',
    introJa:
      '入院バッグの中身を、妊娠7ヶ月から臨月の最終確認まで時系列でまとめました。完成の目安は妊娠8ヶ月（28〜31週）頃まで。中身は陣痛バッグ・入院バッグ・退院用の三袋に分け、産院の持ち物リストで要否を確認してから買いましょう。',
    introZh: '住院包要装什么，按时间顺序整理：从怀孕7个月到临产前最后确认。争取怀孕8个月（28〜31周）左右备好，分成阵痛包、住院包、出院包三袋。先对照准备生产的医院的携带清单，确认要不要再买。',
    introEn: "What's in the hospital bag, in timeline order from month 7 to the final check before birth. Aim to finish by around month 8 (weeks 28–31), split into three bags — labor, hospital stay, and going home — and check your hospital's packing list before buying.",
    keywordsJa: ['入院バッグ 中身', '入院準備 リスト', '陣痛バッグ', '入院バッグ いつまでに', '出産 入院 持ち物'],
  },
  {
    slug: 'painless-delivery',
    labelJa: '無痛分娩の費用と予約時期',
    introJa:
      '無痛分娩の費用は自由診療で通常の分娩費用に加算され、金額は施設により大きく異なります。予約前に施設へ確認してください。実施施設は分娩取扱施設の約3割（2023年9月の調査）のため、希望する場合は妊娠初期の施設選びの時点で可否と予約枠を確認しましょう。東京都では、対象医療機関での出産、都内での妊娠届出と申請日までの都内住民登録、2025年10月1日以降の出産が条件で、最大10万円です。申請期限は出産日の翌日から1年以内です。',
    introZh: '无痛分娩是自费的，在普通分娩费用之外另外加，金额看医院差别很大，预约前问清。能做无痛分娩的医院约占能生孩子的医院的3成（2023年9月调查），想要的话，孕早期选医院时就问清能不能做、有没有预约名额。东京都对符合条件的人最高补助10万日元：指定医院分娩、在都内做怀孕申报并一直保持都内住民登记、2025年10月1日以后分娩，申请期限是出生日第二天起1年内。',
    introEn: "Epidural anesthesia for labor is charged on top of regular delivery fees as an elective cost; fees vary greatly by facility, so confirm before booking. Only about 3 in 10 delivery facilities offer it (September 2023 survey), so check availability and booking slots when choosing your hospital early in pregnancy. Tokyo offers up to ¥100,000 if you give birth at a listed hospital, filed the pregnancy notification in Tokyo and kept a Tokyo address until you apply, and the birth is on or after 1 October 2025. Apply within one year from the day after birth.",
    keywordsJa: ['無痛分娩 費用', '無痛分娩 いくら', '無痛分娩 予約 いつ', '無痛分娩 助成金 東京'],
  },
  {
    slug: 'parental-leave',
    labelJa: '産休・育休の手続きと給付金',
    introJa:
      '産休・育休の手続きを、職場への報告から復職準備までまとめました。産前休業は出産予定日の6週間前から、育児休業の申出は開始予定日の1か月前までが目安。育児休業給付金は休業開始から180日目まで賃金の67％、以降50％が目安です。2025年4月からは、夫婦とも対象期間に14日以上休むなどの条件で出生後休業支援給付金として13％が最大28日分上乗せされ、合計80％になる場合があります。',
    introZh: '产假、育儿假的手续，从告诉公司到准备回公司上班，都整理在这里。产前休假从预产期6周前开始，育儿假争取在开始前1个月申请。育儿休业给付金（育児休業給付金）在休假开始后180天内约为工资的67%，之后50%。2025年4月起，夫妻双方在规定期间各休14天以上等条件下，出生后休业支援给付金再加13%、最多28天，合计可达80%。',
    introEn: "Maternity and parental leave procedures, from telling your workplace to preparing to return. Maternity leave starts 6 weeks before the due date; apply for parental leave at least 1 month before it starts. The parental leave benefit is about 67% of wages for the first 180 days, then 50%. Since April 2025, when both parents take at least 14 days of leave in the eligible period, a post-birth leave support benefit adds 13% for up to 28 days, bringing the total to 80%.",
    keywordsJa: ['産休 手続き', '育休 手続き', '育児休業給付金 67%', '出産手当金', '産後パパ育休'],
  },
  {
    slug: 'childbirth-cost',
    labelJa: '出産費用はいくら？一時金50万円と自己負担',
    introJa:
      '出産費用の平均は約52万円、室料差額等を含む合計負担額は約59万円（厚生労働省集計・2024年度）で、出産育児一時金は原則50万円です。妊婦のための支援給付（胎児心拍確認後5万円、出産予定日の8週間前から胎児1人あたり5万円）や高額療養費制度、医療費控除まで、お金の項目を時系列でまとめました。2026年6月5日公布の改正法で、一時金は分娩費と出産時一時金に置き換わる予定です。2026年12月24日の医療保険部会で、開始は2028年2月、医療機関の基本単価55万円、助産所53万円、出産時一時金は2万円を基本に最大10万円とする議論の整理が了承されています。金額は告示と政令で決まります。いま出産する場合は、現行の原則50万円で考えてください。',
    introZh: '分娩费用平均约52万日元，加上单间差额等一共约59万日元（厚生劳动省2024年度统计），生育育儿一次性补助（出産育児一時金）原则上是50万日元。孕妇支援给付（确认胎心后5万日元，预产期前8周起每个胎儿5万日元）、高额疗养费制度、医疗费扣除，按时间顺序整理好了。2026年6月5日公布的改正法将把这笔补助改成分娩费加出产时一次性补助。2026年12月24日医疗保险部会整理：计划2028年2月开始，医院等医疗机构基本单价55万日元，助产所53万日元，出产时一次性补助以2万日元为底、最高10万日元。金额还要等告示和政令。现在分娩，先按现行的原则上50万日元算。',
    introEn: "Average childbirth cost is about ¥520,000, and about ¥590,000 including room charges (MHLW FY2024 figures), against a childbirth and childcare lump-sum allowance of ¥500,000 in principle. Money items in timeline order, from the pregnancy support payments (¥50,000 after a heartbeat is confirmed, then ¥50,000 per fetus from 8 weeks before the due date) to the high-cost medical expense system and medical expense deduction. Under the amendment promulgated on June 5, 2026, the lump sum is to become a delivery fee plus a cash payment. On 24 December 2026 the Medical Insurance Subcommittee approved a plan to start in February 2028, with a hospital base rate of ¥550,000, ¥530,000 at midwifery homes, and a cash payment of ¥20,000 rising to at most ¥100,000. The amounts still need a notice and a cabinet order. For a birth now, plan on the current ¥500,000.",
    keywordsJa: ['出産費用 平均', '出産育児一時金 50万円', '出産費用 自己負担', '妊婦支援給付金 5万円'],
  },
  {
    slug: 'nursery-application',
    labelJa: '保活の進め方（見学・申込時期）',
    introJa:
      '保活は妊娠中から始めるのが目安です。認可保育園の4月入園申込は前年秋（10〜12月頃、自治体により異なる）が一般的で、結果は1〜2月頃。見学・申込・慣らし保育から復職準備までをまとめました。未就園の0歳6か月〜3歳未満が月10時間まで使える「こども誰でも通園制度」（2026年4月から全国、就労要件なし、市区町村の認定が必要。令和8・9年度は条例で月3時間以上10時間未満の市区町村もある）もFAQで案内しています。',
    introZh: '保活（找保育园）最好怀孕时就开始。认可保育园4月入园一般在前一年秋天申请（约10〜12月，各市/区不一样），结果在1〜2月左右。从参观、申请、适应保育到准备回公司上班，都写在这里。没入园的6个月到未满3岁宝宝每月能用10小时的“こども誰でも通園制度”（2026年4月起全国实施，不要求家长上班，要先拿市/区认定；2026、2027年度有的市/区用条例把上限定在3小时以上、10小时以下），FAQ里也写了。',
    introEn: "Start nursery hunting (hokatsu) during pregnancy. Applications for April entry to licensed nurseries usually open the previous autumn (around October–December, varying by municipality), with results around January–February. Tours, application, settling-in care, and returning to work, in order. The FAQ also covers the nationwide any-child nursery system from April 2026 (6 months to under 3, not enrolled, up to 10 hours a month, no employment requirement, municipal certification needed; in FY2026 and FY2027 some municipalities may set 3 to under 10 hours by ordinance).",
    keywordsJa: ['保活 いつから', '保育園 申込 時期', '4月入園 申込', '保育園 見学'],
  },
  {
    slug: 'nursery-application-timing',
    labelJa: '保育園申込の時期はいつ？（4月入園・途中入園）',
    introJa:
      '認可保育園の4月入園申込は前年秋（10〜12月頃）が一般的で、結果は1〜2月頃。途中入園は空きが出た場合のみで、申込締切は自治体ごとに決まっています。0歳児クラスか1歳児クラスか、出生前申込の可否も含め、正確な時期は自治体により大きく異なるため「入園のしおり」と窓口で確認してください。見学から復職までの全体の進め方は保活ガイドにまとめています。',
    introZh: '认可保育园4月入园一般在前一年秋天申请（约10〜12月），结果在1〜2月左右。途中入园只有有空位时才行，申请截止各市/区自己定。进0岁班还是1岁班、能不能出生前申请，准确时间各市/区差别很大，看“入园指南”，也去柜台问。从参观到回公司上班的整体流程，见保活指南。',
    introEn: "Applications for April entry to licensed nurseries usually open the previous autumn (around October–December), with results around January–February. Mid-year entry depends on vacancies, and deadlines are set by each municipality. Exact timing, including age-0 versus age-1 class and applying before birth, varies greatly by municipality, so check the enrollment guide and the childcare desk. The full process from tours to returning to work is in the nursery-hunting (hokatsu) guide.",
    keywordsJa: ['保育園 申込 いつ', '保育園 途中入園 申込', '0歳 1歳 保育園 どちら', '保育園 出生前申込'],
  },  {
    slug: 'postpartum-deadlines',
    labelJa: '産後手続き期限カレンダー（出生届14日・児童手当15日）',
    introJa:
      '出産後の手続きは期限の短い順に進めます。健康保険の被扶養者届は協会けんぽでは出生から5日以内（健康保険組合は勤務先に確認）、出生届は出生日を含めて14日以内、児童手当は出生翌日から15日以内が原則です。外国籍の子が出生後60日を超えて日本にいる場合は、出生日から30日以内に在留資格を申請します。金額・必要書類は自治体・加入保険により異なるため、退院前に担当と窓口を決めておきましょう。',
    introZh: '生完孩子的手续按期限短的先办：健康保险被扶养者申报，协会健保原则上出生后5天内（健康保险组合的期限向单位确认）、出生申报含出生日14天内、儿童津贴（児童手当）一般从出生日的第二天起15天内。外国籍宝宝出生后在日本停留超过60天时，要在出生日起30天内申请在留资格。金额和材料看你住的市/区和保险，出院前先定好谁去哪个柜台。',
    introEn: "Postpartum paperwork in deadline order: Kyokai Kenpo dependent filing within 5 days of birth (confirm a health-insurance society deadline with the employer), birth registration within 14 days including the birth day, and child allowance within 15 days from the day after birth. If a foreign-national baby will stay in Japan more than 60 days, apply for status of residence within 30 days of birth. Amounts and documents vary by municipality and insurer, so assign owners and offices before discharge.",
    keywordsJa: ['産後 手続き 期限', '出生届 14日以内', '児童手当 15日以内', '赤ちゃん 健康保険 5日'],
  },
  {
    slug: 'satogaeri-delivery',
    labelJa: '里帰り出産スケジュール（予約・紹介状・受診票）',
    introJa:
      '里帰り出産は分娩予約が妊娠8〜12週頃から始まる施設もあり、里帰り先の初診は妊娠32〜34週頃までが目安の施設が多いです（施設の運用の目安で、全国共通の決まりではありません）。紹介状と母子健康手帳、妊婦健診受診票の償還払いの扱い、児童手当など住民地での申請、里帰りしない場合の産後サポートまでを時系列でまとめました。施設・自治体により異なるため事前確認が前提です。',
    introZh: '回老家分娩（里帰り出産）：有些医院怀孕8～12周就开始接分娩预约，老家那边的医院第一次看诊，很多要求在怀孕32～34周前。介绍信、母子健康手册、产检补助券先付后报销怎么处理、儿童津贴等在住民票所在地怎么申请、不回老家时产后能得到什么支持，都按时间顺序整理好了。医院和市/区各不一样，提前问清。',
    introEn: "Satogaeri (returning to family for birth): some facilities take delivery bookings from weeks 8-12, and the first visit at the satogaeri hospital is often by weeks 32-34. Referral letters, the handbook, voucher reimbursement, applying for child allowance at your registered address, and support if you do not return home — in timeline order. Rules vary by facility and municipality, so confirm in advance.",
    keywordsJa: ['里帰り出産 いつから', '里帰り出産 予約', '里帰り 紹介状', '妊婦健診 受診票 償還払い'],
  },
  {
    slug: 'foreign-residents-japan',
    labelJa: '在日外国人・国際カップルの妊娠・出産手続き',
    introJa:
      '在日外国人・国際カップルの妊娠から出産後の手続きをまとめました。妊娠届出と外国語版母子健康手帳、妊婦のための支援給付（胎児心拍確認後5万円、出産予定日の8週間前から胎児1人あたり5万円）、出生届14日以内、外国籍の子が60日を超えて日本にいる場合の在留資格取得30日以内、国籍・パスポートの確認まで。金額・期限・必要書類は自治体と入管、大使館・領事館の最新案内で確認してください。',
    introZh: '在日外国人、国际夫妻从怀孕到产后的手续：怀孕申报（妊娠届出）和中文版母子健康手册、孕妇支援给付（确认胎心后5万日元，预产期前8周起每个胎儿5万日元）、出生申报14天内。外国籍宝宝出生后在日本停留超过60天时，要在30天内申请在留资格。国籍和护照怎么确认，也写在这里。金额、期限和材料，以你住的市/区、入管、大使馆领事馆的最新说明为准。',
    introEn: "Pregnancy and birth procedures for foreign residents and international couples in Japan: pregnancy notification and a foreign-language Maternal and Child Health Handbook, pregnancy support payments (¥50,000 after a heartbeat is confirmed, then ¥50,000 per fetus from 8 weeks before the due date), birth registration within 14 days including the birth day, and nationality and passport checks. If a foreign-national baby will stay more than 60 days, apply for status of residence within 30 days of birth. Confirm amounts, deadlines and documents with your municipality, immigration, and embassy or consulate.",
    keywordsJa: ['外国人 出産 手続き 日本', '赤ちゃん 在留資格 30日', '外国語版 母子健康手帳', '国際結婚 出生届'],
  },
  {
    slug: 'vaccination-schedule',
    labelJa: '予防接種スケジュール（生後2か月から・副反応・遅れた場合）',
    introJa:
      '定期接種は生後2か月から五種混合・肺炎球菌・B型肝炎・ロタウイルスが始まります。ロタウイルス初回の標準的な接種期間は生後14週6日まで。過ぎた場合は定期接種の対象外になり、15週0日以降の初回は医師に相談してください。副反応と受診の目安、遅れた場合・同時接種・接種券をなくした場合、健診の時期までまとめました。接種券・費用・予約方法は自治体により異なります。',
    introZh: '定期疫苗从出生后2个月开始：五联、肺炎球菌、乙肝、轮状病毒。轮状病毒第一剂的标准接种期最晚到出生后14周6天当天（含当天）。过了这个期限就不属于定期接种，出生15周0天以后的第一剂要问医生。副反应和什么时候去看医生、晚打怎么办、能不能同时打、接种券丢了怎么办，还有宝宝体检的时间，都写在这里。接种券、费用和怎么预约，各市/区不一样。',
    introEn: "Routine vaccination starts at 2 months: 5-in-1, pneumococcal, hepatitis B, and rotavirus. The standard period for the first rotavirus dose is by 14 weeks 6 days. After that it is outside the routine schedule; ask a doctor about a first dose from 15 weeks 0 days. Side effects and when to seek care, delays, combined vaccination, lost vouchers, and health-check timing. Vouchers, costs, and booking vary by municipality.",
    keywordsJa: ['予防接種 スケジュール 生後2か月', 'ロタウイルス 14週6日', '予防接種 副反応 発熱', '予防接種 遅れた'],
  },
  {
    slug: 'trying-to-conceive',
    labelJa: '妊活チェックリスト（葉酸・風疹抗体・検査の目安）',
    introJa:
      '妊活の土台をまとめました。葉酸は食事に加えて400μg/日（妊娠1か月以上前〜妊娠3か月が目安）で、サプリ・強化食品には上限があります。風疹抗体は妊娠前に確認し、妻が接種した場合は接種後2か月程度の避妊が必要です（夫の接種後は不要）。ブライダルチェック、受診の目安期間、妊娠検査薬の判定時期まで。本ページは一般的な情報であり、診断ではありません。',
    introZh: '备孕先打好基础：叶酸除了饮食每天再吃400μg（大概从怀孕前1个月以上到怀孕3个月），补充剂和强化食品有上限。风疹抗体要在怀孕前确认，妻子打完疫苗后约2个月避孕（丈夫打完后不需要）。还有婚前检查、什么时候该去看医生、验孕棒什么时候测。本页只是一般信息，不是诊断。',
    introEn: "Trying-to-conceive basics: folic acid 400µg/day on top of food (from at least 1 month before to month 3 of pregnancy), with an upper limit for supplements and fortified foods. Check rubella antibodies before pregnancy, with about 2 months of contraception after the wife is vaccinated (ask a doctor about the husband after vaccination). Preconception checks, when to seek care, and pregnancy-test timing. This page is general information, not a diagnosis.",
    keywordsJa: ['妊活 チェックリスト', '葉酸 いつから 400μg', '風疹抗体 妊活', 'ブライダルチェック'],
  },
  {
    slug: 'weaning-food',
    labelJa: '離乳食はいつから？開始サインと月齢別の進め方',
    introJa:
      '離乳食は生後5〜6か月頃、首がすわり支えると座れる、食べ物に興味を示す、スプーンを押し出さない頃が開始の目安です。最初はなめらかなつぶしがゆを小さじ1から。月齢別の固さと回数、アレルギー対策と卵の進め方、食べない時期の見直し、はちみつなど避ける食材までまとめました。',
    introZh: '辅食从出生后5～6个月左右开始：脖子稳、扶着能坐、对食物感兴趣、勺子放进嘴里不往外推，就是开始的信号。先从顺滑的糊状粥小勺1勺（约5ml）开始。按月龄的硬度与次数、过敏怎么防与鸡蛋怎么加、不吃的时候怎么调整、蜂蜜等要避开的食材，都写在这里。',
    introEn: "Complementary foods (solids) start around 5-6 months: head steady, sits with support, shows interest in food, and does not push the spoon out. Start with a teaspoon of smooth mashed rice porridge. Texture and frequency by month, allergy care and egg progression, refusal phases, and foods to avoid such as honey.",
    keywordsJa: ['離乳食 いつから', '離乳食 開始 サイン', '離乳食 月齢別 進め方', '離乳食 食べない'],
  },
  {
    slug: 'omutsu-teikibin-tokyo',
    labelJa: 'おむつ定期便と赤ちゃんファースト（東京都・板橋区）',
    introJa:
      '「おむつ定期便」と東京都の「赤ちゃんファースト」は別制度です。下の対照とチェックリストで、対象・申請・期限を先に確認してください。金額と期限の詳細はFAQにまとめています。なお赤ちゃんファーストのポイント交換サイトは2026年11月17日から一時停止中です（再開日未定）。',
    introZh:
      '“尿布定期便”和东京都婴儿礼品卡（赤ちゃんファースト）是两套制度。先看下面的对照和申请清单，金额和期限细节见FAQ。婴儿礼品卡的积分兑换网站从2026年11月17日起暂时停站（重开未定）。',
    introEn:
      "Tokyo's diaper home-visit programs and Akachan First are different schemes. Use the comparison and checklist below first; amounts and deadlines are in the FAQ. The Akachan First points-exchange site has been suspended since November 17, 2026 (reopening undecided).",
    keywordsJa: ['おむつ定期便 赤ちゃんファースト', '東京都 おむつ定期便', '板橋区 おむつ定期便', '赤ちゃんファースト 申請', '赤ちゃんファースト いくら'],
  },
  {
    slug: 'preterm-follow-up',
    labelJa: '早産・低出生体重児の届出と未熟児養育医療・退院後のフォロー',
    introJa:
      '早産や低出生体重で生まれた場合の、低出生体重児の届出、未熟児養育医療、退院後の健診と自治体の訪問指導をまとめました。診断や治療方針は扱いません。手続きの前に産院と市区町村の案内を確認してください。',
    introZh: '早产或低出生体重时，低出生体重儿申报、未熟儿养育医疗、出院后的宝宝体检和你住的市/区上门访视，都整理在这里。不谈诊断和治疗方案。办之前先看准备生产的医院和市/区役所的说明。',
    introEn: 'Filing for a low-birth-weight baby, medical aid for immature infants, and follow-up checkups and municipal home visits after discharge. This page does not diagnose or set treatment. Check hospital and municipal guidance before applying.',
    keywordsJa: ['低出生体重児 届出', '未熟児養育医療', '早産 退院後'],
  },
  {
    slug: 'pediatric-chronic-disease',
    labelJa: '小児慢性特定疾病の医療費助成（申請窓口と指定医）',
    introJa:
      '小児慢性特定疾病の医療費助成は、対象疾病と重症度の基準を満たす児童について、指定医の医療意見書をもとに都道府県等が支給認定する制度です。対象年齢は原則18歳未満で、継続治療が必要と認められる場合は20歳未満を含みます。申請窓口と対象疾病は公式案内で確認してください。',
    introZh: '小儿慢性特定疾病医疗费补助：孩子符合规定的疾病和重症程度时，凭指定医生的医疗意见书，由都道府县等认定、发补助。年龄一般未满18岁，认定还要继续治疗的，可到未满20岁。去哪个柜台申请、哪些疾病符合，看官方说明。',
    introEn: 'Medical-cost aid for pediatric chronic specified diseases is certified by the prefecture or designated city based on a designated doctor’s opinion, for children who meet disease and severity criteria. Eligibility is generally under 18, or under 20 if continued treatment is recognized. Check official lists and desks before applying.',
    keywordsJa: ['小児慢性特定疾病 医療費助成', '小児慢性 申請', '指定医 医療意見書'],
  },
  {
    slug: 'food-in-pregnancy',
    labelJa: '妊娠中に食べていいもの・避けるもの（カフェイン・酒・生もの・魚）',
    introJa:
      'カフェインは日本に妊婦向け上限がなく、国際目安の1日200mg以下で飲み物の量を換算しました。酒は安全量が確立しておらず少量でも避けます。生ハム・加熱していないナチュラルチーズ・スモークサーモンはリステリア菌のため避け、中心75度1分の加熱で食べられるものは加熱します。水銀の多い魚は種類ごとに週の回数を分け、レバーとビタミンA入りサプリは上限2,700μgRAE/日で確認します。刺身・生卵・ハーブ・海藻は一律禁止ではなく、量と鮮度、相談の要否で分けました。買い物と調理は夫が担当できる形でまとめています。',
    introZh: '咖啡因日本没有给孕妇设上限，按国际参考每天200mg以下，把常见饮料的量换算好了。酒没有确立的安全量，少量也避开。生火腿、未加热天然奶酪、烟熏三文鱼因李斯特菌避开，能加热的加热到中心75度1分钟。高汞鱼按种类分每周次数，肝脏和含维生素A补充剂按上限2,700μgRAE/日确认。刺身、生鸡蛋、草药、海藻不是一律禁止，按量、新鲜度和要不要先咨询分好。采购和做饭都写成丈夫能接手的样子。',
    introEn: "Japan sets no caffeine limit for pregnancy, so drinks are converted against the international 200 mg/day guide. No safe amount of alcohol is established — avoid even small amounts. Raw ham, unheated natural cheese and smoked salmon are avoided for listeria; heat what can be heated to a 75°C core for 1 minute. High-mercury fish are split by species and weekly servings, and liver/vitamin-A supplements are checked against the 2,700 µg RAE/day limit. Sashimi, raw egg, herbs and seaweed are sorted by amount, freshness and whether to ask first. Shopping and cooking are written as jobs the husband can take over.",
    keywordsJa: ['妊娠中 食べていいもの', '妊婦 カフェイン 何杯', '妊娠中 避ける食べ物', '妊婦 魚 水銀', '妊娠中 チーズ 生ハム'],
  },
  {
    slug: 'medicine-in-pregnancy',
    labelJa: '妊娠中の薬の確認事項（風邪薬・痛み止め・胃薬・塗り薬・漢方）',
    introJa:
      '妊娠中の薬は、自己判断で止める・始めるのではなく、成分と妊娠週数を伝えて産科医・薬剤師に確認します。熱と痛みはアセトアミノフェンが第一候補、NSAIDsは妊娠後半期に避け、湿布も例外ではありません。風邪薬・胃薬・塗り薬・漢方・サプリは買う前に成分表で確認し、持病の処方薬は妊娠前から主治医と調整します。誤って飲んだ場合の相談先、授乳中の薬の確認方法まで、夫が陪同して確認できる形でまとめました。このページは一般的な情報であり、個別の用薬判断ではありません。',
    introZh: '孕期用药不是自行停或自行开始，而是把成分和怀孕周数告诉产科医生、药剂师确认。发烧疼痛第一候选是对乙酰氨基酚，NSAIDs孕后半期避开，膏药贴也不例外。感冒药、胃药、涂抹药、中药、补充剂买之前看成分表确认，慢性病处方药从怀孕前就和主治医生调整。误服时找谁、哺乳期用药怎么确认，都写成丈夫能陪着确认的样子。本页是一般信息，不是针对个人的用药判断。',
    introEn: "Pregnancy medicine is not stopped or started on your own: state the ingredients and pregnancy week and confirm with the obstetrician or pharmacist. Acetaminophen is first choice for fever and pain; NSAIDs are avoided in the second half of pregnancy, patches included. Cold, stomach, topical, kampo and supplement products are checked by ingredient label before buying, and chronic-disease prescriptions are adjusted with the treating doctor from before pregnancy. Includes where to call after a mistaken dose and how to confirm breastfeeding medicines, written so the husband can accompany the checks. General information, not individual medical judgment.",
    keywordsJa: ['妊娠中 薬 風邪薬', '妊婦 痛み止め アセトアミノフェン', '妊娠中 湿布', '妊娠中 漢方', '授乳中 薬'],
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
  'preterm-follow-up': [
    'pregnancy-56',
    'postpartum-33',
    'postpartum-2',
    'postpartum-3',
  ],
  'pediatric-chronic-disease': [
    'childcare-40',
    'childcare-7',
    'postpartum-3',
  ],
  'food-in-pregnancy': [
    'husband-84', // カフェイン200mg以下で数える
    'husband-85', // 酒を用意しない・誤飲時の伝え方
    'husband-86', // リステリア・トキソプラズマと加熱
    'pregnancy-8', // 冷蔵庫点検・生もの全般
    'husband-87', // 水銀の多い魚の週回数
    'husband-88', // レバー・ビタミンA・葉酸上限
    'husband-89', // 生卵・刺身・ハーブ・海藻の分け方
    'husband-90', // 鉄・カルシウム・ヨウ素・塩分の目安
    'husband-4', // 夕食を作り生ものを外す
  ],
  'medicine-in-pregnancy': [
    'husband-83', // 持病の処方薬を妊娠前に調整
    'prenatal_care-22', // 薬・漢方・サプリ一覧
    'pregnancy-33', // 薬リストを薬剤師に確認
    'husband-91', // 解熱鎮痛・アセトアミノフェン第一候補
    'husband-92', // 風邪薬の成分確認
    'husband-93', // 胃薬・便秘薬
    'husband-94', // 塗り薬・目薬・点鼻薬・抗真菌
    'husband-95', // 漢方・ハーブ・サプリ
    'husband-96', // 妊娠中のワクチン
    'husband-97', // 妊娠中の歯科治療
    'husband-98', // 誤って飲んだ場合の相談先
    'husband-99', // 授乳中の薬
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
  'preterm-follow-up': ['danger-signs', 'hospital-bag', 'postpartum-deadlines', 'vaccination-schedule', 'procedures-money'],
  'pediatric-chronic-disease': ['vaccination-schedule', 'procedures-money', 'danger-signs', 'weaning-food', 'nursery-application'],
  'food-in-pregnancy': ['medicine-in-pregnancy', 'morning-sickness', 'early-pregnancy-symptoms', 'danger-signs', 'trying-to-conceive'],
  'medicine-in-pregnancy': ['food-in-pregnancy', 'danger-signs', 'early-pregnancy-symptoms', 'morning-sickness', 'trying-to-conceive'],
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
