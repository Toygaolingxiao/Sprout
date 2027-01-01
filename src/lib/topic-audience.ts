import type { TopicSlug } from '@/lib/content-defs';
import type { Locale } from '@/lib/i18n/shared';

/**
 * 「こんな人に」self-check lines shown at the top of each topic page
 * (borrowed from KomeSomme's variety-page structure): three plain lines
 * so a reader can tell in seconds whether this page is for their stage.
 * Facts only reuse what the topic intro already states; no new numbers.
 */
export const TOPIC_AUDIENCE: Record<TopicSlug, Record<Locale, [string, string, string]>> = {
  'danger-signs': {
    ja: ['出血・破水・胎動の減少など、今すぐ判断したい症状がある', '産後の気持ちの落ち込みが続いていて相談先を知りたい', '赤ちゃんの発熱で、受診するか迷っている'],
    zh: ['有出血、破水、胎动减少等症状，现在就要判断', '产后情绪低落一直不好，想知道去哪求助', '宝宝发烧，拿不准要不要去看医生'],
    en: ['You have bleeding, water breaking, or reduced fetal movement and need to decide now', 'Low mood after birth is not lifting and you want to know where to ask', 'Your baby has a fever and you are unsure whether to seek care'],
  },
  'procedures-money': {
    ja: ['妊娠がわかって、手続き全体の見通しがほしい', '出産後の期限（14日・15日・30日）を先に押さえたい', '給付金の金額と申請時期をまとめて確認したい'],
    zh: ['刚确认怀孕，想先看清全部手续的顺序', '想提前记住生完后的14天、15天、30天期限', '想一次看清补助金额和申请时间'],
    en: ['You just confirmed a pregnancy and want the whole paperwork picture', 'You want the post-birth 14/15/30-day deadlines pinned down early', 'You want benefit amounts and application timing in one place'],
  },
  shopping: {
    ja: ['何をいつ買えばいいか、月数ごとに整理したい', '大物を買う前に下見の時期を決めたい', 'まだ買わなくていいものを知って買いすぎを防ぎたい'],
    zh: ['想按怀孕月份理清什么该什么时候买', '买大件之前，想先定好去看实物的时间', '想知道什么先不用买，免得买多'],
    en: ['You want what to buy, sorted by pregnancy month', 'You want to time scouting big items before buying', 'You want to know what can wait, to avoid overbuying'],
  },
  'early-pregnancy-symptoms': {
    ja: ['眠気・胸の張り・つわりなど初期の変化が気になる', '症状だけで妊娠かどうか判断できるか知りたい', '強い腹痛・出血・めまいがあり受診を迷っている'],
    zh: ['嗜睡、胸胀、孕吐这些孕初期变化让你在意', '想知道光凭症状能不能判断是不是怀孕', '有强烈腹痛、出血、头晕，犹豫要不要去看医生'],
    en: ['Early changes like sleepiness, breast tenderness, or nausea are on your mind', 'You wonder whether symptoms alone can confirm pregnancy', 'You have severe pain, bleeding, or dizziness and hesitate to seek care'],
  },
  'morning-sickness': {
    ja: ['つわりで食べ方・水分の取り方に困っている', 'パートナーとして何を分担すればいいか知りたい', '水分が摂れない・体重が落ちるなど受診ラインを確認したい'],
    zh: ['孕吐吃不下、喝不下，想找办法', '作为伴侣，想知道自己能分担什么', '喝不下水、体重往下掉，想确认什么时候必须去看医生'],
    en: ['Nausea makes eating and drinking hard', 'As the partner, you want to know what to take over', 'You cannot keep fluids down or are losing weight and want the care line'],
  },
  'maternal-health-handbook': {
    ja: ['産院で妊娠を確認し、母子健康手帳のもらい方を知りたい', '外国語版の母子健康手帳がほしい', '手帳をなくした・引っ越しで手続きが変わるか確認したい'],
    zh: ['在医院确认怀孕了，想知道母子健康手册怎么领', '想要中文版母子健康手册', '手册丢了或要搬家，想确认手续怎么办'],
    en: ['Pregnancy is confirmed and you want to know how to get the handbook', 'You want a foreign-language Maternal and Child Health Handbook', 'You lost the handbook or are moving and need the procedure'],
  },
  'hospital-bag': {
    ja: ['妊娠7ヶ月を過ぎ、入院バッグをそろえ始めたい', '陣痛・入院・退院の三袋に何を分けるか知りたい', '産院の持ち物リストと照らして買い足しを決めたい'],
    zh: ['怀孕7个月了，想开始备住院包', '想知道阵痛包、住院包、出院包各装什么', '想对照医院的携带清单决定补买什么'],
    en: ['You are past month 7 and want to start the hospital bag', 'You want to know what goes in the labor, stay, and going-home bags', 'You want to check the hospital packing list before buying more'],
  },
  'painless-delivery': {
    ja: ['無痛分娩を希望していて、費用の目安を知りたい', '実施施設と予約枠を妊娠初期に確認したい', '東京都の助成など、使える制度を確認したい'],
    zh: ['想做无痛分娩，想知道大概多少钱', '想在孕早期就确认哪家医院能做、有没有名额', '想确认东京都补助等能用的制度'],
    en: ['You want an epidural and need a cost estimate', 'You want to check offering facilities and booking slots early', 'You want to confirm subsidies such as Tokyo’s'],
  },
  'parental-leave': {
    ja: ['職場への報告と産休・育休の申請時期を整理したい', '育児休業給付金がいくらになるか知りたい', '夫婦で休む場合の上乗せ給付を確認したい'],
    zh: ['想理清告诉公司、申请产假育儿假的时间', '想知道育儿休业给付金能拿多少', '夫妻都休假，想确认加发的补助'],
    en: ['You want reporting and leave-application timing in order', 'You want to know how much the parental leave benefit pays', 'Both parents will take leave and you want the extra benefit rules'],
  },
  'childbirth-cost': {
    ja: ['出産費用の平均と自己負担の目安を知りたい', '一時金50万円で足りるか計算したい', '妊婦支援給付金や医療費控除までまとめて確認したい'],
    zh: ['想知道分娩费用平均多少、自付多少', '想算算50万日元补助够不够', '想把孕妇支援补助、医疗费扣除一起看清'],
    en: ['You want average childbirth cost and out-of-pocket estimates', 'You want to check whether the ¥500,000 lump sum covers it', 'You want pregnancy grants and medical deductions in one view'],
  },
  'nursery-application': {
    ja: ['妊娠中から保活を始めたい', '見学・申込・結果の時期を全体で把握したい', '慣らし保育から復職までの流れを知りたい'],
    zh: ['想怀孕时就开始保活（找保育园）', '想看清参观、申请、出结果的整体时间', '想知道从适应保育到回公司上班的流程'],
    en: ['You want to start nursery hunting during pregnancy', 'You want tours, application, and results timing as a whole', 'You want the flow from settling-in care to returning to work'],
  },
  'nursery-application-timing': {
    ja: ['4月入園の申込時期を正確に知りたい', '途中入園の空きと締切の仕組みを確認したい', '0歳児クラスか1歳児クラスかで迷っている'],
    zh: ['想确切知道4月入园什么时候申请', '想确认途中入园的空位和截止怎么算', '在纠结进0岁班还是1岁班'],
    en: ['You want the exact April-entry application timing', 'You want to understand mid-year vacancies and deadlines', 'You are deciding between age-0 and age-1 class'],
  },
  'postpartum-deadlines': {
    ja: ['出産が近く、産後の期限を先にカレンダーへ入れたい', '出生届14日・児童手当15日の起算日を確認したい', '外国籍の子で在留資格30日も加わる家庭'],
    zh: ['快生了，想提前把产后期限写进日历', '想确认出生申报14天、儿童津贴15天从哪天算', '宝宝是外国籍，还要办30天内的在留资格'],
    en: ['Birth is near and you want postpartum deadlines in the calendar', 'You want the start dates for the 14- and 15-day deadlines', 'Your baby is a foreign national, adding the 30-day status-of-residence application'],
  },
  'satogaeri-delivery': {
    ja: ['里帰り出産を考えていて予約時期を知りたい', '紹介状と受診票の償還払いの扱いを確認したい', '里帰りしない場合の産後サポートも比較したい'],
    zh: ['考虑回老家分娩，想知道什么时候预约', '想确认介绍信和产检补助券（受診票）先付后报销怎么处理', '也想比较不回老家时产后能得到什么支持'],
    en: ['You are considering satogaeri (giving birth near your parents) and want booking timing', 'You want referral-letter and voucher-reimbursement rules', 'You also want to compare support if you do not return home'],
  },
  'foreign-residents-japan': {
    ja: ['在日外国人・国際カップルで妊娠から出産後の手続きを通して知りたい', '外国語版母子健康手帳と給付金の申請を確認したい', '子の在留資格・国籍・パスポートの順序を押さえたい'],
    zh: ['在日外国人或国际夫妻，想看清从怀孕到产后的全部手续', '想确认中文版手册和补助怎么申请', '想理清宝宝在留资格、国籍、护照的办理顺序'],
    en: ['You are a foreign resident or international couple wanting the full procedure', 'You want the foreign-language handbook and grant applications', 'You want the order for baby’s status of residence, nationality, and passport'],
  },
  'vaccination-schedule': {
    ja: ['生後2か月からの定期接種の順序を知りたい', 'ロタウイルスなど期限のあるワクチンを漏らしたくない', '副反応・遅れた場合・接種券紛失時の対応を確認したい'],
    zh: ['想知道出生后2个月开始的疫苗顺序', '不想漏掉轮状病毒这种有期限的疫苗', '想确认副反应、晚打、接种券丢了怎么办'],
    en: ['You want the routine vaccination order from 2 months', 'You do not want to miss deadline vaccines like rotavirus', 'You want side-effect, delay, and lost-voucher guidance'],
  },
  'trying-to-conceive': {
    ja: ['妊活を始める前に葉酸と風疹抗体を確認したい', 'ブライダルチェックや受診の目安期間を知りたい', '妊娠検査薬をいつ使えば判定できるか確認したい'],
    zh: ['备孕前想确认叶酸和风疹抗体', '想知道婚前检查和什么时候该去看医生', '想确认验孕棒什么时候测才准'],
    en: ['You want folic acid and rubella antibodies checked before trying', 'You want preconception checks and when to seek care', 'You want to know when a pregnancy test can tell'],
  },
  'weaning-food': {
    ja: ['離乳食をいつ始めるか、開始サインで判断したい', '月齢別の固さと回数の進め方を知りたい', '食べない時期やアレルギー対策を確認したい'],
    zh: ['想用开始信号判断辅食什么时候开始', '想知道按月龄硬度与次数怎么推进', '想确认不吃的时候怎么办、过敏怎么防'],
    en: ['You want start signs to judge when to begin solids', 'You want texture and frequency progression by month', 'You want refusal-phase and allergy guidance'],
  },
  'omutsu-teikibin-tokyo': {
    ja: ['東京都在住で、赤ちゃんファーストの対象か確認したい', 'おむつ定期便と赤ちゃんファーストの違いを知りたい', '板橋区など居住区で使える支援を確かめたい'],
    zh: ['住在东京都，想确认能不能领婴儿礼品卡（赤ちゃんファースト）', '想分清尿布定期便和婴儿礼品卡', '想确认板桥区等自己住的区有什么支援'],
    en: ['You live in Tokyo and want Akachan First eligibility', 'You want the difference between diaper visits and Akachan First', 'You want support available in your ward, such as Itabashi'],
  },
  'preterm-follow-up': {
    ja: ['早産・低出生体重で生まれ、届出の要否を確認したい', '未熟児養育医療の申請先と流れを知りたい', '退院後の健診と訪問指導の受け方を押さえたい'],
    zh: ['宝宝早产或低出生体重，想确认要不要申报', '想知道未熟儿养育医疗去哪申请、什么流程', '想理清出院后体检和上门访视怎么安排'],
    en: ['Your baby was preterm or low birth weight and you need filing rules', 'You want where and how to apply for immature-infant medical aid', 'You want follow-up checkups and home visits after discharge'],
  },
  'pediatric-chronic-disease': {
    ja: ['対象疾病に当てはまるか、公式案内で確認したい', '指定医の医療意見書と申請窓口の順序を知りたい', '対象年齢と継続治療の場合の扱いを確認したい'],
    zh: ['想在官方说明里确认疾病是否符合', '想知道指定医生意见书和申请柜台的顺序', '想确认年龄范围和继续治疗时怎么算'],
    en: ['You want to check eligible diseases in official guidance', 'You want the designated-doctor opinion and application order', 'You want age limits and continued-treatment rules'],
  },
  'food-in-pregnancy': {
    ja: ['コーヒーを何杯まで飲んでいいか、量で確認したい', 'チーズ・生ハム・刺身を食卓に出していいか迷っている', '買い物と調理を夫が引き受けて、避けるものを管理したい'],
    zh: ['想按量确认咖啡能喝几杯', '拿不准奶酪、生火腿、刺身能不能上桌', '丈夫接手采购做饭，想管好要避开的东西'],
    en: ['You want caffeine limits in cups, not vague advice', 'You are unsure whether cheese, raw ham or sashimi can be served', 'The husband is taking over shopping and cooking and managing what to avoid'],
  },
  'medicine-in-pregnancy': {
    ja: ['風邪薬や痛み止めを買う前に、成分で確認したい', '持病の薬を妊娠前にどう調整するか知りたい', '誤って薬を飲んだ・授乳中の薬で相談先を知りたい'],
    zh: ['买感冒药止痛药之前，想按成分确认', '想知道慢性病药怀孕前怎么调整', '误服了药或哺乳期用药，想知道找谁咨询'],
    en: ['You want to check cold or pain medicine by ingredients before buying', 'You want to know how chronic-disease medicine is adjusted before pregnancy', 'A dose was taken by mistake, or you need breastfeeding-medicine advice'],
  },
};
