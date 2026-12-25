import type { Locale } from '@/lib/i18n/shared';
import type { TopicSlug } from '@/lib/content-defs';

/**
 * FAQ (docs/seo-plan.md §5): high-intent topics, 4+ questions each. 2026-12-21: childbirth-cost added and maternal-health-handbook extended from Xiaohongshu comment-section questions (overseas birth grant verified against MHLW/Kyokai Kenpo; NIPT/sex-disclosure answers state facility variance, no invented amounts).
 * Questions use search-word shapes (いつまで / いくら / どこで / 何が必要).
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
        ja: '出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。病院で記入された出生証明書と母子健康手帳を持参してください。遅れると過料の対象になる場合があります。',
        zh: '含出生日一共14天内办：父母一方是日本籍时，交到本籍地、申报人住的地方、出生地这三处里任意一处的市/区役所柜台；父母都是外国籍时，交住所地或出生地的市/区役所。带上医院填好的出生证明书和母子健康手册。交晚了可能会被罚钱（过料）。',
        en: 'Within 14 days including the birth day: at the municipal office of the registered domicile, the filer\u2019s address, or the place of birth if one parent is a Japanese national, or at the municipality of your address or of the place of birth if both parents are foreign nationals. Bring the birth certificate completed by the hospital and the maternal health handbook. Filing late can result in a fine.',
      },
    },
    {
      question: {
        ja: '児童手当はいつまでに申請しますか？いくらもらえますか？',
        zh: '儿童津贴（児童手当）几天内申请？能领多少？',
        en: 'By when do I apply for child allowance, and how much is it?',
      },
      answer: {
        ja: '出生翌日から15日以内の申請が原則で、遅れた月の分は原則受け取れません。金額は第1子・第2子で3歳未満が月15,000円、3歳から高校生年代までが月10,000円、第3子以降は月30,000円です。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。',
        zh: '一般要在出生第二天起15天内申请，晚交的月份一般不补发。金额：第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。公务员向工作单位申请，其他人向住民票所在的市/区役所申请。',
        en: 'In principle within 15 days from the day after birth; months applied for late are generally not paid. For the first and second child it is \u00a515,000/month under age 3 and \u00a510,000/month from age 3 through high-school age; \u00a530,000/month from the third child. Public servants apply at work, others at their municipality of residence.',
      },
    },
    {
      question: {
        ja: '赤ちゃんの健康保険はいつまでに加入しますか？',
        zh: '宝宝的健康保险几天内要办好？',
        en: 'By when must the baby join health insurance?',
      },
      answer: {
        ja: '国民健康保険の届出は原則14日以内、社会保険は出生後速やかに勤務先へ被扶養者（異動）届を出します。1か月健診自体は自費または自治体の公費が中心です。健診と同時に保険診療（処方など）があり、マイナ保険証・資格確認書が未着の場合はいったん全額支払い、後日新しい資格確認書類で返金を受ける場合があります。',
        zh: '国民健康保险一般14天内申报；社会保险要在出生后尽快向公司交被扶养者（异动）届。满月检查本身多为自费或地方政府公费；如果检查时同时有保险诊疗（如开药），而个人编号保险证或资格确认书还没到，可能要先全额垫付，事后凭新证件退款。',
        en: 'National Health Insurance notification is in principle within 14 days; for employee insurance, file the dependent change form with your employer promptly after birth. The 1-month checkup itself is usually self-paid or covered by the municipality; if insured care (such as a prescription) is given at the same visit before the My Number insurance card or eligibility certificate arrives, you may pay in full upfront and be refunded later with the new documents.',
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
        zh: '回老家生娃（里帰り）的预约什么时候开始？',
        en: 'When should I book a satogaeri delivery?',
      },
      answer: {
        ja: '分娩予約は妊娠8〜12週頃から問い合わせる施設もあり、里帰り枠の有無を早めに確認します。里帰り先の初診は妊娠32〜34週頃までが目安の施設が多いですが、施設により異なります。',
        zh: '有些医院怀孕8～12周就开始接分娩预约，先早点问有没有回老家生娃的名额。回老家那边的医院第一次看诊，很多要求在怀孕32～34周前，具体看医院。',
        en: 'Some facilities take delivery bookings from around weeks 8\u201312, so check satogaeri slots early. The first visit at the satogaeri hospital is often by weeks 32\u201334, but this varies by facility.',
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
        en: 'Bring the referral letter (clinical information sheet), the maternal health handbook, and test results to avoid duplicate tests. Keeping checkup records in one place helps you explain your course accurately.',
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
        zh: '你住的市/区有产后护理服务（住宿型、通所型、访问型），可以休息，也能咨询哺乳和育儿。什么时候能用、能用几次、自付多少、怎么预约，各市/区不一样，怀孕时先问清怎么申请。',
        en: 'Municipal postpartum care programs (overnight, day-visit, and home-visit types) offer rest and feeding/childcare consultation. Eligibility periods, session counts, costs, and booking vary by municipality, so check how to apply during pregnancy.',
      },
    },
  ],
  'foreign-residents-japan': [
    {
      question: {
        ja: '外国語版の母子健康手帳はどこでもらえますか？',
        zh: '中文版母子健康手册在哪里领？',
        en: 'Where do I get a foreign-language maternal health handbook?',
      },
      answer: {
        ja: '中国語・英語などの外国語版母子健康手帳は自治体が交付します。妊娠届出のときに希望を伝えてください。対応言語や、通常の手帳と併せて交付されるかどうかは自治体により異なります。',
        zh: '中文、英文等外语版母子健康手册由你住的市/区发放，建档（妊娠届出）时说一声想要就行。有哪些语言、会不会和普通版一起发，各市/区不一样。',
        en: 'Municipalities issue foreign-language editions (Chinese, English, and others). Ask when you file the pregnancy notification. Available languages and whether it is issued alongside the standard handbook vary by municipality.',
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
        ja: '国籍は親の国籍国の法律で決まります。日本で生まれただけでは日本国籍にはなりません（父母のどちらかが日本国籍の場合を除く）。出生登録の期限と必要書類は国籍国の大使館・領事館で出産前に確認してください。',
        zh: '国籍看父母国籍国的法律。光在日本出生，不会自动有日本国籍（父母一方是日本国籍的除外）。出生登记的期限和材料，生之前先向国籍国的大使馆、领事馆问清。',
        en: 'Nationality is determined by the law of the parents\u2019 country; being born in Japan alone does not confer Japanese nationality (unless a parent is Japanese). Check birth-registration deadlines and documents with your embassy or consulate before delivery.',
      },
    },
    {
      question: {
        ja: '妊婦支援給付金はいくらですか？',
        zh: '孕妇支援补助（妊婦支援給付金）有多少钱？',
        en: 'How much is the pregnancy support grant?',
      },
      answer: {
        ja: '1回目は妊娠届出時の認定で5万円（期限は心拍確認日から2年以内）、2回目は胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎なら合計10万円で、申請先は住民票のある市区町村です。',
        zh: '第一次5万日元在建档时申请认定，期限是胎心确认日起2年内；第二次按胎儿数每个5万日元，预产期前8周起可申报胎儿数，期限是预产期前8周之日起2年内（提前分娩等情形起算不同，向市/区役所确认），单胎一共10万日元。向住民票所在的市/区役所申请。',
        en: '\u00a550,000 first, certified at pregnancy registration with a deadline of two years from the day the heartbeat was confirmed, and then \u00a550,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality) \u2014 \u00a5100,000 total for a single baby. Apply at your municipality of residence.',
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
        en: 'Routine vaccination starts at 2 months: 5-in-1, pneumococcal, hepatitis B, and rotavirus. Bring the vouchers and pre-vaccination forms from your municipality and the maternal health handbook. Check costs and booking with your municipality and clinic.',
      },
    },
    {
      question: {
        ja: 'ロタウイルスの初回はいつまでですか？',
        zh: '轮状病毒第一剂最晚什么时候打？',
        en: 'By when must the first rotavirus dose be given?',
      },
      answer: {
        ja: 'ロタウイルス初回は生後14週6日までで、過ぎると接種できません。期限のあるものから最優先で予約してください。',
        zh: '轮状病毒第一剂要在出生后14周6天前打，过期就不能补种了。有期限的疫苗先预约。',
        en: 'The first rotavirus dose is due by 14 weeks 6 days of age and cannot be given after that. Book deadline vaccines first.',
      },
    },
    {
      question: {
        ja: '接種後に熱が出たらどうしますか？',
        zh: '打完疫苗发烧了怎么办？',
        en: 'What if my baby gets a fever after vaccination?',
      },
      answer: {
        ja: '接種部位の赤み・腫れや発熱は副反応として起こり得ます。元気で水分がとれ、接種時に説明された経過の範囲なら様子を見られます。ぐったりする、けいれん、発熱が続く場合は受診し、生後3か月未満で38℃以上の発熱は接種後でも速やかに相談・受診してください。',
        zh: '打针的地方红肿、发烧，都可能是副反应。精神好、能喝水，也在接种时说的正常范围里，可以先观察。没精神、抽搐、一直发烧，要去看医生；出生后3个月内发烧到38℃以上，就算刚打完疫苗也要尽快咨询、去看医生。',
        en: 'Redness or swelling at the injection site and fever can occur as side effects. If your baby is well, drinking, and within the course explained at vaccination, you can watch and wait. Seek care for lethargy, convulsions, or persistent fever; a fever of 38\u00b0C or higher under 3 months needs prompt consultation even after vaccination.',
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
        en: 'No \u2014 doses already given remain valid and you resume where you left off. But each vaccine has age limits and publicly funded periods, so consult your pediatrician or municipality early with the handbook.',
      },
    },
  ],
  'maternal-health-handbook': [
    {
      question: {
        ja: '母子手帳はいつ、どこでもらえますか？',
        zh: '母子手帐（建档）什么时候领？在哪里领？',
        en: 'When and where do I get the maternal health handbook?',
      },
      answer: {
        ja: '産院で妊娠を確認し心拍が確認できたら、住所地の市区町村へ妊娠届出をして母子健康手帳と妊婦健診の受診票を受け取ります。時期は妊娠6〜10週頃が目安です。窓口・予約・面談の有無は自治体により異なるため事前に確認しましょう。',
        zh: '在准备生产的医院确认怀孕、看到胎心后，去住的地方的市/区役所办建档（妊娠届出），领母子健康手册和产检补助券（受診票），时间大概在怀孕6～10周。柜台、预约、面谈各市/区不一样，提前问清。',
        en: 'Once a heartbeat is confirmed at your clinic, file a pregnancy notification with your municipality to receive the handbook and prenatal checkup vouchers, around weeks 6\u201310. Offices, appointments, and interviews vary by municipality, so check in advance.',
      },
    },
    {
      question: {
        ja: '母子手帳の申請には何が必要ですか？',
        zh: '领母子手帐要带什么？',
        en: 'What do I need to apply for the handbook?',
      },
      answer: {
        ja: '産院でもらう妊娠届出書、本人確認書類、マイナンバーが分かるものを持参します。代理申請の可否は自治体により異なります。',
        zh: '带准备生产的医院给的妊娠届出书、本人身份证件、能确认个人编号（マイナンバー）的材料。能不能让别人代办，各市/区不一样。',
        en: 'Bring the pregnancy notification form from your clinic, ID, and something showing your My Number. Whether a proxy can apply varies by municipality.',
      },
    },
    {
      question: {
        ja: '外国語版（中国語版）の母子手帳はどう申請しますか？',
        zh: '母子手帐中文版怎么申请？',
        en: 'How do I apply for a foreign-language handbook?',
      },
      answer: {
        ja: '外国語版母子健康手帳は自治体が交付します。妊娠届出のときに希望を伝えてください。すでに通常版を受け取った後でも、自治体によっては追加で交付できる場合があります。健診の記録をどちらの手帳に書くかは産院と自治体の両方で確認し、受診時は両方を持参すると確実です。',
        zh: '外语版母子健康手册由你住的市/区发放，建档时说一声想要就行。已经领了普通版，有些市/区也能再补发一本。产检记录写在哪本上，准备生产的医院和你住的市/区都问一下，去产检时两本都带最稳妥。',
        en: 'Municipalities issue foreign-language editions; ask when filing the pregnancy notification. Some municipalities can issue one later even after the standard edition. Confirm with both your clinic and municipality which handbook records go in, and bring both to visits.',
      },
    },
    {
      question: {
        ja: '母子手帳をなくしたらどうしますか？',
        zh: '母子手帐丢了怎么办？',
        en: 'What if I lose the handbook?',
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
        ja: '風疹ワクチンは生ワクチンのため妊娠中は接種できず、抗体確認は妊娠前に済ませる必要があります。抗体が低い場合は妊娠前に接種し、接種後2か月程度は夫婦で避妊期間を確保するのが目安です。夫も同じ時期に検査しましょう。',
        zh: '风疹疫苗是活疫苗，怀孕时不能打，抗体要在怀孕前确认。抗体低的话孕前打，打完后约2个月内避孕。丈夫也最好在同一时间检查。',
        en: 'The rubella vaccine is live and cannot be given during pregnancy, so check antibodies beforehand. If low, vaccinate before pregnancy and allow about 2 months of contraception afterward. Partners should be tested at the same time.',
      },
    },
    {
      question: {
        ja: 'ブライダルチェックはいくらかかりますか？',
        zh: '孕前检查（ブライダルチェック）要多少钱？',
        en: 'How much does a preconception (bridal) check cost?',
      },
      answer: {
        ja: '自費が中心で、女性1〜3万円、男性5,000〜1.5万円程度が目安です。施設と項目で大きく変わります。自治体の妊活・ブライダルチェック助成がある場合もあるため、予約前に市区町村の案内を確認しましょう。',
        zh: '基本自费，女性约1～3万日元、男性约5,000～1.5万日元，供参考，看医院和项目差别很大。有些市/区有备孕、婚前检查补助，预约前先看你住的市/区役所的说明。',
        en: 'Mostly self-paid: roughly \u00a510,000\u201330,000 for women and \u00a55,000\u201315,000 for men, varying greatly by facility and test items. Some municipalities subsidize fertility/preconception checks, so check local guidance before booking.',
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
        zh: '50万生孩子补助够付分娩费用吗？',
        en: 'Does the \u00a5500,000 childbirth lump sum cover the cost?',
      },
      answer: {
        ja: '平均では足りないことが多いです。厚生労働省2024年度集計では平均出産費用は約52万円、室料差額等を含む合計負担額は約59万円で、一時金は原則50万円です。地域・施設差が大きいため、産院の概算を早めに確認してください。',
        zh: '平均来看多半不够。厚生劳动省2024年度统计：平均分娩费用约52万日元，加上单间差额等，一共要负担约59万日元，补助一般是50万日元。地区和医院差别大，尽早向准备生产的医院问大概要多少钱。',
        en: 'On average, often not. MHLW FY2024 figures put average childbirth cost at about \u00a5520,000 and about \u00a5590,000 including room charges, against a lump sum of \u00a5500,000 in principle. Regional and facility differences are large, so ask your hospital for an estimate early.',
      },
    },
    {
      question: {
        ja: '海外（里帰り先の国）で出産しても一時金はもらえますか？',
        zh: '回国生娃，还能领日本的生孩子补助吗？',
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
        zh: '用直接支付的话，补助直接付给准备生产的医院，出院时主要只付差额。用哪种付法由医院定，不是自己随便选。费用比补助低时，差额可以向你加入的健康保险申请（期限是生完第二天起2年内），收据和明细留好。',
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
        ja: '無痛分娩の麻酔費用は原則自己負担の加算で、施設の公表例では約10〜15万円が目安です。東京都など自治体の助成がある場合もあります。対応の有無・時間帯・料金は施設により大きく異なるため、予約前に確認してください。',
        zh: '无痛分娩的麻醉费一般是自费、另外加的，医院公布的例子约10～15万日元，供参考。东京都等有些地方可能有补助。做不做、什么时段做、收多少钱，看医院差别很大，预约前问清。',
        en: 'Epidural anesthesia for labor is in principle a self-paid add-on, around \u00a5100,000\u2013150,000 in published facility examples. Some municipalities, such as Tokyo, offer subsidies. Availability, hours, and fees vary greatly by facility, so confirm before booking.',
      },
    },
  ],
  'omutsu-teikibin-tokyo': [
    {
      question: {
        ja: 'おむつ定期便と赤ちゃんファーストは同じ制度ですか？',
        zh: '尿布定期便和赤ちゃんファースト是同一个制度吗？',
        en: 'Are omutsu teikibin and Akachan First the same program?',
      },
      answer: {
        ja: '別の制度です。赤ちゃんファーストは東京都の事業で、育児用品や子育てサービスを選べる10万円相当（対象期間の出生は＋3万円で13万円相当）のギフトカードが届き、専用サイトでおむつ等を選べます。おむつ定期便は江戸川区・品川区など一部の区の見守り事業で、月1回程度の訪問でおむつ等を渡すもので、実施の有無は区ごとに異なります。',
        zh: '不是。赤ちゃんファースト是东京都的项目，会寄一张能换育儿用品和育儿服务的10万日元礼品卡（在这个期间出生的再加3万、合计13万日元），在专用网站上能选尿布等。尿布定期便（おむつ定期便）是江户川区、品川区等部分区的上门探访服务，每月约1次上门送尿布等，做不做看区。',
        en: 'No. Akachan First is a Tokyo program: a gift card worth ¥100,000 (¥130,000 for births in the eligible period) to choose childcare goods and services, including diapers, on a dedicated site. Omutsu teikibin is a home-visit service run by some wards such as Edogawa and Shinagawa, delivering diapers about monthly; availability differs by ward.',
      },
    },
    {
      question: {
        ja: '板橋区におむつ定期便はありますか？',
        zh: '板桥区有尿布定期便吗？',
        en: 'Does Itabashi Ward have a diaper delivery service?',
      },
      answer: {
        ja: '板橋区公式ページでは、家庭向けのおむつ定期便は確認できませんでした（保育園のおむつサブスクとは別です）。ただし板橋区在住でも、出生日時点で都内に住所があれば東京都の赤ちゃんファーストの対象です。区独自の支援は板橋区公式ページと窓口で最新情報を確認してください。',
        zh: '板桥区官方页面上没确认到给家庭的尿布定期便（和保育园尿布订阅是两回事）。但住在板桥区、孩子出生时住址在东京都内的话，还是能领东京都的赤ちゃんファースト。区自己的支持政策，看板桥区官方页面和柜台的最新信息。',
        en: "No home diaper-delivery program could be confirmed on Itabashi Ward's official pages (separate from nursery diaper subscriptions). Itabashi residents are still eligible for Tokyo's Akachan First if the child had a Tokyo address at birth. Check the ward's official pages and desk for ward-specific support.",
      },
    },
    {
      question: {
        ja: '赤ちゃんファーストはいくらもらえますか？申請期限はいつですか？',
        zh: '赤ちゃんファースト能领多少？申请期限到什么时候？',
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
        zh: '赤ちゃんファースト怎么申请？',
        en: 'How do I apply for Akachan First?',
      },
      answer: {
        ja: '018サポート（月額5,000円）の申請時に同時申請するのが基本で、同時申請が済んでいれば赤ちゃんファースト側のフォームは不要です。重複申請は審査が遅れる原因になります。審査後おおむね4か月程度でギフトカードが届き、専用サイトで初回登録とアンケートをしてポイントで商品・サービスを申し込みます。里親等や転出入など同時申請の対象外の場合は、それぞれの公式ページから申請してください。',
        zh: '一般在申请018サポート（每月5,000日元）时一起申请，一起申请办完，就不用再填赤ちゃんファースト的表单。重复申请会拖慢审查。审查后约4个月礼品卡会寄到，在专用网站首次注册、填问卷，用积分订商品和服务。寄养父母（里親）、搬入搬出等不能一起申请的人，分别去各自的官方页面申请。',
        en: 'Apply together with 018 Support (¥5,000/month); once the joint application is done, no separate Akachan First form is needed. Duplicate applications delay screening. The gift card arrives about 4 months after screening; register on the dedicated site, answer the survey, and order goods and services with points. Cases excluded from joint application, such as foster parents or moving in/out, apply via each official page.',
      },
    },
  ],
};

export function faqsForTopic(slug: TopicSlug, lang: Locale): { question: string; answer: string }[] {
  return (TOPIC_FAQS[slug] ?? []).map((f) => ({ question: f.question[lang], answer: f.answer[lang] }));
}
