import type { Locale } from '@/lib/i18n/shared';
import type { TopicSlug } from '@/lib/content-defs';

/**
 * FAQ (docs/seo-plan.md §5): high-intent topics, 4+ questions each. 2026-12-21: childbirth-cost added and maternal-health-handbook extended from Xiaohongshu comment-section questions (overseas birth grant verified against MHLW/Kyokai Kenpo; NIPT/sex-disclosure answers state facility variance, no invented amounts).
 * Questions use search-word shapes (いつまで / いくら / どこで / 何が必要).
 * 2026-12-27: danger-signs / morning-sickness / nursery-application /
 * parental-leave added (12 topics, 50 questions). 2026-12-29: kodomo dare demo tsuen question added (51).
 * Answers only restate facts already present in the topic's checklist items
 * and intro — no new medical numbers. The same strings render visibly on the
 * page and in FAQPage JSON-LD, so the two can never drift apart.
 */
export interface TopicFaq {
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const TOPIC_FAQS: Partial<Record<TopicSlug, TopicFaq[]>> = {
  'postpartum-deadlines': [
    {
      question: {
        ja: '出生届はいつまでに、どこへ出しますか？',
        zh: '出生申报（出生届）要在几天内办？去哪里办？',
        en: 'By when, and where, do I file the birth registration?',
      },
      answer: {
        ja: '出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。病院で記入された出生証明書と母子健康手帳を持参してください。正当な理由なく遅れると、5万円以下の過料の対象になる場合があります。期限を過ぎても届出は受理されます。',
        zh: '含出生日一共14天内办：父母一方是日本籍时，交到本籍地、申报人住的地方、出生地这三处里任意一处的市/区役所柜台；父母都是外国籍时，交住所地或出生地的市/区役所。带上医院填好的出生证明书和母子健康手册。没有正当理由而交晚了，可能会被处以5万日元以下的过料（非刑事处罚）。逾期后申报仍会被受理。',
        en: 'Within 14 days including the birth day: at the municipal office of the registered domicile, the filer\u2019s address, or the place of birth if one parent is a Japanese national, or at the municipality of your address or of the place of birth if both parents are foreign nationals. Bring the birth certificate completed by the hospital and the Maternal and Child Health Handbook. Filing late without a valid reason can lead to a non-criminal penalty of up to ¥50,000. A late filing is still accepted.',
      },
    },
    {
      question: {
        ja: '児童手当はいつまでに申請しますか？いくらもらえますか？',
        zh: '儿童津贴（児童手当）几天内申请？能领多少？',
        en: 'By when do I apply for child allowance, and how much is it?',
      },
      answer: {
        ja: '出生翌日から15日以内の申請が原則で、遅れた月の分は原則受け取れません。金額は第1子・第2子で3歳未満が月15,000円、3歳から高校生年代までが月10,000円、第3子以降は月30,000円です。2024年10月から所得制限はなく、何人目の子でも対象です。何人目かは、監護相当・生計費の負担関係がある22歳年度末までの子の数で数えます。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。',
        zh: '一般要在出生第二天起15天内申请，晚交的月份一般不补发。金额：第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。2024年10月起不再看收入，第几个孩子都算。第几个孩子，按有监护和负担生活费关系、到满22岁那个年度末为止的孩子数来算。公务员向工作单位申请，其他人向住民票所在的市/区役所申请。',
        en: 'In principle within 15 days from the day after birth; months applied for late are generally not paid. For the first and second child it is \u00a515,000/month under age 3 and \u00a510,000/month from age 3 through high-school age; \u00a530,000/month from the third child onward. Since October 2024 there is no income limit, for any child. The count includes children through the fiscal year they turn 22 whom you care for or support. Public servants apply at work, others at their municipality of residence.',
      },
    },
    {
      question: {
        ja: '赤ちゃんの健康保険はいつまでに加入しますか？',
        zh: '宝宝的健康保险几天内要办好？',
        en: 'By when must the baby join health insurance?',
      },
      answer: {
        ja: '国民健康保険の届出は原則14日以内です。協会けんぽの被扶養者（異動）届は原則として出生から5日以内です。健康保険組合の期限、提出先、添付書類は勤務先に確認してください。1か月健診自体は自費または自治体の公費が中心です。健診と同時に保険診療（処方など）があり、マイナ保険証・資格確認書が未着の場合はいったん全額支払い、後日新しい資格確認書類で返金を受ける場合があります。',
        zh: '国民健康保险一般14天内申报。协会健保和健康保险组合，被扶养者（异动）届原则上都要在出生后5天内提交。交到哪里、要附什么材料，问工作单位。满月检查本身多为自费或市/区公费；如果检查时同时有保险诊疗（如开药），而个人编号保险证或资格确认书还没到，可能要先全额垫付，事后凭新证件退款。',
        en: 'National Health Insurance notification is in principle within 14 days. For both Kyokai Kenpo and health-insurance societies, the dependent filing is in principle within 5 days of birth; confirm the office and attachments with your employer. The 1-month checkup itself is usually self-paid or covered by the municipality; if insured care (such as a prescription) is given at the same visit before the My Number insurance card or eligibility certificate arrives, you may pay in full upfront and be refunded later with the new documents.',
      },
    },
    {
      question: {
        ja: '外国籍の赤ちゃんの在留資格はいつまでに申請しますか？',
        zh: '外国籍宝宝的在留资格几天内申请？',
        en: 'By when do I apply for a foreign-national baby\u2019s status of residence?',
      },
      answer: {
        ja: '出生後60日を超えて日本に住む場合は、出生日から30日以内に、住居地を管轄する地方出入国在留管理官署へ在留資格取得許可申請が必要です。「60日までは在留資格なしで滞在できる」と「申請は60日まででよい」は別です。',
        zh: '出生后要在日本住超过60天的话，从出生那天起30天内，向住址所在地管辖的入管申请在留资格取得许可。“60天内没有在留资格也能待”和“60天内申请就行”是两回事。',
        en: 'If the baby will stay in Japan beyond 60 days after birth, apply for permission to acquire status of residence within 30 days of birth at the regional immigration office for your address. Being allowed to stay 60 days without status is not the same as having 60 days to apply.',
      },
    },
  ],
  'satogaeri-delivery': [
    {
      question: {
        ja: '里帰り出産の予約はいつから必要ですか？',
        zh: '回老家分娩（里帰り）的预约什么时候开始？',
        en: 'When should I book a satogaeri delivery (giving birth near your parents)?',
      },
      answer: {
        ja: '分娩予約は妊娠8〜12週頃から問い合わせる施設もあり、里帰り枠の有無を早めに確認します。里帰り先の初診は妊娠32〜34週頃までが目安の施設が多いですが、施設により異なります（いずれも施設の運用の目安で、全国共通の決まりや公式の出典はありません）。',
        zh: '有些医院怀孕8～12周就开始接分娩预约，先早点问有没有回老家分娩的名额。回老家那边的医院第一次看诊，很多要求在怀孕32～34周前，具体看医院（都是医院各自的做法参考，没有全国统一规定、也没有官方出处）。',
        en: 'Some facilities take delivery bookings from around weeks 8\u201312, so check satogaeri slots early. The first visit at the satogaeri hospital is often by weeks 32\u201334, but this varies by facility (facility-practice guides, with no nationwide rule or official source).',
      },
    },
    {
      question: {
        ja: '里帰り先には何を持っていきますか？',
        zh: '去回老家那边的医院要带什么？',
        en: 'What do I bring to the satogaeri hospital?',
      },
      answer: {
        ja: '紹介状（診療情報提供書）と母子健康手帳、検査結果を持参し、重複検査を避けます。健診記録を一か所にまとめておくと、里帰り先でも経過を正確に伝えられます。',
        zh: '带介绍信（诊疗信息提供书）、母子健康手册和检查结果，免得重复做检查。产检记录都记在一处，到了老家那边的医院也能说清之前的经过。',
        en: 'Bring the referral letter (clinical information sheet), the Maternal and Child Health Handbook, and test results to avoid duplicate tests. Keeping checkup records in one place helps you explain your course accurately.',
      },
    },
    {
      question: {
        ja: '妊婦健診の受診票は里帰り先でも使えますか？',
        zh: '产检补助券（受診票）在回老家那边的医院能用吗？',
        en: 'Can I use prenatal checkup vouchers at the satogaeri hospital?',
      },
      answer: {
        ja: '受診票は住民票のある自治体のもののため、県外ではいったん自費で払い、後から償還払いを申請する場合があります。上限・期限・必要書類は自治体により異なるため、領収書と明細を必ず保管してください。',
        zh: '补助券是你住民票所在的市/区发的，跨县时可能要先自己付，之后再申请报销。能报多少、期限和材料各市/区不一样，收据和明细一定要留好。',
        en: 'Vouchers are issued by your municipality of residence, so outside the prefecture you may pay upfront and claim reimbursement later. Caps, deadlines, and required documents vary by municipality, so keep receipts and itemized statements.',
      },
    },
    {
      question: {
        ja: '里帰りしない場合、産後のサポートはどこで受けられますか？',
        zh: '不回老家的话，产后能在哪里得到支持？',
        en: 'If I don\u2019t return home, where can I get postpartum support?',
      },
      answer: {
        ja: '自治体の産後ケア事業（宿泊型・通所型・訪問型）で休息と授乳・育児相談を受けられます。対象時期・回数・自己負担・予約方法は自治体により異なるため、妊娠中に申請方法を確認しておきましょう。',
        zh: '你住的市/区有产后护理服务（住宿型、日间往返型、上门型），可以休息，也能咨询哺乳和育儿。什么时候能用、能用几次、自付多少、怎么预约，各市/区不一样，怀孕时先问清怎么申请。',
        en: 'Municipal postpartum care programs (overnight, day-visit, and home-visit types) offer rest and feeding/childcare consultation. Eligibility periods, session counts, costs, and booking vary by municipality, so check how to apply during pregnancy.',
      },
    },
  ],
  'foreign-residents-japan': [
    {
      question: {
        ja: '外国語版の母子健康手帳はどこでもらえますか？',
        zh: '中文版母子健康手册在哪里领？',
        en: 'Where do I get a foreign-language Maternal and Child Health Handbook?',
      },
      answer: {
        ja: '中国語・英語などの外国語版母子健康手帳は自治体が交付します。妊娠届出のときに希望を伝えてください。対応言語や、通常の手帳と併せて交付されるかどうかは自治体により異なります。',
        zh: '中文、英文等外语版母子健康手册由你住的市/区发放，怀孕申报（妊娠届出）时说一声想要就行。有哪些语言、会不会和普通版一起发，各市/区不一样。',
        en: 'Municipalities issue foreign-language editions (Chinese, English, and others). Ask when you file the pregnancy notification. Available languages and whether it is issued alongside the standard Maternal and Child Health Handbook vary by municipality.',
      },
    },
    {
      question: {
        ja: '赤ちゃんの在留資格はいつまでに、どこへ申請しますか？',
        zh: '宝宝的在留资格几天内申请？去哪里？',
        en: 'By when, and where, do I apply for the baby\u2019s status of residence?',
      },
      answer: {
        ja: '外国籍の子が出生後60日を超えて日本に住む場合は、出生日から30日以内に、住居地を管轄する地方出入国在留管理官署へ申請します。先に市区町村へ出生届（出生日を含め14日以内）を出し、必要書類をそろえてください。',
        zh: '外国籍宝宝出生后要在日本住超过60天的话，从出生那天起30天内，向住址所在地管辖的入管申请。先去市/区役所交出生申报（含出生日14天内），再备齐材料。',
        en: 'If a foreign-national baby will stay beyond 60 days, apply within 30 days of birth at the regional immigration office for your address. First file the birth registration with your municipality (within 14 days including the birth day) and gather the required documents.',
      },
    },
    {
      question: {
        ja: '子どもの国籍とパスポートはどこで確認しますか？',
        zh: '孩子的国籍和护照去哪里确认？',
        en: 'Where do I confirm the child\u2019s nationality and passport?',
      },
      answer: {
        ja: '国籍は親の国籍国の法律で決まります。日本で生まれただけでは日本国籍にはなりません。父母のどちらかが日本国籍でも、婚姻していない日本人の父が出生前に認知していない場合などは自動では取得しないため、市区町村に確認してください。出生登録の期限と必要書類は、国籍国の大使館・領事館で出産前に確認してください。',
        zh: '国籍看父母国籍国的法律。光在日本出生，不会自动有日本国籍。父母一方是日本籍时，一般出生就取得日本国籍；未婚的日本籍父亲若未在出生前认领，并不自动取得，向市/区役所确认。出生登记的期限和材料，生之前先向国籍国的大使馆、领事馆问清。',
        en: 'Nationality follows the parents’ countries’ laws. Birth in Japan alone does not confer Japanese nationality. A child with one Japanese parent usually acquires it at birth, but not if an unmarried Japanese father has not acknowledged the child before birth — confirm with your municipality. Check birth-registration deadlines and documents with your embassy or consulate before delivery.',
      },
    },
    {
      question: {
        ja: '妊婦のための支援給付はいくらですか？',
        zh: '孕妇支援给付（妊婦のための支援給付）有多少钱？',
        en: 'How much is the pregnancy support grant?',
      },
      answer: {
        ja: '1回目は胎児心拍の確認後に認定を受けて5万円（期限は心拍確認日から2年以内）、2回目は胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎なら合計10万円で、申請先は住民票のある市区町村です。',
        zh: '第一次5万日元在确认胎心后申请认定，期限是胎心确认日起2年内；第二次按胎儿数每个5万日元，预产期前8周起可申报胎儿数，期限是预产期前8周之日起2年内（提前分娩等情形起算不同，向市/区役所确认），单胎一共10万日元。向住民票所在的市/区役所申请。',
        en: '¥50,000 first, after certification once a heartbeat is confirmed, with a deadline of two years from that day; then ¥50,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality). That is ¥100,000 total for a single baby. Apply at your municipality of residence.',
      },
    },
  ],
  'vaccination-schedule': [
    {
      question: {
        ja: '予防接種はいつから始まりますか？何を受けますか？',
        zh: '宝宝疫苗什么时候开始打？打哪些？',
        en: 'When does vaccination start, and which vaccines?',
      },
      answer: {
        ja: '生後2か月から五種混合・肺炎球菌・B型肝炎・ロタウイルスの定期接種が始まります。自治体から届く接種券と予診票、母子健康手帳を持参してください。費用や予約方法は自治体・医療機関で確認しましょう。',
        zh: '出生后2个月开始打定期疫苗：五联、肺炎球菌、乙肝、轮状病毒。带上你住的市/区寄来的接种券、预诊票和母子健康手册。费用和怎么预约，向你住的市/区和医院问清。',
        en: 'Routine vaccination starts at 2 months: 5-in-1, pneumococcal, hepatitis B, and rotavirus. Bring the vouchers and pre-vaccination forms from your municipality and the Maternal and Child Health Handbook. Check costs and booking with your municipality and clinic.',
      },
    },
    {
      question: {
        ja: 'ロタウイルスの初回はいつまでですか？',
        zh: '轮状病毒第一剂最晚什么时候打？',
        en: 'By when must the first rotavirus dose be given?',
      },
      answer: {
        ja: 'ロタウイルス初回の標準的な接種期間は生後14週6日までです。過ぎた場合は定期接種の対象外になり、出生15週0日以降の初回は医師に相談してください。期限のあるものから最優先で予約してください。',
        zh: '轮状病毒第一剂的标准接种期最晚到出生后14周6天当天（含当天）。过了这个期限就不属于定期接种，出生15周0天以后的第一剂要问医生。有期限的疫苗先预约。',
        en: 'The standard period for the first rotavirus dose is by 14 weeks 6 days of age. After that it is outside the routine schedule; ask a doctor about a first dose from 15 weeks 0 days. Book deadline vaccines first.',
      },
    },
    {
      question: {
        ja: '接種後に熱が出たらどうしますか？',
        zh: '打完疫苗发烧了怎么办？',
        en: 'What if my baby gets a fever after vaccination?',
      },
      answer: {
        ja: '接種部位の赤み・腫れや発熱は副反応として起こり得ます。元気で水分がとれ、接種時に説明された経過の範囲なら様子を見られます。ぐったりする、けいれん、発熱が続く場合は受診し、生後間もない発熱は接種後でも速やかに相談・受診してください。生後3か月未満・38℃は全国一律の公式基準としては確認できていないため、#8000か小児科の案内に従ってください。',
        zh: '打针的地方红肿、发烧，都可能是副反应。精神好、能喝水，也在接种时说的正常范围里，可以先观察。没精神、抽搐、一直发烧，要去看医生；刚出生不久发烧，就算刚打完疫苗也要尽快咨询、去看医生。未满3个月、38℃不是全国统一标准，按#8000或儿科的说明来。',
        en: 'Redness or swelling at the injection site and fever can occur as side effects. If your baby is well, drinking, and within the course explained at vaccination, you can watch and wait. Seek care for lethargy, convulsions, or persistent fever; a fever in a very young baby needs prompt consultation even after vaccination. Under 3 months and 38°C are not a nationwide official cutoff; follow #8000 or your pediatrician.',
      },
    },
    {
      question: {
        ja: '予防接種が遅れたら最初からやり直しですか？',
        zh: '疫苗晚打了，要从头重打吗？',
        en: 'If vaccination is delayed, do we start over?',
      },
      answer: {
        ja: '遅れても、すでに受けた分は有効で続きから再開できます。最初からやり直しにはなりません。ただしワクチンごとに接種できる年齢の上限や公費で受けられる期間があるため、母子健康手帳を持って早めに小児科・自治体へ相談してください。',
        zh: '不用从头来。已经打的剂次还有效，接着往下打就行。但每种疫苗有能打的年龄上限和公费期间，带上母子健康手册，尽早问儿科和你住的市/区。',
        en: 'No \u2014 doses already given remain valid and you resume where you left off. But each vaccine has age limits and publicly funded periods, so consult your pediatrician or municipality early with the Maternal and Child Health Handbook.',
      },
    },
  ],
  'maternal-health-handbook': [
    {
      question: {
        ja: '母子健康手帳はいつ、どこでもらえますか？',
        zh: '母子健康手册什么时候领？在哪里领？',
        en: 'When and where do I get the Maternal and Child Health Handbook?',
      },
      answer: {
        ja: '産院で妊娠を確認し心拍が確認できたら、住所地の市区町村へ妊娠届出をして母子健康手帳と妊婦健診の受診票を受け取ります。法律上の期限は「速やかに」で、週数の全国一律の決まりはありません。心拍確認後、早めに市区町村へ行き、窓口の目安は自治体に確認してください。窓口・予約・面談の有無は自治体により異なるため事前に確認しましょう。',
        zh: '在准备生产的医院确认怀孕、看到胎心后，去住的地方的市/区役所办怀孕申报（妊娠届出），领母子健康手册和产检补助券（受診票），没有全国统一的周数期限，确认胎心后尽快去办，窗口的参考时间向你住的市/区确认。柜台、预约、面谈各市/区不一样，提前问清。',
        en: 'Once a heartbeat is confirmed at your clinic, file a pregnancy notification with your municipality to receive the Maternal and Child Health Handbook and prenatal checkup vouchers promptly. The legal duty is to file promptly; there is no nationwide week deadline. Ask your municipality for its usual timing. Offices, appointments, and interviews vary by municipality, so check in advance.',
      },
    },
    {
      question: {
        ja: '母子健康手帳の申請には何が必要ですか？',
        zh: '领母子健康手册要带什么？',
        en: 'What do I need to apply for the Maternal and Child Health Handbook?',
      },
      answer: {
        ja: '産院でもらう妊娠届出書、本人確認書類、マイナンバーが分かるものを持参します。代理申請の可否は自治体により異なります。',
        zh: '带准备生产的医院给的妊娠届出书、本人身份证件、能确认个人编号（マイナンバー）的材料。能不能让别人代办，各市/区不一样。',
        en: 'Bring the pregnancy notification form from your clinic, ID, and something showing your My Number. Whether a proxy can apply varies by municipality.',
      },
    },
    {
      question: {
        ja: '外国語版（中国語版）の母子健康手帳はどう申請しますか？',
        zh: '母子健康手册中文版怎么申请？',
        en: 'How do I apply for a foreign-language Maternal and Child Health Handbook?',
      },
      answer: {
        ja: '外国語版母子健康手帳は自治体が交付します。妊娠届出のときに希望を伝えてください。すでに通常版を受け取った後でも、自治体によっては追加で交付できる場合があります。健診の記録をどちらの手帳に書くかは産院と自治体の両方で確認し、受診時は両方を持参すると確実です。',
        zh: '外语版母子健康手册由你住的市/区发放，怀孕申报时说一声想要就行。已经领了普通版，有些市/区也能再补发一本。产检记录写在哪本上，准备生产的医院和你住的市/区都问一下，去产检时两本都带最稳妥。',
        en: 'Municipalities issue foreign-language editions; ask when filing the pregnancy notification. Some municipalities can issue one later even after the standard edition. Confirm with both your clinic and municipality which Maternal and Child Health Handbook records go in, and bring both to visits.',
      },
    },
    {
      question: {
        ja: '母子健康手帳をなくしたらどうしますか？',
        zh: '母子健康手册丢了怎么办？',
        en: 'What if I lose the Maternal and Child Health Handbook?',
      },
      answer: {
        ja: '交付した市区町村の窓口へ再交付の可否と手続きを相談してください。扱いは自治体により異なります。引っ越しや里帰りのときは、転入先・里帰り先で受診票がそのまま使えるか、交換や償還払いが必要かも事前に確認しましょう。',
        zh: '去发手册的市/区役所柜台问能不能补发、怎么办，各市/区做法不一样。搬家或回老家时，也提前问清补助券在新住处、老家那边能不能直接用，要不要换券或先付后报销。',
        en: 'Ask the issuing municipality about reissue; handling varies. When moving or returning home for birth, also check in advance whether vouchers work as-is at the new location or need exchange or reimbursement.',
      },
    },
    {
      question: {
        ja: 'NIPT（出生前検査）は保険がききますか？いくらかかりますか？',
        zh: 'NIPT（无创产前检测）能走保险吗？自费多少？',
        en: 'Does insurance cover NIPT? How much does it cost?',
      },
      answer: {
        ja: '出生前検査は多くが自己負担で、費用は医療機関により異なります。NIPTには認証施設と非認証施設があり、陽性の場合は確定検査が必要になることがあります。対象週数や分かる範囲も検査ごとに異なるため、受けるかどうかも含め、事前に産院で費用と内容を確認してください。本ページは一般的な情報であり、診断ではありません。',
        zh: '出生前检查大多自费，费用看医院。NIPT有有认证的医院/诊所，也有没认证的，结果阳性时可能要再做确诊检查。能在几周做、能知道什么，看具体检查。做不做都先提前向准备生产的医院问清费用和内容。本页只是一般信息，不是诊断。',
        en: 'Prenatal testing is mostly self-paid, and fees vary by facility. NIPT is offered at certified and non-certified facilities, and a positive result may require a confirmatory test. Eligible weeks and what each test can show also differ, so confirm cost and content with your clinic beforehand, including whether to test at all. This page is general information, not a diagnosis.',
      },
    },
    {
      question: {
        ja: '赤ちゃんの性別はいつ教えてもらえますか？',
        zh: '宝宝性别什么时候会告诉？',
        en: 'When will I be told the baby\u2019s sex?',
      },
      answer: {
        ja: '性別を伝えるかどうか・時期は施設の方針により異なります。超音波で確認できる時期でも、見え方によっては分からないことがあります。知りたい・知りたくないの希望は、健診のときに産院へ伝えておきましょう。',
        zh: '告不告诉性别、什么时候告诉，看医院的规定。就算到了超声可能看清的时候，也可能因为角度看不清。想知道或不想知道，产检时先跟准备生产的医院说。',
        en: 'Whether and when sex is disclosed depends on facility policy. Even at stages where ultrasound may show it, the view is not always clear. Tell your clinic at a checkup whether you want to know or not.',
      },
    },
  ],
  'trying-to-conceive': [
    {
      question: {
        ja: '葉酸はいつから、1日にいくらとりますか？',
        zh: '叶酸什么时候开始吃？每天多少？',
        en: 'When should I start folic acid, and how much per day?',
      },
      answer: {
        ja: '厚生労働省は、妊娠を計画する方などに通常の食事に加えて葉酸1日400μgを勧めています。目安は妊娠1か月以上前から妊娠3か月までです。サプリ・強化食品からの葉酸には上限があり、18〜29歳は900μg/日、30〜64歳は1,000μg/日が目安です。',
        zh: '厚生劳动省建议，打算怀孕的人除了日常饮食，每天再吃叶酸400μg，时间大概从怀孕前1个月以上到怀孕3个月。补充剂和强化食品里的叶酸有上限：18～29岁900μg/日、30～64岁1,000μg/日，供参考。',
        en: 'The Ministry of Health, Labour and Welfare recommends 400\u00b5g/day of folic acid on top of food for people planning pregnancy, from at least 1 month before to month 3 of pregnancy. Supplements and fortified foods have an upper limit: about 900\u00b5g/day at ages 18\u201329 and 1,000\u00b5g/day at 30\u201364.',
      },
    },
    {
      question: {
        ja: '風疹の抗体はいつ確認しますか？接種後はいつから妊活できますか？',
        zh: '风疹抗体什么时候确认？打完疫苗多久能备孕？',
        en: 'When do I check rubella antibodies, and when can we try after vaccination?',
      },
      answer: {
        ja: '風疹ワクチンは生ワクチンのため妊娠中は接種できず、抗体確認は妊娠前に済ませる必要があります。妻の抗体が低い場合は妊娠前に接種し、妻の接種後2か月程度は避妊が必要です。夫が接種した場合の避妊の要否は、開いた厚生労働省のQ&Aには書かれていないため、医師に確認します。夫も同じ時期に検査しましょう。',
        zh: '风疹疫苗是活疫苗，怀孕时不能打，抗体要在怀孕前确认。妻子抗体低的话孕前打，妻子打完后约2个月内要避孕；丈夫打完后要不要避孕，已打开的厚生劳动省问答没有写，问医生。丈夫也最好在同一时间检查。',
        en: 'The rubella vaccine is live and cannot be given during pregnancy, so check antibodies beforehand. If the wife\u2019s antibodies are low, she should be vaccinated before pregnancy, with about 2 months of contraception after her vaccination; whether contraception is needed after the husband is vaccinated is not stated on the MHLW Q&A page that was checked, so ask a doctor. Partners should be tested at the same time.',
      },
    },
    {
      question: {
        ja: 'ブライダルチェックはいくらかかりますか？',
        zh: '孕前检查（ブライダルチェック）要多少钱？',
        en: 'How much does a preconception (bridal) check cost?',
      },
      answer: {
        ja: '自費が中心で、金額は施設と項目で大きく変わります。予約前に施設へ確認しましょう。自治体の妊活・ブライダルチェック助成がある場合もあるため、予約前に市区町村の案内を確認しましょう。',
        zh: '基本自费，金额看医院和项目差别很大，预约前问医院。有些市/区有备孕、婚前检查补助，预约前先看你住的市/区役所的说明。',
        en: 'Mostly self-paid; cost varies greatly by facility and test items, so ask when booking. Some municipalities subsidize fertility/preconception checks, so check local guidance before booking.',
      },
    },
    {
      question: {
        ja: '妊娠しない場合、いつ受診すればよいですか？',
        zh: '一直怀不上，什么时候去看医生？',
        en: 'When should we seek care if pregnancy doesn\u2019t happen?',
      },
      answer: {
        ja: '避妊せず定期的に性生活があっても12か月妊娠しない場合は、夫婦で受診・検査を検討します。女性が35歳以上の場合は6か月程度が目安です。月経が極端に不規則、強い月経痛がある場合は時期を待たず相談してください。本ページは一般的な情報であり、診断ではありません。',
        zh: '没避孕、性生活规律，12个月还没怀孕，夫妻一起考虑去看医生、做检查。女性35岁以上，大概6个月就可以考虑。月经很不规律、痛经很厉害时别等，尽早咨询。本页只是一般信息，不是诊断。',
        en: 'If pregnancy does not occur after 12 months of regular unprotected intercourse, consider consultation and testing as a couple; about 6 months is the guide when the woman is 35 or older. With very irregular periods or severe menstrual pain, consult without waiting. This page is general information, not a diagnosis.',
      },
    },
  ],
  'childbirth-cost': [
    {
      question: {
        ja: '出産育児一時金50万円で出産費用は足りますか？',
        zh: '50万生育育儿一次性补助够付分娩费用吗？',
        en: 'Does the \u00a5500,000 childbirth and childcare lump-sum allowance cover the cost?',
      },
      answer: {
        ja: '平均では足りないことが多いです。厚生労働省2024年度集計では平均出産費用は約52万円、室料差額等を含む合計負担額は約59万円で、一時金は原則50万円です。地域・施設差が大きいため、産院の概算を早めに確認してください。2026年6月5日公布の改正法で、一時金は分娩費と出産時一時金に置き換わる予定です。2026年12月24日の医療保険部会で、開始は2028年2月、医療機関の基本単価55万円、助産所53万円、出産時一時金は2万円を基本に最大10万円とする議論の整理が了承されています。金額は告示と政令で決まります。いま出産する場合は、現行の原則50万円で考えてください。',
        zh: '平均来看多半不够。厚生劳动省2024年度统计：平均分娩费用约52万日元，加上单间差额等，一共要负担约59万日元，生育育儿一次性补助（出産育児一時金）原则上是50万日元。地区和医院差别大，尽早向准备生产的医院问大概要多少钱。2026年6月5日公布的改正法将把这笔补助改成分娩费加出产时一次性补助。2026年12月24日医疗保险部会整理：计划2028年2月开始，医院等医疗机构基本单价55万日元，助产所53万日元，出产时一次性补助以2万日元为底、最高10万日元。金额还要等告示和政令。现在分娩，先按现行的原则上50万日元算。',
        en: 'On average, often not. MHLW FY2024 figures put average childbirth cost at about ¥520,000 and about ¥590,000 including room charges, against a lump sum of ¥500,000 in principle. Regional and facility differences are large, so ask your hospital for an estimate early. Under the amendment promulgated on June 5, 2026, the lump sum is to be replaced by a delivery fee plus a cash payment. On 24 December 2026 the Medical Insurance Subcommittee approved a plan to start in February 2028, with a hospital base rate of ¥550,000, ¥530,000 at midwifery homes, and a cash payment of ¥20,000 rising to at most ¥100,000. The amounts still need a notice and a cabinet order. For a birth now, plan on the current ¥500,000.',
      },
    },
    {
      question: {
        ja: '海外（里帰り先の国）で出産しても一時金はもらえますか？',
        zh: '回国分娩，还能领日本的生育育儿一次性补助吗？',
        en: 'Can I claim the lump sum if I give birth overseas?',
      },
      answer: {
        ja: '出産時点で日本の公的医療保険の加入資格があれば、海外出産でも加入する保険者へ申請できます。海外施設は産科医療補償制度の対象外のため金額は48.8万円で、直接支払制度は使えず全額支払い後の申請になります。期限は出産日の翌日から2年以内で、海外医療機関の証明書・渡航が確認できる書類・外国語書類の日本語訳（翻訳者の署名等）が必要です。詳細は加入する保険者へ確認してください（厚生労働省・協会けんぽ、2026年12月確認）。',
        zh: '生的时候还保留日本公共医疗保险资格的话，在海外生也能向你加入的健康保险申请。海外的医院不在产科医疗补偿制度范围内，金额是48.8万日元；不能用直接支付，要先全额付清再申请。期限是生完第二天起2年内，材料包括海外医院的证明、能确认出境的文件、外语文件的日文翻译（要有译者签名等）。详情向你加入的健康保险问清（厚生劳动省、全国健康保险协会（協会けんぽ），2026年12月确认）。',
        en: 'Yes, if you hold Japanese public health insurance eligibility at the time of birth, you can claim from your insurer even for an overseas birth. Overseas facilities are outside the obstetric compensation scheme, so the amount is \u00a5488,000, and direct payment is unavailable \u2014 you pay in full and claim afterward. The deadline is two years from the day after birth; you need the overseas facility\u2019s certificate, proof of travel, and Japanese translations of foreign-language documents (with translator signature). Confirm details with your insurer (MHLW / Kyokai Kenpo, checked Dec 2026).',
      },
    },
    {
      question: {
        ja: '一時金はどう支払われますか？費用が安かったら差額は？',
        zh: '补助怎么付？费用比补助低，差额怎么办？',
        en: 'How is the lump sum paid, and what if costs are lower?',
      },
      answer: {
        ja: '直接支払制度では一時金が産院へ直接払われ、退院時は差額のみの支払いが中心です。支払い方式は施設で決まり、本人が自由に選べるわけではありません。費用が一時金より少なければ差額を保険者へ申請できます（期限は出産日の翌日から2年以内）。領収書と明細を保管してください。',
        zh: '用直接支付的话，补助直接付给准备生产的医院，出院时主要只付差额。用哪种付款方式由医院定，不是自己随便选。费用比补助低时，差额可以向你加入的健康保险申请（期限是生完第二天起2年内），收据和明细留好。',
        en: 'Under direct payment, the lump sum goes straight to the hospital and you mainly pay the difference at discharge. The payment method is set by the facility, not freely chosen. If costs are below the lump sum, you can claim the difference from your insurer within two years from the day after birth; keep receipts and itemized statements.',
      },
    },
    {
      question: {
        ja: '無痛分娩は保険がききますか？いくらかかりますか？',
        zh: '无痛分娩能走健康保险吗？要多少钱？',
        en: 'Does insurance cover epidural anesthesia for labor? How much is it?',
      },
      answer: {
        ja: '無痛分娩の麻酔費用は原則自己負担の加算で、金額は施設により大きく異なります。予約前に施設へ確認してください。東京都など自治体の助成がある場合もあります。対応の有無・時間帯・料金は施設により大きく異なるため、予約前に確認してください。',
        zh: '无痛分娩的麻醉费一般是自费、另外加的，金额看医院差别很大，预约前问清。东京都等有些地方可能有补助。做不做、什么时段做、收多少钱，看医院差别很大，预约前问清。',
        en: 'Epidural anesthesia for labor is in principle a self-paid add-on, and fees vary greatly by facility. Some municipalities, such as Tokyo, offer subsidies. Availability, hours, and fees vary by facility, so confirm before booking.',
      },
    },
  ],
  'omutsu-teikibin-tokyo': [
    {
      question: {
        ja: 'おむつ定期便と赤ちゃんファーストは同じ制度ですか？',
        zh: '尿布定期便和婴儿礼品卡（赤ちゃんファースト）是同一个制度吗？',
        en: 'Are diaper home visits (omutsu teikibin) and Akachan First the same program?',
      },
      answer: {
        ja: '別の制度です。赤ちゃんファーストは東京都の事業で、育児用品や子育てサービスを選べる10万円相当（2026年1月1日〜2027年3月31日生まれは＋3万円で13万円相当）のギフトカードが届き、専用サイトでおむつ等を選べる制度ですが、ポイント交換サイトは2026年11月17日から一時停止中です（再開日は未定、新規申請は受付中。詳細は下の申請の答えへ）。おむつ定期便は江戸川区・品川区など一部の区の見守り事業で、月1回程度の訪問でおむつ等を渡すもので、実施の有無は区ごとに異なります。品川区は「見守りおむつ定期便」（0歳児と養育者が対象、満1歳になる月まで月1回程度・最大12回、品川区公式ページ2026年10月1日更新で確認）。',
        zh: '不是。婴儿礼品卡（赤ちゃんファースト）是东京都的项目，会寄一张能换育儿用品和育儿服务的10万日元礼品卡（2026年1月1日～2027年3月31日出生的再加3万、合计13万日元），本来在专用网站上选尿布等，但积分兑换网站从2026年11月17日起暂时停站（重开日期未定，新申请仍可受理，细节见下面申请那一问）。尿布定期便（おむつ定期便）是江户川区、品川区等部分区的上门探访服务，每月约1次上门送尿布等，做不做看区。品川区是“守护尿布定期便（見守りおむつ定期便）”（对象为0岁宝宝和养育者，到满1岁那个月为止每月约1次、最多12次，已在品川区官方页面2026年10月1日更新版确认）。',
        en: 'No. Akachan First is a Tokyo program: a gift card worth ¥100,000 (¥130,000 for births from 1 January 2026 to 31 March 2027) to choose childcare goods and services, including diapers, on a dedicated site — but the points-exchange site has been suspended since November 17, 2026 (reopening date undecided; new applications are still accepted; see the application answer below). Omutsu teikibin is a home-visit service run by some wards such as Edogawa and Shinagawa, delivering diapers about monthly; availability differs by ward. Shinagawa\u2019s program covers babies under 1 and their caregivers, about monthly up to 12 visits until the month the baby turns 1 (confirmed on Shinagawa Ward\u2019s official page, updated October 1, 2026).',
      },
    },
    {
      question: {
        ja: '板橋区におむつ定期便はありますか？',
        zh: '板桥区有尿布定期便吗？',
        en: 'Does Itabashi Ward have a diaper delivery service?',
      },
      answer: {
        ja: '板橋区に家庭向けのおむつ定期便があるかは、区の窓口と公式ページで確認してください（保育園のおむつサブスクとは別です）。板橋区在住でも、出生日時点で都内に住所があれば東京都の赤ちゃんファーストの対象です。区独自の支援は板橋区公式ページと窓口で最新情報を確認してください。',
        zh: '板桥区有没有给家庭的尿布定期便，向区的柜台和官方页面确认（和保育园尿布订阅是两回事）。住在板桥区、孩子出生时住址在东京都内的话，还是能领东京都的婴儿礼品卡（赤ちゃんファースト）。区自己的支持政策，看板桥区官方页面和柜台的最新信息。',
        en: "Ask Itabashi Ward's desk and official pages whether a home diaper-delivery program exists (separate from nursery diaper subscriptions). Itabashi residents are still eligible for Tokyo's Akachan First if the child had a Tokyo address at birth. Check the ward's official pages and desk for ward-specific support.",
      },
    },
    {
      question: {
        ja: '赤ちゃんファーストはいくらもらえますか？申請期限はいつですか？',
        zh: '婴儿礼品卡（赤ちゃんファースト）能领多少？申请期限到什么时候？',
        en: 'How much is Akachan First, and what is the application deadline?',
      },
      answer: {
        ja: '10万円相当のギフトカードで、2026年1月1日〜2027年3月31日生まれは3万円相当が上乗せされ合計13万円相当です。2026年度生まれ（2026年4月1日〜2027年3月31日）の申請期限は2027年9月15日、カードの初回登録期限は2028年1月31日、商品申込は登録から6か月以内かつ2028年2月28日までです。年度により変わるため公式案内で確認してください。',
        zh: '是价值10万日元的礼品卡；2026年1月1日～2027年3月31日出生的再加3万日元，合计13万日元。2026年度出生（2026年4月1日～2027年3月31日）的申请期限是2027年9月15日，卡的首次注册期限是2028年1月31日，商品要在注册后6个月内订、且不晚于2028年2月28日。每年可能变，看官方说明。',
        en: 'A gift card worth ¥100,000, plus ¥30,000 for births from January 1, 2026 to March 31, 2027 (¥130,000 total). For FY2026 births (April 1, 2026–March 31, 2027): apply by September 15, 2027, register the card by January 31, 2028, and order within 6 months of registration and by February 28, 2028. This changes by fiscal year, so check official guidance.',
      },
    },
    {
      question: {
        ja: '赤ちゃんファーストはどう申請しますか？',
        zh: '婴儿礼品卡（赤ちゃんファースト）怎么申请？',
        en: 'How do I apply for Akachan First?',
      },
      answer: {
        ja: '018サポート（月額5,000円）の申請時に同時申請するのが基本で、同時申請が済んでいれば赤ちゃんファースト側のフォームは不要です。重複申請は審査が遅れる原因になります。審査後おおむね4か月程度でギフトカードが届きます。ただしポイント交換サイトは、委託事業者のサーバーへの不正アクセスのため2026年11月17日から一時停止中で、再開日は未定です。不正に取得されたQUOカードPayは補填（再発行）され、ポイントの有効期限は延長される予定と東京都が案内しています。新規申請自体は受け付けています。登録・注文の手順は再開後に東京都の案内で確認してください（2026年12月30日確認）。令和8年12月28日17時から令和9年1月4日9時までは、新規申請の受付も一時休止します。里親等や転出入など同時申請の対象外の場合は、それぞれの公式ページから申請してください。',
        zh: '一般在申请东京都018支援金（018サポート，每月5,000日元）时一起申请，一起申请办完，就不用再填婴儿礼品卡（赤ちゃんファースト）的表单。重复申请会拖慢审查。审查后约4个月礼品卡会寄到。但积分兑换网站因承包商服务器遭未授权访问，从2026年11月17日起暂时停站，重开日期未定。被非法获取的QUO Card Pay已补发，积分有效期将延长，东京都已这样公告。新申请本身仍在受理。注册和订货的步骤，等重开后看东京都的说明（2026年12月30日确认）。2026年12月28日17时到2027年1月4日9时，新申请也暂停受理。寄养父母（里親）、搬入搬出等不能一起申请的人，分别去各自的官方页面申请。',
        en: 'Apply together with 018 Support (¥5,000/month); once the joint application is done, no separate Akachan First form is needed. Duplicate applications delay screening. The gift card arrives about 4 months after screening. However, the points-exchange site has been suspended since November 17, 2026 after unauthorized access to the contractor\u2019s server, and the reopening date is undecided. Tokyo states that QUO Card Pay obtained fraudulently has been reissued and point expiry will be extended. New applications are still being accepted. Check Tokyo\u2019s guidance for registration and ordering steps once the site reopens (checked December 30, 2026). New applications are also paused from 17:00 on December 28, 2026 until 09:00 on January 4, 2027. Cases excluded from joint application, such as foster parents or moving in/out, apply via each official page.',
      },
    },
  ],
  // 2026-12-27 audit P1-1: four high-intent topics added. Answers restate
  // only the topics' checklist items/intros (danger-signs: pregnancy-34/65/
  // 67, childcare-41, postpartum-28; morning-sickness: pregnancy-6/7/33;
  // nursery-application: pregnancy-73, childcare-11/12; parental-leave:
  // pregnancy-70/15, postpartum-6/7).
  'danger-signs': [
    {
      question: {
        ja: 'どんな症状なら様子を見ずに産院へ連絡しますか？',
        zh: '出现什么症状不要观望，要马上联系准备生产的医院？',
        en: 'Which symptoms mean calling the hospital right away, not waiting?',
      },
      answer: {
        ja: '大量の出血、鮮血、血の塊、強い腹痛、休んでも続く規則的なお腹の張り、水のようなものが流れ続ける破水の疑い、胎動が明らかに減った・感じられない場合はすぐ連絡してください。妊娠後期は少量の出血でもすぐ連絡し、前置胎盤と言われている場合は量にかかわらず出血があればすぐ連絡します。激しい頭痛、視界のかすみやチカチカ、急なむくみ、右上腹部の痛みは妊娠高血圧の危険サインです。息苦しさ、胸の痛み、けいれん、意識がもうろうとする場合は119へ電話してください。高熱・寒気も産院へすぐ連絡し、重症なら119です。本ページは診断ではありません。',
        zh: '大量出血、鲜血、血块、强烈腹痛、休息也不停的规律肚子发紧、像水一样一直流疑似破水、胎动明显减少或感觉不到——这些马上联系医院。孕晚期哪怕少量出血也要马上联系；被告知是前置胎盘的，不管量多少，只要出血就马上联系。剧烈头痛、看东西模糊或闪光、突然水肿、右上腹痛，是妊娠高血压的危险信号。呼吸困难、胸痛、抽搐、意识模糊时，直接打119。高烧、发冷也要马上联系医院，严重时打119。本页不是诊断。',
        en: 'Call right away for heavy bleeding, fresh blood or clots, severe abdominal pain, regular tightening of the belly that continues despite rest, suspected water breaking (fluid that keeps flowing), or clearly reduced or absent fetal movement. Severe headache, blurred or flashing vision, sudden swelling, and upper-right abdominal pain are warning signs of hypertensive disorders of pregnancy. In late pregnancy, call right away even for a small amount of bleeding; with placenta previa, call for any bleeding regardless of amount. For breathlessness, chest pain, convulsions, or confusion, call 119. For high fever and chills, contact your hospital immediately, and call 119 if severe. This page is not a diagnosis.',
      },
    },
    {
      question: {
        ja: '破水したかもしれません。陣痛がなくても連絡しますか？',
        zh: '可能破水了。没有阵痛也要联系医院吗？',
        en: 'I may have broken my waters. Do I call even without contractions?',
      },
      answer: {
        ja: '陣痛がなくても、昼夜を問わず連絡するのが原則です。少量ずつ漏れる場合は尿やおりものと区別が難しいため、疑った時点で産院へ電話してください。感染予防のため入浴・シャワー・ウォシュレット・タンポンは避け、清潔なナプキンを当てます。破れた日時、量、色、においをメモして伝え、自分で運転せず、母子健康手帳と入院バッグを持参してください。37週未満の破水は早産期の管理対象です。',
        zh: '没有阵痛也要联系，不分昼夜，这是原则。少量慢慢漏时很难和尿、分泌物分清，一怀疑就给医院打电话。为防感染，不要洗澡、淋浴、用智能马桶冲洗或用卫生棉条，垫上干净的卫生巾。记下破水的时间、量、颜色、气味，电话里告诉医院；不要自己开车，带上母子健康手册和住院包。37周前破水属于早产期管理对象。',
        en: 'Yes — call day or night even without contractions. A slow leak is hard to tell from urine or discharge, so phone your hospital as soon as you suspect it. To prevent infection, avoid baths, showers, bidet washing, and tampons; use a clean pad. Note the time, amount, color, and smell and report them; do not drive yourself, and bring the Maternal and Child Health Handbook and hospital bag. Water breaking before 37 weeks is managed as preterm.',
      },
    },
    {
      question: {
        ja: '胎動が減った気がします。カウントしてから連絡しますか？',
        zh: '感觉胎动变少了。要先数完胎动再联系医院吗？',
        en: 'Fetal movement feels reduced. Should I count first, then call?',
      },
      answer: {
        ja: '数え終わるのを待たず、「いつもより明らかに弱い・少ない」と感じたらすぐ産院へ連絡してください。胎動カウントはリラックスした姿勢で動きを10回感じるまでの時間を計る方法で、妊娠28週以降に行うことが多く、妊娠末期の平均は約21分程度とされますが、赤ちゃんの睡眠周期で大きく変わります。「何分以上で異常」という統一した基準はないため、自分の産院のやり方を健診で確認してください。',
        zh: '不要等数完。觉得“明显比平时弱、比平时少”，马上联系准备生产的医院。数胎动的方法是放松躺着或坐着，数宝宝动10次要多久，多从怀孕28周起做；孕晚期平均约21分钟，但受宝宝睡眠周期影响，差别很大。没有“超过几分钟就是异常”的统一标准，产检时问清你医院的做法。',
        en: 'Do not wait to finish counting — if movement feels clearly weaker or less than usual, call your hospital right away. Fetal movement counting times how long 10 movements take in a relaxed position, often from week 28; the late-pregnancy average is about 21 minutes but varies greatly with the baby\u2019s sleep cycle. There is no single \u201cover X minutes is abnormal\u201d standard, so confirm your hospital\u2019s method at a checkup.',
      },
    },
    {
      question: {
        ja: '赤ちゃんが発熱しました。夜間・休日はどこへ相談しますか？',
        zh: '宝宝发烧了。夜里、休息日去哪里咨询？',
        en: 'My baby has a fever. Where do I consult at night or on holidays?',
      },
      answer: {
        ja: '生後間もない発熱がある場合は、元気そうでも速やかに受診・相談してください。生後3か月未満・38℃は全国一律の公式基準としては確認できていないため、#8000か小児科の案内に従ってください。けいれん、呼吸が苦しそう、反応が弱い、水分が取れずぐったりする場合は119番へ連絡します。夜間・休日は#8000（こども医療電話相談）や自治体の救急案内を使えます。受付時間は地域により異なります。受診時は母子健康手帳、マイナ保険証または資格確認書、医療証を持参してください。',
        zh: '刚出生不久发烧，就算看起来有精神也要尽快咨询、去看医生。未满3个月、38℃不是全国统一标准，按#8000或儿科的说明来。抽搐、呼吸费劲、反应弱、喝不下水没精神时，打119。夜里和休息日可以打#8000（儿童医疗电话咨询，こども医療電話相談）或用你住的市/区的急救指引，受理时间各地区不一样。去看医生时带母子健康手册、个人编号保险证或资格确认书、医疗证。',
        en: 'A fever in a very young baby needs prompt consultation or care even if the baby seems well. Under 3 months and 38°C are not a nationwide official cutoff; follow #8000 or your pediatrician. Call 119 for convulsions, labored breathing, weak responsiveness, or lethargy with poor fluid intake. At night and on holidays, use #8000 (children\u2019s medical phone consultation) or your municipality\u2019s emergency guidance; hours vary by region. Bring the Maternal and Child Health Handbook, My Number insurance card or eligibility certificate, and municipal child medical card.',
      },
    },
  ],
  'morning-sickness': [
    {
      question: {
        ja: 'つわりはいつからいつまでですか？軽い・ないのは異常ですか？',
        zh: '孕吐从什么时候到什么时候？很轻或没有，正常吗？',
        en: 'When does morning sickness start and end? Is little or none abnormal?',
      },
      answer: {
        ja: 'つわりは妊娠5〜16週頃に多い症状です。つわりが軽い・ないこと自体は異常ではありません。不安なら健診で確認してください。',
        zh: '孕吐多在怀孕5～16周左右。孕吐很轻、甚至没有，本身不是异常。不放心的话，产检时问一下。',
        en: 'Morning sickness is common around weeks 5\u201316. Having little or no morning sickness is not in itself abnormal; ask at a checkup if you are worried.',
      },
    },
    {
      question: {
        ja: 'つわりのとき、食べ方と水分はどう工夫しますか？',
        zh: '孕吐时，吃东西和喝水有什么办法？',
        en: 'How should I eat and drink during morning sickness?',
      },
      answer: {
        ja: '空腹で悪化しやすいため、少量を頻回に食べ、枕元にクラッカーなど食べやすいものを置きます。冷たいもの、酸味のあるもの、炭水化物が通りやすい人もいます。無理に栄養バランスを整えなくてよい時期です。水分は一口ずつこまめに取りましょう。におい対策として換気し、調理や買い物、家事はパートナーが引き受けると休めます。',
        zh: '空腹时更容易难受，少量多餐，枕边放点饼干等容易吃的东西。有些人吃凉的、酸的、主食类更容易咽下去。这个时期不用硬凑营养均衡。水一小口一小口勤喝。开窗通风避开气味，做饭、买菜、家务让伴侣接手，能多休息。',
        en: 'An empty stomach often makes it worse, so eat small amounts frequently and keep something easy, like crackers, by the bed. Cold foods, sour foods, and carbohydrates go down more easily for some people; this is not a time to force balanced nutrition. Sip fluids little and often. Ventilate against smells, and let your partner take over cooking, shopping, and housework so you can rest.',
      },
    },
    {
      question: {
        ja: 'つわりで受診すべき目安は？薬は飲めますか？',
        zh: '孕吐到什么程度要去看医生？能吃药吗？',
        en: 'When should morning sickness be seen by a doctor? Can I take medicine?',
      },
      answer: {
        ja: '水分が摂れない、尿が濃い・少ない、立ちくらみ、吐血、腹痛・発熱があれば当日受診してください。24時間や1週間で2kgといった数字は全国一律の基準としては確認できていないため、産院の案内に従ってください。妊娠前体重から5%以上減って水分が口から摂れない場合や、尿中ケトン体が強く出続ける場合は、それぞれ妊娠悪阻として点滴などの治療を検討する目安になります（両方そろうまで待たないでください）。吐き気止めなど使える薬もあるため、我慢せず産院に相談してください。市販薬は自己判断で飲まないでください。',
        zh: '喝不下水、尿颜色深或尿少、站起来头晕、吐血、腹痛或发烧——当天去看医生。24小时、一周瘦2公斤这些数字没有全国统一标准，按医院的说明来。比怀孕前体重瘦了5%以上、又喝不下水，或者尿酮体持续强阳性，任一情况都是妊娠剧吐要考虑输液等治疗的参考（不要等两样都齐了才去）。有能用的止吐药，别硬忍，向准备生产的医院咨询。非处方药不要自己决定吃。',
        en: 'Seek care the same day if you cannot keep fluids down, urine is dark or scant, you feel dizzy on standing, vomit blood, or have abdominal pain or fever. Figures such as 24 hours or 2 kg in a week are not a nationwide standard; follow your facility. Losing over 5% of pre-pregnancy weight while unable to take fluids by mouth, or persistently strongly positive urine ketones, each on its own is a guide for considering hyperemesis treatment such as IV fluids — do not wait for both. Anti-nausea medicines exist, so consult your hospital instead of enduring it; do not take over-the-counter medicine on your own judgment.',
      },
    },
    {
      question: {
        ja: 'つわりの時期、パートナーは何をすればいいですか？',
        zh: '孕吐时期，伴侣具体做什么？',
        en: 'During morning sickness, what exactly should the partner do?',
      },
      answer: {
        ja: '料理・買い物・掃除・洗濯・ゴミ出しをパートナーが引き受け、妻が横になれる時間を確保します。においに敏感になるため強い香りの料理や香水を避け、換気も担当します。食べられそうなものを少量ずつ冷蔵庫に置き、食べられない日は無理に食べさせず、水分を一口ずつ勧めます。水が飲めない、尿が少ない、めまい、急な体重減少があれば、産院への電話と受診の付き添いを担いましょう。',
        zh: '做饭、买菜、打扫、洗衣、倒垃圾由伴侣接手，保证妻子能躺下休息的时间。对气味敏感，避开味道重的菜和香水，通风也由伴侣负责。能吃的东西少量常备在冰箱，吃不下的日子不硬劝吃，水一小口一小口递。喝不下水、尿少、头晕、体重掉得快时，负责给医院打电话、陪着去看医生。',
        en: 'The partner takes over cooking, shopping, cleaning, laundry, and trash, and protects time for her to lie down. Sensitivity to smells is common, so avoid strongly scented cooking and perfume, and handle ventilation too. Keep small amounts of whatever might go down in the fridge; on days nothing does, do not push food, and offer fluids a sip at a time. If fluids will not stay down, urine is scant, or there is dizziness or rapid weight loss, handle calling the hospital and accompanying the visit.',
      },
    },
  ],
  'nursery-application': [
    {
      question: {
        ja: '保活はいつから始めますか？4月入園の申込時期は？',
        zh: '保活（找保育园）什么时候开始？4月入园什么时候申请？',
        en: 'When should nursery hunting start? When are April-entry applications?',
      },
      answer: {
        ja: '保活は妊娠中から始めるのが目安です。認可保育園の4月入園申込は前年秋（10〜12月頃、自治体により異なる）が一般的で、結果は1〜2月頃です。4月入園を目指す場合、夏頃から募集要項の確認と見学を始めましょう。出産時期によっては妊娠中の申込や見学が必要になります。',
        zh: '保活最好怀孕时就开始。认可保育园4月入园一般在前一年秋天申请（约10～12月，各市/区不一样），结果在1～2月左右。想4月入园的话，夏天左右开始看招生说明、参观保育园。看生产时间，有时怀孕时就要申请、参观。',
        en: 'Start during pregnancy. Applications for April entry to licensed nurseries usually open the previous autumn (around October\u2013December, varying by municipality), with results around January\u2013February. For April entry, start checking enrollment guides and touring around summer. Depending on your due date, applying or touring while pregnant may be necessary.',
      },
    },
    {
      question: {
        ja: '認可保育園と認可外保育施設、申込先はどう違いますか？',
        zh: '认可保育园和认可外保育设施，申请的地方有什么不同？',
        en: 'How do applications differ for licensed and unlicensed nurseries?',
      },
      answer: {
        ja: '認可保育園は自治体に認可され自治体が入園調整を行う園で、自治体へ申し込みます。保育料は主に世帯の市町村民税所得割額で決まります。認可外保育施設は施設へ直接申し込みます。幼稚園は3歳からが中心で預かり保育の有無を確認し、認定こども園は保育と教育の両方を行います。入所の指数（点数）や希望園の書き方は自治体の「入園のしおり」が基準です。',
        zh: '认可保育园是市/区认可、由市/区统一调配入园的园，向市/区申请。保育费主要按家庭的市町村民税所得割额（按收入算的部分）定。认可外保育设施直接向设施申请。幼稚园以3岁起为主，要确认有没有延时托管（預かり保育）；认定儿童园（認定こども園）保育和教育都做。入园指数（点数）和希望园怎么写，以你住的市/区的“入园指南”为准。',
        en: 'Licensed nurseries are approved by the municipality, which coordinates placement; you apply to the municipality, and fees are based mainly on the household\u2019s municipal inhabitant tax income levy. Unlicensed facilities take applications directly. Kindergartens mainly start at age 3 (check extended care), and certified childcare centers provide both care and education. Points (index) and how to list preferred nurseries follow your municipality\u2019s enrollment guide.',
      },
    },
    {
      question: {
        ja: '保育園の見学では何を見ますか？何園くらい回りますか？',
        zh: '参观保育园看什么？大概看几家？',
        en: 'What should I look at on nursery tours, and how many?',
      },
      answer: {
        ja: '見学は妊娠中期の体調が安定した時期に、2〜3園を回ると比較しやすくなります。送迎の動線と開園時間を実際に確かめ、保育時間、延長保育、給食・アレルギー対応、園庭や通園のしやすさを比べましょう。申込時期、必要書類、指数（優先順位）の考え方は、自治体の保育担当窓口や子育てガイドで先に確認してください。',
        zh: '参观放在孕中期身体稳定的时候，看2～3家比较容易对比。实际走一遍接送路线，确认开园时间，再比较保育时间、延时保育、伙食和过敏应对、园庭、去园方不方便。申请时间、要交的材料、指数（优先顺序）怎么算，先向你住的市/区保育窗口或育儿指南问清。',
        en: 'Touring 2\u20133 nurseries in mid-pregnancy, when you feel stable, makes comparison easier. Walk the drop-off route, check opening hours, and compare care hours, extended care, meals and allergy handling, the playground, and commute ease. Confirm application timing, required documents, and how points (priority) work with your municipality\u2019s childcare desk or parenting guide first.',
      },
    },
    {
      question: {
        ja: '保育園の申込書類で注意することは？',
        zh: '保育园申请材料有什么要注意的？',
        en: 'What should I watch for in nursery application documents?',
      },
      answer: {
        ja: '申込期間と必要書類は自治体ごとに異なります。「入園のしおり」で締切と提出先を確認してください。就労証明書は勤務先の発行に時間がかかるため早めに依頼し、記載漏れがないか点検します。希望園は通える範囲で複数書き、提出前に申込書の全ページの写しを保管してください。育児休業給付金の支給期間延長の確認で必要になる場合があります。2025年4月から延長の確認が厳しくなり、落選を目的とした申込では給付金の延長は認められません。',
        zh: '申请期间和材料各市/区不一样，看“入园指南”确认截止日期和交到哪里。就劳证明（就労証明書）公司开具要花时间，尽早申请，检查有没有漏填。希望园在能接送的范围内多写几家，提交前把申请书每一页都复印留底——确认育儿休业给付金延长时可能要用。2025年4月起延长确认变严了，以落选为目的的申请，补助不会延长。',
        en: 'Periods and documents differ by municipality; check deadlines and where to submit in the enrollment guide. Employment certificates take time for employers to issue, so request early and check for omissions. List several nurseries within commuting range, and keep copies of every page before submitting — they may be needed to confirm extension of the parental leave benefit. Since April 2025 that confirmation is stricter, and applications made in order to be rejected do not qualify for extension.',
      },
    },
    {
      question: {
        ja: '保育園に通っていなくても預けられますか？（こども誰でも通園制度）',
        zh: '没上保育园，也能临时托吗？（こども誰でも通園制度）',
        en: 'Can a child who is not enrolled use a nursery for a few hours a month?',
      },
      answer: {
        ja: '2026年4月から全国で「こども誰でも通園制度」が始まりました。対象は生後6か月から3歳未満で、保育園・幼稚園などに通っていない子です。保護者の就労要件はなく、月10時間まで利用できます。令和8・9年度は、条例で月3時間以上10時間未満にしている市区町村もあります。利用にはまず市区町村の認定を受ける必要があり、利用できる施設や空き状況は自治体により異なります。',
        zh: '2026年4月起，全国开始了“こども誰でも通園制度”。对象是出生后6个月到未满3岁、没上保育园或幼儿园的孩子。不要求家长上班，每月最多用10小时。2026、2027年度，有的市/区用条例把每月上限定在3小时以上、10小时以下。利用前要先拿到你住的市/区的认定，能用的设施和有没有空位，各市/区不一样。',
        en: 'The nationwide Kodomo Dare demo Tsuen (any-child nursery) system started in April 2026. It covers children from 6 months to under 3 who do not attend nursery or kindergarten. There is no parental employment requirement, and use is capped at 10 hours a month. In FY2026 and FY2027, some municipalities may set the monthly limit between 3 and under 10 hours by ordinance. Municipal certification is needed first, and available facilities and vacancies vary by municipality.',
      },
    },
  ],
  'parental-leave': [
    {
      question: {
        ja: '産休（産前・産後休業）はいつから取れますか？',
        zh: '产假（产前、产后休假）从什么时候开始？',
        en: 'When does maternity leave start?',
      },
      answer: {
        ja: '産前休業は出産予定日の6週間前（多胎は14週間前）から本人の請求で取得でき、産後休業は原則8週間就業できません（6週経過後は本人の請求と医師の許可で一部可能）。取得方法と給与・手当の扱いは人事に確認してください。',
        zh: '产前休假从预产期6周前开始（多胎14周前），本人申请就能休；产后休假原则上8周不能上班（满6周后，本人申请并经医生许可，可以部分上班）。怎么申请、工资和补助怎么处理，向人事确认。',
        en: 'Prenatal leave can be taken on request from 6 weeks before the due date (14 weeks for multiples); postnatal leave is in principle 8 weeks without work (after 6 weeks, partial work is possible on request with a doctor\u2019s permission). Confirm how to take it and how pay and allowances are handled with HR.',
      },
    },
    {
      question: {
        ja: '育児休業の申出はいつまでにしますか？産後パパ育休は？',
        zh: '育儿假最晚什么时候申请？产后爸爸育儿假呢？',
        en: 'By when do I apply for parental leave? What about post-birth partner leave?',
      },
      answer: {
        ja: '育児休業の申出は開始予定日の1か月前までに会社へ行います。遅れると会社が開始日を指定できるため、早めに出しましょう。出生時育児休業（産後パパ育休）は出生後8週間以内に最大28日まで2回に分けて取得でき、申出期限は原則開始の2週間前までです。会社の規程も確認してください。',
        zh: '育儿假要在开始前1个月向公司申请。晚了，公司可以指定开始日期，所以尽早交。出生时育儿假（産後パパ育休）在出生后8周内最多休28天，可以分2次，申请期限原则上是开始前2周。公司的规定也确认一下。',
        en: 'Apply to your employer at least 1 month before parental leave starts; if late, the employer may set the start date, so apply early. Post-birth partner leave can be taken within 8 weeks of birth, up to 28 days split into two periods, with application in principle 2 weeks before it starts. Check your company\u2019s rules too.',
      },
    },
    {
      question: {
        ja: '育児休業給付金はいくらですか？上乗せで80％になる条件は？',
        zh: '育儿休业给付金（育児休業給付金）有多少钱？加到80%的条件是什么？',
        en: 'How much is the parental leave benefit? When does the top-up reach 80%?',
      },
      answer: {
        ja: '雇用保険の被保険者が育休を取る場合、休業開始から180日目まで賃金の67％、181日目以降は50％が目安で、上限・下限があります。初回申請の期限は原則、育休開始日から4か月を経過する日の属する月の末日までで、事業主経由でハローワークへ申請し、その後も原則2か月ごとに申請が必要です。2025年4月からは、対象期間（父親は出生後8週間以内、母親は産後休業終了後から出生後16週間以内。起算は出産予定日と出生日の遅い方）に夫婦とも14日以上休むなどの条件で、出生後休業支援給付金として13％が最大28日分上乗せされ、67％と合わせて80％になる場合があります。配偶者が無業・自営・産後休業中などの例外では、配偶者の休業は要件になりません。',
        zh: '加入雇用保险的人休育儿假，补助在休假开始后180天内约为工资的67%，第181天起50%，有上限和下限。第一次申请的期限原则上是育儿假开始日起满4个月那个月的月末，通过公司向Hello Work（ハローワーク）申请，之后原则上每2个月申请一次。2025年4月起，在规定期间（父亲是出生后8周内，母亲是产后休假结束后到出生后16周内，起算取预产期和出生日较晚的一天）夫妻双方各休14天以上等条件下，出生后休业支援给付金再加13%、最多28天，和67%合计可达80%。配偶没工作、自营或正在休产后假等例外情况，配偶休不休不是条件。',
        en: 'For employment-insurance members on parental leave, the benefit is about 67% of wages for the first 180 days and 50% from day 181, with caps and floors. The first application is in principle due by the end of the month in which 4 months pass from the leave start, filed through the employer to Hello Work (the public employment office), then in principle every 2 months. Since April 2025, when both parents take at least 14 days of leave in the eligible period (fathers within 8 weeks of birth; mothers from the end of postnatal leave to 16 weeks after birth, counted from the later of the due date and birth date), a post-birth leave support benefit adds 13% for up to 28 days, bringing the total to 80%. Where a spouse is not working, self-employed, or on postnatal leave, the spouse\u2019s leave is not required.',
      },
    },
    {
      question: {
        ja: '出産手当金はいくらですか？誰が対象ですか？',
        zh: '出产手当金（产假工资补助）有多少钱？谁能领？',
        en: 'How much is the maternity allowance, and who is eligible?',
      },
      answer: {
        ja: '出産手当金は健康保険加入者が産休で休んだ期間の所得補償で、支給額は標準報酬日額の3分の2に休業日数を掛けた額が目安です。対象は勤務先の健康保険に加入し、産前42日（多胎98日）から産後56日までの休業で給与が支払われない場合などです。国民健康保険と被扶養者には原則支給されません。申請は産後に勤務先経由が一般的です。退職後に受けられるのは、退職日まで継続して1年以上加入し（任意継続被保険者期間を除く）、退職時にすでに出産手当金を受給中か受給できる状態で、退職日に出勤していない場合だけです。「退職後6か月以内の出産」は出産育児一時金の条件で、出産手当金にはありません。',
        zh: '出产手当金是给加入健康保险的人在产假期间的收入补偿，金额约为标准报酬日额的三分之二乘以休假天数。对象是加入公司健康保险、产前42天（多胎98天）到产后56天的休假期间没有工资等情况。国民健康保险和被扶养者原则上没有。申请一般在产后通过公司办。离职后还能领的，只有这一种情况：离职前连续加入1年以上（任意继续保险的期间不算），离职时已经在领出产手当金、或已经达到能领的状态，而且离职当天没有上班。“分娩在离职后6个月内”是生育育儿一次性补助（出産育児一時金）的条件，不是出产手当金的。',
        en: 'The maternity allowance compensates income during maternity leave for health-insurance members: about two-thirds of the standard daily remuneration times leave days. It covers cases such as members of employee health insurance unpaid during leave from 42 days before birth (98 for multiples) to 56 days after. National Health Insurance members and dependents are in principle not eligible. Applications usually go through the employer after birth. After leaving a job, it remains payable only if you were insured continuously for at least a year up to your last day (excluding voluntary continuation coverage), were already receiving it or eligible to receive it when you left, and did not work on your last day. The \u2018birth within 6 months of leaving\u2019 condition belongs to the childbirth and childcare lump-sum allowance, not this allowance.',
      },
    },
  ],

};

export function faqsForTopic(slug: TopicSlug, lang: Locale): { question: string; answer: string }[] {
  return (TOPIC_FAQS[slug] ?? []).map((f) => ({ question: f.question[lang], answer: f.answer[lang] }));
}
