import type { Locale } from '@/lib/i18n/shared';
import type { TopicSlug } from '@/lib/content-defs';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleLocale {
  title: string;
  description: string;
  keywords: string[];
  sections: ArticleSection[];
  sources: string[];
}

export interface Article {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  relatedTopics: TopicSlug[];
  locales: Record<Locale, ArticleLocale>;
}

/**
 * 站内长文（2026-12-21）：由 docs/promotion/xiaohongshu 备稿与 topic-faqs /
 * content-defs 专题导读改写扩写，数字与素材对账一致，不新增金额与期限。
 * 金额、材料、窗口口径因自治体、保险与设施而异；医疗内容为一般信息，非诊断。
 */
export const ARTICLES: Article[] = [
  {
    slug: 'postpartum-three-deadlines',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['postpartum-deadlines', 'procedures-money', 'foreign-residents-japan'],
    locales: {
      zh: {
        title: '日本生娃后14/15/30三期限：出生申报、儿童津贴与宝宝在留别漏办',
        description:
          '在日本生娃后手续有硬期限：出生申报14天内、儿童津贴15天内、外国籍宝宝在留30天内，另加健康保险5天与14天。按顺序整理窗口、材料与迟交后果。',
        keywords: ['日本生娃手续', '出生申报14天', '儿童津贴15天', '宝宝在留30天', '児童手当'],
        sections: [
          {
            heading: '先说结论：不是满月再办，而是按期限短的顺序办',
            paragraphs: [
              '在日本生完宝宝，产后手续有三个常被并称为「14 / 15 / 30」的硬期限：出生申报（含出生日在内14天内）、儿童津贴（出生次日起15天内申请最稳妥）、外国籍宝宝的在留资格取得（出生日起30天内）。再加上宝宝健康保险的申报，退院前就应把「谁去哪个窗口、带什么」定好，而不是等身体恢复了再慢慢办。',
              '三个期限的起算方式并不相同，这是最容易算错的地方：14天含出生日当天，15天从出生次日起算，30天从出生日起算。把三个截止日分别写进日历，并预留窗口休息日与材料补齐的时间，比只记一个「一个月内」稳妥得多。金额与材料因自治体、保险而异，以窗口最新说明为准。',
            ],
          },
          {
            heading: '14天内：出生申报（出生届）',
            paragraphs: [
              '出生申报须在含出生日在内14天内办理：父母一方为日本籍时可交本籍地、申报人所在地或出生地的市区町村；父母均为外国籍时交住所地或出生地的市区町村。申报时带医院填好的出生证明书和母子健康手册；宝宝名字的读音（フリガナ）也要一起申报，事先把汉字与读音定下来，能少跑一趟。',
              '迟交可能被处以过料（罚款性质的金钱处罚），所以这一项不要拖到最后一天。外国籍家庭同样要办出生申报，它也是后续向入管申请宝宝在留资格的前提，先办完这一步再准备入管材料。',
            ],
            bullets: [
              '期限：含出生日在内14天内',
              '窗口：一方日本籍可交本籍地；均为外国籍交住所地或出生地',
              '携带：出生证明书（医院填写）、母子健康手册',
              '一并申报：名字读音（フリガナ）',
            ],
          },
          {
            heading: '15天内申请最稳妥：儿童津贴（児童手当）',
            paragraphs: [
              '儿童津贴在出生次日起15天内申请最稳妥。尤其是月末出生、申请滑到次月时，15天内申请才能从申请月起支给；超过15天可能少领一个月且原则上不补发。三项里只有这一项拖了就直接少领钱。金额为：第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。公务员向单位申请，其他人向住民票所在市区町村申请。',
              '回父母家分娩（里帰り出産）时，申请先仍是住民票所在地。出发前先确认能否邮寄、配偶代办或在线申请，不要等回到住所地再办，以免错过15天。申请窗口与所需材料因自治体而异，孕期就可以先确认自己属于哪一类申请渠道。',
            ],
          },
          {
            heading: '30天内：外国籍宝宝的在留资格，别把60天理解错',
            paragraphs: [
              '外国籍宝宝若在日本居住超过60天，须在出生日起30天内向住所地管辖的出入国在留管理厅（入管）申请在留资格取得许可。最常见的误解是把「60天内无在留资格可停留」读成「60天内申请即可」——可停留的宽限与申请期限是两回事，申请期限是30天。',
              '顺序上先办出生申报，再备齐材料去入管。父母一方为日本籍时，宝宝通常出生即取得日本国籍，无需在留申请；父母均为外国籍时，宝宝可取得的资格与材料因父母在留资格而异，孕期就向入管或专业人士确认，比出生后再逐项核对从容。',
            ],
          },
          {
            heading: '别漏：宝宝健康保险的5天与14天',
            paragraphs: [
              '健康保险有两条线：社会保险（公司保险）一侧，被扶养者申报（被扶養者届）以出生后5天内为原则，尽快向单位提交；国民健康保险一侧，原则上14天内向市区町村申报。父母分属不同保险时，先确认宝宝加入哪一侧，再按那一侧的期限走。',
              '1个月健诊本身多为自费或自治体公费，不因证件未到而变成先全额自付后报销；但若健诊同时有保险诊疗（如开药）而マイナ保険証（个人编号卡医保）或资格确认书未到，可能先全额垫付、事后凭新证件退款。保险申报和出生申报尽量同一周办完，退院后的第一次健诊就不会被证件问题卡住。',
            ],
            bullets: [
              '社会保险：被扶养者申报出生后5天内为原则，向单位提交',
              '国民健康保险：原则14天内向市区町村申报',
              '保险诊疗时无マイナ保険証（个人编号卡医保）或资格确认书：可能先全额垫付',
            ],
          },
          {
            heading: '退院前自查：把人、窗口、材料一次定好',
            paragraphs: [
              '产后第一周的体力与睡眠都不适合临时查制度。建议孕期或住院期间就完成分工：谁去市区町村办出生申报与儿童津贴、谁向单位交被扶养者申报、谁去入管（外国籍宝宝），材料装成一袋，三个截止日写进双方日历。',
              '各自治体的窗口、预约与材料要求不同，本文为一般信息整理；出发前以住所地自治体、加入保险与入管的最新说明为准。',
            ],
            bullets: [
              '三个截止日分别计算并写入日历',
              '出生证明书、母子健康手册等材料装一袋',
              '里帰り出産时儿童津贴仍向住民票所在地申请',
              '外国籍宝宝：先出生申报，再30天内入管',
            ],
          },
        ],
        sources: ['法務省', 'こども家庭庁', '出入国在留管理庁', '協会けんぽ'],
      },
      ja: {
        title: '産後の14日・15日・30日：出生届・児童手当・在留資格の期限まとめ',
        description:
          '出産後の手続きは出生届14日以内、児童手当15日以内、外国籍の子の在留資格30日以内が目安。健康保険の5日・14日とあわせ、窓口と持ち物を順にまとめました。',
        keywords: ['産後 手続き 期限', '出生届 14日以内', '児童手当 15日以内', '赤ちゃん 在留資格 30日', '健康保険 扶養届 5日'],
        sections: [
          {
            heading: '結論：1か月後ではなく、期限の短い順に進める',
            paragraphs: [
              '出産後の手続きには「14日・15日・30日」という3つの期限があります。出生届は出生日を含めて14日以内、児童手当は出生翌日から15日以内の申請が安心、外国籍の子の在留資格取得は出生日から30日以内です。赤ちゃんの健康保険の届出も加わるため、退院前に「誰が・どの窓口へ・何を持って」行くかを決めておくのが安全です。',
              '起算日がそれぞれ違う点に注意してください。14日は出生日を含み、15日は出生翌日から、30日は出生日から数えます。締切日を別々にカレンダーへ入れておくと、数え間違いを防げます。金額や必要書類は自治体・加入保険により異なります。',
            ],
          },
          {
            heading: '14日以内：出生届',
            paragraphs: [
              '出生届は、出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。病院が記入した出生証明書と母子健康手帳を持参し、名前のフリガナもあわせて届け出ます。',
              '期限を過ぎると過料の対象になる場合があります。外国籍の家庭でも出生届は必要で、在留資格の申請の前提にもなるため、まずこの手続きを済ませましょう。',
            ],
            bullets: ['期限：出生日を含めて14日以内', '窓口：一方日本国籍は本籍地も可、両親とも外国籍は住所地・出生地', '持ち物：出生証明書、母子健康手帳'],
          },
          {
            heading: '15日以内の申請が安心：児童手当',
            paragraphs: [
              '児童手当は出生翌日から15日以内に申請するのが安心です。特に月末の出生で申請が翌月になる場合、15日以内に申請すれば申請月分から支給されますが、過ぎると1か月分少なくなり、原則として後から請求できません。金額は第1子・第2子が3歳未満で月15,000円、3歳から高校生年代で月10,000円、第3子以降は月30,000円です。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。',
              '里帰り出産の場合も、申請先は住民票のある市区町村です。戻ってから申請すると15日を過ぎてしまうことがあるため、里帰り先からでも手続きできるよう事前に確認しておきましょう。',
            ],
          },
          {
            heading: '30日以内：外国籍の子の在留資格と「60日」の誤解',
            paragraphs: [
              '外国籍の子が日本に60日を超えて滞在する場合は、出生日から30日以内に、住所地を管轄する出入国在留管理庁へ在留資格取得許可を申請します。「60日間は在留資格なしで滞在できる」ことと申請期限は別で、申請は30日以内です。',
              '順番は出生届を先に済ませ、それから入管の書類をそろえます。両親の在留資格によって子の資格や必要書類が変わる場合があるため、妊娠中に入管へ確認しておくと安心です。',
            ],
          },
          {
            heading: '忘れやすい健康保険：社会保険5日・国民健康保険14日',
            paragraphs: [
              '社会保険では扶養届を出生から5日以内に出すのが原則で、勤務先へ被扶養者届を提出します。国民健康保険では原則14日以内に市区町村へ届け出ます。両親の保険が異なる場合は、子がどちらの保険に入るかを先に決め、その期限に合わせてください。',
              '1か月健診自体は自己負担または自治体の公費負担が中心で、資格確認書類がないために全額自己負担後に払い戻し、という扱いにはなりません。ただし健診とあわせて保険診療（処方など）を受ける場合、資格確認ができるものが手元にないといったん全額自己負担し、後日新しい資格確認書類で払い戻しを受けることがあります。出生届と同じ週に保険の届出まで済ませておくと、退院後の受診がスムーズです。',
            ],
            bullets: ['社会保険：扶養届は出生から5日以内が原則', '国民健康保険：原則14日以内に市区町村へ', '保険診療で資格確認ができない場合は全額自己負担になる場合あり'],
          },
          {
            heading: '退院前の確認リスト',
            paragraphs: [
              '産後1週間は体力的にも余裕がありません。妊娠中か入院中に、市区町村・勤務先・入管の担当を分担し、書類をひとまとめにして、3つの締切日を双方のカレンダーへ入れておきましょう。',
              '窓口や予約、必要書類は自治体により異なります。お住まいの自治体、加入保険、入管の最新案内で確認してください。',
            ],
            bullets: ['締切日を別々に計算してカレンダーへ', '出生証明書と母子健康手帳をひとまとめに', '里帰りでも児童手当は住民地で申請', '外国籍の子は出生届のあと30日以内に入管へ'],
          },
        ],
        sources: ['法務省', 'こども家庭庁', '出入国在留管理庁', '協会けんぽ'],
      },
      en: {
        title: 'After Birth in Japan: The 14-, 15-, and 30-Day Deadlines',
        description:
          'Birth registration in 14 days, child allowance in 15, baby residence status in 30, plus health insurance deadlines.',
        keywords: ['birth registration Japan 14 days', 'child allowance Japan 15 days', 'baby residence status 30 days', 'postpartum procedures Japan'],
        sections: [
          {
            heading: 'The short version: work in deadline order, not after one month',
            paragraphs: [
              'Postpartum paperwork in Japan runs on three deadlines often grouped as 14, 15, and 30: birth registration within 14 days including the birth day, child allowance best applied for within 15 days from the day after birth, and, for a foreign-national baby, an application for status of residence within 30 days of birth. Health-insurance enrollment for the baby comes on top of these, so decide who goes to which office with what before discharge.',
              'Each deadline counts from a different starting point, which is where mistakes happen: the 14 days include the birth day, the 15 days start the day after, and the 30 days run from the birth day. Put each cutoff in your calendar separately rather than remembering a single one-month window. Amounts and documents vary by municipality and insurer.',
            ],
          },
          {
            heading: 'Within 14 days: birth registration (shussei todoke)',
            paragraphs: [
              'File the birth registration within 14 days including the birth day. If one parent is a Japanese national, the municipal office of the registered domicile, the filer’s location, or the place of birth can be used; if both parents are foreign nationals, use the municipality of your address or of the place of birth. Bring the birth certificate completed by the hospital and the maternal and child health handbook, and register the reading (furigana) of the baby’s name at the same time.',
              'Late filing can lead to a monetary penalty (karyo). Foreign-national families file this too, and it is the prerequisite for the baby’s residence-status application, so complete it first.',
            ],
            bullets: ['Deadline: 14 days including the birth day', 'Office: domicile only if a parent is Japanese; otherwise address or birthplace municipality', 'Bring: hospital birth certificate, health handbook'],
          },
          {
            heading: 'Apply within 15 days to be safe: child allowance',
            paragraphs: [
              'Applying for the child allowance within 15 days from the day after birth is the safe course. In particular, for a birth near month-end where filing slips into the next month, filing within 15 days keeps payment starting from the filing month; filing later can mean one month less, with no retroactive payment in principle. Amounts are ¥15,000 per month for the first and second child under age 3, ¥10,000 from age 3 through high-school age, and ¥30,000 for the third child onward. Public servants apply through their employer; others apply to the municipality of their registered address.',
              'Even if you give birth near your family home (satogaeri shussan), the application goes to your registered-address municipality. Before you leave, confirm whether you can file by post, through your spouse, or online, so waiting until you return does not push you past the 15 days.',
            ],
          },
          {
            heading: 'Within 30 days: residence status, and the 60-day misunderstanding',
            paragraphs: [
              'A foreign-national baby who will stay in Japan for more than 60 days needs an application for permission to acquire status of residence within 30 days of birth, filed with the immigration office for your address. Being allowed to stay without a status for 60 days is not the same as having 60 days to apply — the application deadline is 30 days.',
              'File the birth registration first, then prepare the immigration documents. Depending on the parents’ statuses, the baby’s status and required documents can differ, so checking with immigration during pregnancy is worthwhile.',
            ],
          },
          {
            heading: 'Do not miss health insurance: 5 days or 14 days',
            paragraphs: [
              'With employee health insurance, the dependent filing is in principle within 5 days of birth, submitted to the employer. With National Health Insurance, enrollment is in principle within 14 days at the municipality. If the parents are on different schemes, first decide which one the baby joins and follow that deadline.',
              'The one-month checkup itself is usually self-paid or covered by the municipality, so a missing card does not turn it into a pay-in-full-and-claim-later visit. But if insured treatment (such as a prescription) is provided at the same visit and no My Number insurance card or eligibility certificate is available yet, you may have to pay in full upfront and be refunded later with the new documents. Finishing insurance enrollment in the same week as birth registration keeps the first checkups simple.',
            ],
            bullets: ['Employee insurance: dependent filing within 5 days in principle', 'National Health Insurance: within 14 days in principle', 'Insured treatment without a card can mean paying in full upfront'],
          },
          {
            heading: 'Before discharge: assign people, offices, and documents',
            paragraphs: [
              'The first postpartum week is no time to research systems from scratch. During pregnancy or the hospital stay, split the tasks — municipality, employer, and immigration if applicable — bundle the documents, and put all three cutoffs in both parents’ calendars.',
              'Offices, appointments, and required documents vary by municipality. Confirm the latest guidance from your municipality, insurer, and immigration office before you go.',
            ],
            bullets: ['Calculate each cutoff separately', 'Keep the birth certificate and handbook together', 'Apply for child allowance at your registered address even during satogaeri', 'Foreign-national baby: birth registration first, immigration within 30 days'],
          },
        ],
        sources: ['Ministry of Justice', 'Children and Families Agency', 'Immigration Services Agency', 'Japan Health Insurance Association (Kyokai Kenpo)'],
      },
    },
  },
  {
    slug: 'handbook-chinese-edition-jiandang',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['maternal-health-handbook', 'procedures-money'],
    locales: {
      zh: {
        title: '日本建档全流程：母子健康手册中文版怎么申请、带什么、几周去',
        description:
          '日本建档即向市区町村提交妊娠届出：确认胎心后6至10周左右办理，领取母子健康手册与产检受诊票，母子健康手册中文版并非每个自治体都备有，建档前先向窗口确认本地有没有。',
        keywords: ['日本建档', '母子手帐中文版怎么申请', '妊娠届出', '日本产检受诊票', '母子健康手册'],
        sections: [
          {
            heading: '先分清：日本的「建档」不在医院，而在市区町村',
            paragraphs: [
              '国内说的「建档」，在日本对应的是妊娠届出：不是在医院建一本档案，而是向住所地市区町村申报怀孕，领取母子健康手册（母子手帳）和产检受诊票。医院负责确认怀孕与后续产检，市区町村负责交付手册、受诊票与相关补助说明，两条线不要混淆。',
              '部分自治体备有中文版等外国语版母子健康手册，由自治体交付，不用自己找翻译；但备置语言因自治体而异，不少自治体没有中文版库存。建档前先向窗口确认本地有没有中文版，再提出希望。',
            ],
          },
          {
            heading: '第1步：验孕阳性后预约妇产科，先确认胎心',
            paragraphs: [
              '月经规律、无腹痛出血的话，以预计月经日期1～2周后就诊为参考；有强烈腹痛、出血、头晕、肩痛，或月经不规律，不要等参考时期，尽早就诊。初诊确认是否宫内孕、有无胎心、孕周，费用多为自费。',
              '多数自治体建议确认胎心后再去建档，孕妇支援补助的认定也以胎心确认为准。有些自治体需要产院的妊娠届出书、有些在窗口填写即可，初诊时确认本地要带什么，并把下次产检安排问清楚。',
            ],
          },
          {
            heading: '第2步：怀孕6～10周左右去市区町村建档',
            paragraphs: [
              '怀孕6～10周左右，带妊娠届出书（如本地要求）、身份证件和能确认个人编号（マイナンバー）的材料，向住所地市区町村提交妊娠届出。窗口交付母子健康手册和产检受诊票（约14次的补助券）。',
              '注意受诊票不是免费全包：超出补助的部分自付，补助额因自治体而异。能否代办、要不要预约和面谈，也因自治体而异，出发前先在自治体页面或电话确认，避免白跑。',
            ],
            bullets: [
              '时期：确认胎心后，怀孕6～10周左右',
              '携带：妊娠届出书（如需）、身份证件、个人编号材料',
              '领取：母子健康手册、产检受诊票（约14次）',
              '先确认：预约、面谈、能否代办（因自治体而异）',
            ],
          },
          {
            heading: '母子健康手册中文版：先确认本地是否备有',
            paragraphs: [
              '先向建档窗口确认本地是否备有中文版（外国語版母子健康手帳），有库存时再提出希望，交付主体是自治体。已经领了普通版也不用慌：有些自治体可以追加交付中文版，去母子保健窗口咨询。',
              '两个细节要确认：一是健诊记录写在哪一本上，向产院和自治体都确认，就诊时两本都带最稳妥；二是产检受诊票是另外交付的，中文版手册不影响受诊票使用。手册丢了，向交付的市区町村窗口咨询再交付，处理方式各自治体不同。',
            ],
            bullets: [
              '先确认本地是否备有中文版，再提出希望',
              '已领普通版：咨询能否追加交付',
              '记录写哪本：产院与自治体双确认，就诊两本都带',
              '丢失：向交付窗口咨询再交付',
            ],
          },
          {
            heading: '同期别漏：孕妇支援补助5万加5万',
            paragraphs: [
              '建档同期常会说明孕妇支援补助（妊婦支援給付金）：第一次5万日元在建档时申请认定，期限为胎心确认日起2年内；第二次按胎儿数每人5万日元，预产期前8周起可届出胎儿数，期限为预产期前8周之日（提前分娩等情形起算不同，向自治体确认）起2年内，单胎合计10万日元。向住民票所在市区町村申请，建档面谈时常会一并说明申请方法。',
              '这笔钱与分娩时的50万补助是两笔，不要混为一谈。把申请期限与所需材料在建档当天记下来，产后就不必再回头查。',
            ],
          },
          {
            heading: '第3步：开始定期产检，收据留好',
            paragraphs: [
              '定期产检的参考节奏是：至23周为止约4周1次，24～35周约2周1次，36周后约1周1次，全程约14次。补助券对象外的检查可能自费，收据与明细留好，后续医疗费扣除等场合用得上。',
              '本篇为一般信息整理，不是医疗诊断；身体不适请联系产院。窗口、材料与补助口径因自治体而异，以住所地自治体最新说明为准。',
            ],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会', '厚生労働省'],
      },
      ja: {
        title: '妊娠届出の流れと外国語版母子健康手帳の申請方法',
        description:
          '妊娠届出は心拍確認後、妊娠6〜10週頃に市区町村へ。母子健康手帳と妊婦健診受診票の受け取り、外国語版手帳の希望の伝え方、妊婦支援給付金までまとめました。',
        keywords: ['妊娠届出 いつ', '母子健康手帳 もらい方', '外国語版 母子健康手帳', '妊婦健診 受診票', '妊婦支援給付金'],
        sections: [
          {
            heading: '妊娠届出は病院ではなく市区町村へ',
            paragraphs: [
              '妊娠届出は、住所地の市区町村へ妊娠を届け出て、母子健康手帳と妊婦健診の受診票を受け取る手続きです。妊娠の確認と健診は産院、手帳や受診票の交付と支援の案内は市区町村、と役割が分かれています。',
              '母子健康手帳の外国語版を備えている自治体もありますが、対応言語は自治体により異なり、希望する言語の在庫がない場合もあります。妊娠届出の前に、窓口で希望する言語版があるか確認してください。',
            ],
          },
          {
            heading: 'まず産院で心拍を確認する',
            paragraphs: [
              '月経が順調で腹痛や出血がなければ、月経予定日の1〜2週間後が受診の目安です。強い腹痛、出血、めまい、肩の痛みがある場合や月経が不順な場合は、目安を待たず早めに受診してください。初診では子宮内妊娠かどうか、心拍、妊娠週数を確認し、費用は自己負担が中心です。',
              '多くの自治体では心拍確認後の妊娠届出が案内されており、妊婦支援給付金の認定も心拍確認が基準です。妊娠届出書の要否は自治体により異なり、産院の届出書が必要な場合と窓口で記入する場合があるため、初診のときに地元で何が必要か確認しておきましょう。',
            ],
          },
          {
            heading: '妊娠6〜10週頃に市区町村で手続きする',
            paragraphs: [
              '妊娠6〜10週頃、妊娠届出書（自治体が求める場合）、本人確認書類、マイナンバーが分かるものを持って住所地の市区町村へ行きます。窓口で母子健康手帳と妊婦健診の受診票（約14回分）を受け取ります。',
              '受診票は全額無料になるものではなく、補助を超えた分は自己負担です。補助額、代理申請の可否、予約や面談の有無は自治体により異なるため、事前に確認してください。',
            ],
            bullets: ['時期：心拍確認後、妊娠6〜10週頃', '持ち物：妊娠届出書（求められる場合）、本人確認書類、マイナンバーの分かるもの', '受け取るもの：母子健康手帳、受診票（約14回分）'],
          },
          {
            heading: '外国語版手帳の申請と、すでに通常版がある場合',
            paragraphs: [
              '外国語版母子健康手帳は、妊娠届出のときに希望を伝えて交付を受けます。すでに通常版を受け取った後でも、自治体によっては追加で交付できる場合があるため、母子保健の窓口へ相談してください。',
              '健診の記録をどちらの手帳に書くかは、産院と自治体の両方で確認し、受診時は両方を持参すると確実です。受診票は別に交付されるため、外国語版手帳でも受診票の使い方は変わりません。手帳をなくした場合は、交付した市区町村へ再交付を相談してください。',
            ],
          },
          {
            heading: 'あわせて確認：妊婦支援給付金は1回目5万円・2回目胎児1人につき5万円',
            paragraphs: [
              '妊婦支援給付金は、1回目が妊娠届出時の認定で5万円（期限は心拍確認日から2年以内）、2回目が胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎では合計10万円で、住民票のある市区町村へ申請します。妊娠届出の面談で案内されることが多いため、その場で申請方法を確認しておきましょう。',
              '出産育児一時金50万円とは別の給付です。申請期限と必要書類を届出の日にメモしておくと、産後に慌てずに済みます。',
            ],
          },
          {
            heading: '定期健診のリズムと領収書の保管',
            paragraphs: [
              '妊婦健診の目安は、23週までは約4週に1回、24〜35週は約2週に1回、36週以降は約1週に1回で、全体で約14回です。受診票の対象外の検査は自己負担になる場合があるため、領収書と明細を保管してください。',
              '本記事は一般的な情報であり、診断ではありません。体調に不安があるときは産院へ連絡してください。窓口や補助の扱いは自治体により異なります。',
            ],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会', '厚生労働省'],
      },
      en: {
        title: 'Pregnancy Registration in Japan and How to Get a Foreign-Language Handbook',
        description:
          'Register pregnancy at your municipal office around weeks 6-10, get handbook and vouchers, and check whether a foreign-language edition is stocked.',
        keywords: ['pregnancy registration Japan', 'maternal health handbook Japan', 'foreign language handbook Japan', 'prenatal checkup vouchers Japan'],
        sections: [
          {
            heading: 'Registration happens at the municipal office, not at the hospital',
            paragraphs: [
              'Pregnancy registration (ninshin todokede) means notifying your municipality of residence and receiving the maternal and child health handbook plus prenatal checkup vouchers. The clinic confirms the pregnancy and provides checkups; the municipality issues the handbook, vouchers, and information about support. Keeping those two roles separate avoids most confusion.',
              'Some municipalities stock foreign-language editions of the handbook, so there is no need to arrange your own translation, but available languages vary and your language may not be in stock. Ask the municipal office whether your language edition is available before you register.',
            ],
          },
          {
            heading: 'Step 1: confirm a heartbeat at an obstetrics clinic',
            paragraphs: [
              'With regular periods and no pain or bleeding, a first visit one to two weeks after the expected period is a common guide. With severe abdominal pain, bleeding, dizziness, or shoulder pain, or irregular periods, seek care promptly instead of waiting. The first visit confirms an intrauterine pregnancy, heartbeat, and gestational age, and is mostly self-paid.',
              'Most municipalities advise registering after a heartbeat is confirmed, and the pregnancy support grant certification is also based on heartbeat confirmation. Some municipalities require a notification form from the clinic while others have you fill one in at the office, so confirm at the first visit what your municipality requires.',
            ],
          },
          {
            heading: 'Step 2: register at your municipality around weeks 6–10',
            paragraphs: [
              'Around weeks 6–10, take the notification form if your municipality requires one, ID, and something showing your My Number to your municipality. You receive the handbook and prenatal checkup vouchers covering about 14 visits.',
              'The vouchers do not make checkups fully free: amounts above the subsidy are self-paid, and subsidy levels vary by municipality. Whether a proxy may apply, and whether an appointment or interview is required, also varies, so check before you go.',
            ],
            bullets: ['Timing: after heartbeat confirmation, around weeks 6–10', 'Bring: notification form if required, ID, My Number document', 'Receive: handbook and vouchers for about 14 checkups'],
          },
          {
            heading: 'Asking for a foreign-language edition, even after the standard one',
            paragraphs: [
              'Ask for the foreign-language edition when you register. If you already received the standard edition, some municipalities can issue a foreign-language edition additionally, so consult the maternal-health desk.',
              'Confirm with both your clinic and municipality which handbook the checkup records go in, and bring both to visits to be safe. Vouchers are issued separately, so a foreign-language handbook does not change how vouchers work. If you lose the handbook, ask the issuing municipality about reissue; handling varies.',
            ],
          },
          {
            heading: 'At the same time: pregnancy support grants of ¥50,000 plus ¥50,000',
            paragraphs: [
              'The pregnancy support grant pays ¥50,000 first, certified at pregnancy registration with a deadline of two years from the day the heartbeat was confirmed, and then ¥50,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality), ¥100,000 in total for a single baby. Apply to the municipality of your registered address; the registration interview often explains the process.',
              'This is separate money from the ¥500,000 childbirth lump sum. Note the deadline and required documents on registration day so nothing needs re-checking after birth.',
            ],
          },
          {
            heading: 'Step 3: regular checkups, and keep receipts',
            paragraphs: [
              'The usual checkup rhythm is about every 4 weeks until week 23, every 2 weeks from weeks 24–35, and weekly from week 36, about 14 visits in total. Tests outside voucher coverage may be self-paid, so keep receipts and itemized statements for later uses such as the medical expense deduction.',
              'This article is general information, not a diagnosis; contact your clinic if you feel unwell. Offices, documents, and subsidies vary by municipality, so follow your municipality’s latest guidance.',
            ],
          },
        ],
        sources: ['Children and Families Agency', 'Japan Society of Obstetrics and Gynecology', 'Ministry of Health, Labour and Welfare'],
      },
    },
  },
  {
    slug: 'childbirth-500k-enough',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['childbirth-cost', 'procedures-money', 'painless-delivery'],
    locales: {
      zh: {
        title: '日本生孩子费用：50万分娩补助够不够？回国生娃与无痛加算',
        description:
          '出産育児一時金原则50万日元，平均分娩费用约52万、含单间约59万，平均自付约9万。回国生娃48.8万、孕妇支援补助与无痛分娩加算一并算清。',
        keywords: ['日本生孩子费用', '出産育児一時金50万', '回国生娃补助', '无痛分娩费用日本', '孕妇支援补助'],
        sections: [
          {
            heading: '结论：平均不够，先预留约9万日元差额',
            paragraphs: [
              '出産育児一時金（分娩育儿一次性补助）原则上为50万日元。厚生劳动省2024年度统计显示，平均分娩费用约52万日元，含单间差额等合计约59万日元。也就是说平均下来，补助之外还要自付约9万日元上下，而且地区与设施差异很大。',
              '这组数字是全国平均统计，不是你的报价。选医院时先问概算与单间费，把「平均约9万」当作预算下限参考，再用产院自己的概算替换，才不会退院时被差额打个措手不及。',
            ],
          },
          {
            heading: '50万的口径：85天以上、双胎按胎儿数、48.8万的情形',
            paragraphs: [
              '补助对象是怀孕4个月（85天）以上的分娩，双胞胎按胎儿数给付。在未加入产科医疗补偿制度（産科医療補償制度）的设施等情况下，补助为48.8万日元，而不是50万——选设施时确认它是否加入该制度，金额口径就清楚了。',
              '支付方式以直接支付制度为中心：补助直接付给产院，退院时主要只付差额。设施是否采用直接支付由设施定；不用直接支付时，也可以先全额付清再向保险者申请（另有受取代理制度）。预约金、预付金的安排也一并问清。',
            ],
            bullets: [
              '对象：怀孕85天以上的分娩，双胎按胎儿数',
              '原则50万日元；未加入产科医疗补偿制度（産科医療補償制度）等为48.8万日元',
              '直接支付：补助付产院，退院付差额；不用直接支付可先付清再申请',
            ],
          },
          {
            heading: '费用低于补助时：差额可申请，期限2年',
            paragraphs: [
              '如果实际费用低于补助，差额可向所加入的保险者申请，期限为分娩次日起2年内。收据与明细要留好，差额申请与医疗费扣除都用得上。',
              '反过来，费用高于补助的部分就是自付。把概算、单间费、预约金三项在孕期确认完，退院结算时只需要核对明细，而不是第一次知道价格。',
            ],
          },
          {
            heading: '回国生娃也能领：海外48.8万，先付后申',
            paragraphs: [
              '分娩时有日本公共医疗保险资格（含被扶养者；退职后6个月内分娩另有资格丧失后给付，须满足在职满1年等条件）的话，在海外分娩也能向所加入的保险者申请。海外设施不在产科医疗补偿制度（産科医療補償制度）对象内，金额为48.8万日元；不能用直接支付制度，要先全额支付再申请。',
              '期限为分娩次日起2年内，材料包括海外医疗机构证明、能确认出境的书类、外国语书类的日文翻译（需译者签名等）。计划回国生娃的，出发前先向保险者确认材料清单，免得回日本后补材料来回折腾。',
            ],
            bullets: [
              '前提：分娩时有日本医保资格（含被扶养者；退职后6个月内另有给付）',
              '金额48.8万日元；无直接支付，先全额支付后申请',
              '期限：分娩次日起2年内；材料含日文翻译',
            ],
          },
          {
            heading: '另外两笔：孕妇支援补助与无痛分娩加算',
            paragraphs: [
              '孕妇支援补助（妊婦支援給付金）是另一笔钱：第一次5万日元、第二次按胎儿数每人5万日元（预产期前8周起可届出），单胎合计10万日元，与50万分开计算。做总预算时把这10万算进来，预算里只算一次，别和分娩差额重复抵扣。',
              '无痛分娩的硬膜外麻醉费用原则上是自费加算，设施公布的例子约10～15万日元为参考。东京都另有最高10万日元补助，但条件较严：须在东京都公布的対象医療機関分娩、在都内自治体做妊娠届出并持续住民登録至申请日、2025年10月1日以后分娩，且申请期限为分娩次日起1年内，预算前先确认自己是否符合。是否提供、时段与收费因设施差异大，预约前确认，并把加算写进预算。',
            ],
          },
          {
            heading: '省钱顺序：问概算、确认支付、留收据',
            paragraphs: [
              '顺序建议是：选医院时先问概算与单间费，确认支付方式与预约金、预付金，孕期把孕妇支援补助的申请期限记下，产后保留所有收据与明细。金额口径因设施、保险与自治体而异，本文数字为全国平均与制度原则，你的产院报价才是准数。',
            ],
            bullets: ['概算与单间费先问', '支付方式、预约金确认', '收据明细全留：差额申请与医疗费扣除都用得上'],
          },
        ],
        sources: ['厚生労働省', '協会けんぽ', 'こども家庭庁'],
      },
      ja: {
        title: '出産育児一時金50万円で足りる？平均費用・海外出産・無痛分娩の自己負担',
        description:
          '一時金は原則50万円、平均出産費用は約52万円、室料差額等を含む合計は約59万円で、平均約9万円の自己負担。海外出産48.8万円や無痛分娩の加算も整理しました。',
        keywords: ['出産費用 平均', '出産育児一時金 50万円', '海外出産 一時金 48.8万円', '無痛分娩 費用', '妊婦支援給付金'],
        sections: [
          {
            heading: '結論：平均では足りず、約9万円の差額を見込む',
            paragraphs: [
              '出産育児一時金は原則50万円です。厚生労働省の2024年度集計では、平均出産費用は約52万円、室料差額等を含む合計負担額は約59万円でした。平均すると一時金のほかに約9万円の自己負担が見込まれ、地域・施設差も大きいのが実情です。',
              'これは全国平均であり、あなたの見積もりではありません。産院選びの段階で概算と室料差額を確認し、平均の約9万円を予算の下限の目安として、施設の概算に置き換えてください。',
            ],
          },
          {
            heading: '50万円の条件：85日以上、双胎は胎児数分、48.8万円の場合',
            paragraphs: [
              '対象は妊娠4か月（85日）以上の出産で、双胎の場合は胎児数分が支給されます。産科医療補償制度に未加入の施設などでは48.8万円になります。施設が制度に加入しているかどうかで金額が変わるため、予約時に確認しましょう。',
              '支払いは直接支払制度が中心で、一時金が産院へ直接払われ、退院時は差額の支払いが主になります。直接支払制度を採用するかどうかは施設で決まりますが、直接支払を使わず全額支払ってから保険者へ申請することもできます（受取代理制度もあります）。予約金や前払金の扱いもあわせて確認してください。',
            ],
            bullets: ['対象：妊娠85日以上の出産、双胎は胎児数分', '原則50万円、未加入施設などは48.8万円', '直接支払では退院時に差額を支払う'],
          },
          {
            heading: '費用が一時金より安い場合：差額申請は2年以内',
            paragraphs: [
              '出産費用が一時金より少なければ、差額を加入する保険者へ申請できます。期限は出産日の翌日から2年以内です。領収書と明細は、差額申請にも医療費控除にも使うため保管してください。',
              '逆に一時金を超えた分が自己負担です。概算、室料差額、予約金の3点を妊娠中に確認しておけば、退院時の精算は明細の確認だけで済みます。',
            ],
          },
          {
            heading: '海外出産でも申請可能：48.8万円、支払い後の申請',
            paragraphs: [
              '出産時点で日本の公的医療保険の資格があれば（被扶養者も含みます。退職後6か月以内の出産には、被保険者期間1年以上などの条件で資格喪失後の給付もあります）、海外出産でも加入する保険者へ申請できます。海外施設は産科医療補償制度の対象外のため金額は48.8万円で、直接支払制度は使えず、全額支払い後の申請になります。',
              '期限は出産日の翌日から2年以内で、海外医療機関の証明書、渡航が確認できる書類、外国語書類の日本語訳（翻訳者の署名等）が必要です。海外出産を予定する場合は、出発前に保険者へ必要書類を確認しておきましょう。',
            ],
          },
          {
            heading: '別の2つ：妊婦支援給付金と無痛分娩の加算',
            paragraphs: [
              '妊婦支援給付金は1回目5万円、2回目は胎児1人につき5万円（出産予定日の8週間前から届出可能）で、単胎では合計10万円です。一時金50万円とは別の給付として、総予算に入れてください。',
              '無痛分娩の麻酔費用は原則自己負担の加算で、施設の公表例では約10〜15万円が目安です。東京都には最大10万円の助成がありますが、都が公表する対象医療機関での出産、都内自治体での妊娠届出と申請日まで継続した都内住民登録、2025年10月1日以降の出産が条件で、申請期限は出産日の翌日から1年以内です。その他の自治体の助成がある場合もあります。対応の有無、時間帯、料金は施設により大きく異なるため、予約前に確認して予算に加えてください。',
            ],
          },
          {
            heading: '確認の順番：概算、支払い方式、領収書',
            paragraphs: [
              '産院選びで概算と室料差額を聞き、支払い方式と予約金を確認し、妊婦支援給付金の申請期限をメモし、領収書と明細をすべて保管する。この順番で進めれば、金額の見通しが立ちます。金額は施設・保険・自治体により異なり、本文の数字は全国平均と制度の原則です。',
            ],
            bullets: ['概算と室料差額を先に聞く', '支払い方式と予約金を確認', '領収書と明細は差額申請・医療費控除用に保管'],
          },
        ],
        sources: ['厚生労働省', '協会けんぽ', 'こども家庭庁'],
      },
      en: {
        title: 'Is Japan’s ¥500,000 Childbirth Grant Enough? Average Costs and Extras',
        description:
          'The 500,000 yen lump sum versus average costs of 520,000-590,000 yen, plus overseas birth and epidural anesthesia extras.',
        keywords: ['childbirth cost Japan average', 'childbirth lump sum 500000 yen', 'overseas birth grant Japan', 'painless delivery cost Japan'],
        sections: [
          {
            heading: 'The short answer: on average, no — budget about ¥90,000 more',
            paragraphs: [
              'The childbirth lump sum (shussan ikuji ichijikin) is ¥500,000 in principle. MHLW FY2024 figures put average childbirth cost at about ¥520,000, and about ¥590,000 including room charges and similar items. On average that leaves roughly ¥90,000 to pay yourself, with large regional and facility differences.',
              'These are national averages, not your quote. Ask for an estimate and room charges when choosing a hospital, treat the average ¥90,000 as a budgeting floor, and replace it with your facility’s own estimate.',
            ],
          },
          {
            heading: 'The ¥500,000 rules: 85 days, per baby for twins, and the ¥488,000 case',
            paragraphs: [
              'The grant covers births at four months (85 days) of pregnancy or later, and twins are paid per baby. At facilities not enrolled in the obstetric compensation scheme and similar cases, the amount is ¥488,000 instead of ¥500,000, so confirm your facility’s enrollment when booking.',
              'Payment is mainly by direct payment: the grant goes straight to the hospital and you mainly pay the difference at discharge. Whether a facility offers direct payment is up to the facility, but you can also pay in full yourself and claim from your insurer afterward (a proxy-receipt arrangement also exists), so also confirm booking deposits and prepayments.',
            ],
            bullets: ['Covers births at 85 days or later; twins paid per baby', '¥500,000 in principle; ¥488,000 in non-enrolled and similar cases', 'Direct payment: you pay the difference at discharge'],
          },
          {
            heading: 'If costs are lower: claim the difference within two years',
            paragraphs: [
              'If actual costs are below the lump sum, you can claim the difference from your insurer within two years from the day after birth. Keep receipts and itemized statements; they serve both the difference claim and the medical expense deduction.',
              'Anything above the lump sum is your own payment. Confirming the estimate, room charges, and deposit during pregnancy turns discharge settlement into a check of the statement rather than a first look at the price.',
            ],
          },
          {
            heading: 'Giving birth overseas: ¥488,000, claimed after paying in full',
            paragraphs: [
              'If you hold Japanese public health insurance eligibility at the time of birth (including as a dependent; a separate post-eligibility benefit can apply to a birth within six months of leaving a job, subject to conditions such as at least one year insured), you can claim from your insurer even for an overseas birth. Overseas facilities are outside the obstetric compensation scheme, so the amount is ¥488,000, and direct payment is unavailable — you pay in full and claim afterward.',
              'The deadline is two years from the day after birth. Documents include the overseas facility’s certificate, proof of travel, and Japanese translations of foreign-language documents with translator signature. If you plan to give birth in your home country, confirm the document list with your insurer before departure.',
            ],
          },
          {
            heading: 'Two more amounts: support grants and epidural anesthesia',
            paragraphs: [
              'The pregnancy support grant is separate money: ¥50,000 first and then ¥50,000 per fetus (reportable from eight weeks before the due date), ¥100,000 total for a single baby. Include it in your overall budget without double-counting it against the delivery difference.',
              'Epidural anesthesia for labor is in principle a self-paid add-on, around ¥100,000–150,000 in published facility examples. Tokyo offers a subsidy of up to ¥100,000, but conditions are strict: delivery at a Tokyo-designated facility, pregnancy registration with a Tokyo municipality and continuous Tokyo residence registration through the application date, birth on or after 1 October 2025, and application within one year from the day after birth, so check eligibility before budgeting. Availability, hours, and fees vary greatly by facility, so confirm before booking and add it to your budget.',
            ],
          },
          {
            heading: 'A sensible order: estimate, payment method, receipts',
            paragraphs: [
              'Ask for the estimate and room charges when choosing a hospital, confirm the payment method and deposit, note the support-grant deadline during pregnancy, and keep every receipt and statement. Amounts vary by facility, insurer, and municipality; the figures here are national averages and scheme rules, and your hospital’s quote is the number that counts.',
            ],
            bullets: ['Ask for estimate and room charges first', 'Confirm payment method and deposit', 'Keep receipts for the difference claim and tax deduction'],
          },
        ],
        sources: ['Ministry of Health, Labour and Welfare', 'Japan Health Insurance Association (Kyokai Kenpo)', 'Children and Families Agency'],
      },
    },
  },
  // 注意:本篇中文版为本地化改写(以国内词对应关系开篇、结尾为日文词清单),与日英版结构不同,非逐句翻译;改数字/期限/孕周时三语同步核对。
  {
    slug: 'tangshai-dapaiji-japan-checks',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['maternal-health-handbook', 'early-pregnancy-symptoms'],
    locales: {
      zh: {
        title: '唐筛、大排畸、四维在日本对应什么检查？NIPT与性别告知说明',
        description:
          '唐筛、大排畸在日本没有同名项目；日本有4D超声，但多为自费观赏项目。接近的是NT测量（约11～13周）、NIPT（约10周起）等出生前检查与中期超声（约18～22周），但内容、时期与费用口径不同，不能等价替换，先向产院确认。',
        keywords: ['唐筛日本', '大排畸日本', '日本产检', 'NIPT日本自费', '四维日本对应检查'],
        sections: [
          {
            heading: '先说结论：没有同名项目，别拿国内词去产院问',
            paragraphs: [
              '唐筛、大排畸在日本没有同名项目，拿着国内词去产院问，对方多半听不懂。日本有4D超声（4Dエコー），但多为自费的观赏项目，不等于国内的大排畸。接近的检查有三类：孕早期超声的NT测量、NIPT等出生前检查、孕中期超声。但项目内容、时期、费用口径都和国内不同，不能当作等价替换，具体向产院确认。',
              '实用的做法是第一次产检就把想问的检查列出来，用日文词确认：出生前検査（しゅっせいぜんけんさ）、NT、NIPT、超音波検査。时期错过就做不了的项目有不少（参考孕周见各节），别等国内时间表对齐了再问。',
            ],
          },
          {
            heading: 'NT测量：孕早期超声的一部分',
            paragraphs: [
              'NT测量是在孕早期超声中看胎儿颈项透明层厚度，参考孕周约11～13周，是出生前检查评估的一部分。它不是国内唐筛的同名项目，是否实施、如何解读、后续是否需要其他检查，都由产院结合整体情况说明。',
              '想了解这一项时，直接向产院问NT与出生前検査的安排与时期；本篇为一般信息整理，不是医疗诊断，也不承诺与国内项目等价。',
            ],
          },
          {
            heading: 'NIPT等出生前检查：多为自费，先问费用与对象条件',
            paragraphs: [
              '出生前检查多为自付，费用因医疗机构而异，本文不列具体金额，因为设施之间差异大、写一个固定数字反而误导。NIPT参考孕周约10周起（因设施而异），有认证设施与非认证设施之分，阳性时可能需要羊水检查等确定诊断；能了解的范围也因检查而异。',
              '是否接受检查、接受哪一种，包括费用与后续流程在内，事先和产院商量。把「做不做」也当作一个正当选项来讨论，而不是默认必做。',
            ],
            bullets: [
              '费用：多为自付，因设施而异，事先确认',
              'NIPT：有认证设施与非认证设施',
              '阳性时：可能需要羊水检查等确定诊断',
              '参考孕周：NT约11～13周、NIPT约10周起、中期超声约18～22周（因设施而异）',
            ],
          },
          {
            heading: '中期超声：接近「大排畸」时段，但叫法与范围因设施而异',
            paragraphs: [
              '孕中期（参考孕周约18～22周）用超声确认胎儿发育与形态，时段上接近国内说的「大排畸」，但检查范围与叫法因设施而异。日本有4D超声（4Dエコー），但多为自费观赏项目，不等于大排畸。想确认能看到什么、是否另有自费项目，产检时直接问超音波検査的内容。',
              '性别告知同理：是否告知、何时告知，因设施方针而异；即使到了超声可能确认的时期，也可能因角度看不清。想知道或不想知道，健诊时先向产院说明，免得被默认告知或默认不告知。',
            ],
          },
          {
            heading: '日本产检的骨架：约14次定期健诊',
            paragraphs: [
              '日本产检的骨架是定期健诊：至23周为止约4周1次、24～35周约2周1次、36周后约1周1次，全程约14次，内容包括血压、尿、体重、超声、血液检查等。建档时领的受诊票覆盖其中一部分，对象外检查可能自费，收据留好。',
              '把NT、NIPT、中期超声放在这条骨架上理解：定期健诊是人人走的主线，出生前检查是需要单独确认时期、费用与意愿的支线。第一次产检前列好问题清单，是最省事的准备。',
            ],
            bullets: ['至23周为止约4周1次', '24～35周约2周1次', '36周后约1周1次，全程约14次', '受诊票覆盖一部分，对象外可能自费'],
          },
          {
            heading: '去产院这样问：日文词备好，时期先确认',
            paragraphs: [
              '可以备好四个词：出生前検査、NT、NIPT、超音波検査，再加一句确认时期与费用。检查选择请与产院医生商量；本篇不作诊断，也不承诺项目等价，设施的最新说明为准。',
            ],
          },
        ],
        sources: ['日本産科婦人科学会', 'こども家庭庁', '厚生労働省'],
      },
      ja: {
        title: '出生前検査（NIPT・NT）と中期超音波検査：日本での受け方と費用',
        description:
          'NT測定、NIPTなどの出生前検査、中期の超音波検査について、内容・時期・費用の考え方と性別告知の方針をまとめました。多くは自己負担で施設により異なります。',
        keywords: ['出生前検査 NIPT', 'NT測定', '中期超音波検査', '妊婦健診 約14回', '性別告知 いつ'],
        sections: [
          {
            heading: 'まず全体像：定期健診が主線、出生前検査は別に確認する',
            paragraphs: [
              '日本の妊婦健診は、23週までは約4週に1回、24〜35週は約2週に1回、36週以降は約1週に1回、全体で約14回が目安です。血圧、尿、体重、超音波、血液検査などが含まれ、妊娠届出で受け取る受診票が一部をカバーします。',
              'NT測定やNIPTなどの出生前検査は、この定期健診とは別に、時期・費用・受けるかどうかを確認する項目です。時期を過ぎると受けられない検査もあるため、初回の健診で希望を伝えておくと安心です。',
            ],
          },
          {
            heading: 'NT測定：妊娠初期の超音波で見る項目',
            paragraphs: [
              'NT測定は、妊娠初期の超音波で胎児の首の後ろの透明層の厚さを見るもので、目安は妊娠11〜13週頃、出生前検査の評価の一部です。実施の有無や結果の受け止め方、追加検査の必要性は、産院が全体の状況とあわせて説明します。',
              '気になる場合は、出生前検査全体の案内とあわせて、NTの時期と進め方を産院へ確認してください。本記事は一般的な情報であり、診断ではありません。',
            ],
          },
          {
            heading: 'NIPTなどの出生前検査：多くが自己負担、費用は施設次第',
            paragraphs: [
              '出生前検査は多くが自己負担で、費用は医療機関により異なります。NIPTの目安は妊娠10週頃から（施設により異なります）で、認証施設と非認証施設があり、陽性の場合は確定検査が必要になることがあります。対象週数や分かる範囲も検査ごとに異なります。',
              '受けるかどうかも含め、費用と内容、結果が出た後の流れまで事前に産院で確認してください。受けないという選択も含めて相談できる項目です。',
            ],
            bullets: ['費用は多くが自己負担で施設により異なる', 'NIPTは認証施設と非認証施設がある', '陽性の場合は確定検査が必要になることがある', '目安：NT 11〜13週頃、NIPT 10週頃から、中期超音波18〜22週頃（施設により異なる）'],
          },
          {
            heading: '中期の超音波検査と性別告知',
            paragraphs: [
              '妊娠中期（目安は18〜22週頃）の超音波検査では、胎児の発育や形態を確認します。4Dエコーを提供する施設も多いですが、多くは自己負担の記念・観賞用で、形態確認の検査とは別です。検査の範囲や呼び方は施設により異なるため、何を確認する検査なのか、自己負担の追加項目があるのかを健診時に確認しましょう。',
              '性別を伝えるかどうか・時期は施設の方針により異なります。超音波で確認できる時期でも、見え方によっては分からないことがあります。知りたい・知りたくないの希望は、健診のときに産院へ伝えておきましょう。',
            ],
          },
          {
            heading: '費用の考え方：受診票の対象かどうかで分かれる',
            paragraphs: [
              '定期健診は受診票が一部をカバーし、対象外の検査は自己負担になる場合があります。出生前検査は多くが自己負担のため、受診票とは別に予算を見込んでください。領収書と明細は保管しておきましょう。',
              '金額を一律に示せないほど施設差が大きい項目です。予約の前に、検査名・時期・費用・結果の伝え方をセットで確認するのが確実です。',
            ],
            bullets: ['23週まで約4週に1回', '24〜35週は約2週に1回', '36週以降は約1週に1回、全体で約14回', '対象外の検査は自己負担の場合あり'],
          },
          {
            heading: '初回健診で確認したいこと',
            paragraphs: [
              '出生前検査を受ける希望があるか、NTや中期超音波の時期、NIPTの費用と施設の区分、性別告知の希望。この4点を初回健診で伝えておけば、時期を逃さずに済みます。検査の選択は産院の医師と相談し、施設の最新案内を優先してください。',
            ],
          },
        ],
        sources: ['日本産科婦人科学会', 'こども家庭庁', '厚生労働省'],
      },
      en: {
        title: 'Prenatal Screening in Japan: NT, NIPT, and Mid-Pregnancy Ultrasound',
        description:
          'NT, NIPT, and mid-pregnancy ultrasound in Japan: timing, self-paid costs, and sex-disclosure policy by facility.',
        keywords: ['NIPT Japan cost', 'NT scan Japan', 'prenatal testing Japan', 'mid pregnancy ultrasound Japan', 'baby sex disclosure Japan'],
        sections: [
          {
            heading: 'The overall picture: regular checkups plus separately confirmed testing',
            paragraphs: [
              'Prenatal checkups in Japan run about every 4 weeks until week 23, every 2 weeks from weeks 24–35, and weekly from week 36 — about 14 visits in total, covering blood pressure, urine, weight, ultrasound, and blood tests. Vouchers from pregnancy registration cover part of this.',
              'NT measurement and prenatal testing such as NIPT sit outside that main line: timing, cost, and whether to test at all need separate confirmation. Some tests cannot be done once their window passes, so raise your wishes at the first checkup.',
            ],
          },
          {
            heading: 'NT measurement: part of early-pregnancy ultrasound',
            paragraphs: [
              'NT measurement looks at the thickness of the fluid-filled space at the back of the fetal neck during early ultrasound, typically around weeks 11–13, as part of prenatal assessment. Whether it is offered, how results are interpreted, and whether further testing follows are explained by your clinic in context.',
              'If this matters to you, ask about NT timing together with the clinic’s overall prenatal-testing guidance. This article is general information, not a diagnosis.',
            ],
          },
          {
            heading: 'NIPT and other prenatal testing: mostly self-paid, fees vary',
            paragraphs: [
              'Prenatal testing is mostly self-paid, and fees vary by facility, so no single amount is listed here. NIPT is typically available from around week 10 (varying by facility) at certified and non-certified facilities, and a positive result may require a confirmatory test. Eligible weeks and what each test can show also differ.',
              'Confirm cost, content, and what happens after results with your clinic beforehand — including the option of not testing, which is a legitimate choice to discuss.',
            ],
            bullets: ['Mostly self-paid; fees vary by facility', 'NIPT at certified and non-certified facilities', 'A positive result may need a confirmatory test', 'Typical timing: NT weeks 11–13, NIPT from around week 10, mid-pregnancy ultrasound weeks 18–22 (varies by facility)'],
          },
          {
            heading: 'Mid-pregnancy ultrasound and sex disclosure',
            paragraphs: [
              'Mid-pregnancy ultrasound, typically around weeks 18–22, checks fetal growth and anatomy. Many facilities also offer 4D ultrasound, but it is usually a self-paid keepsake viewing service, separate from the anatomy examination. The scope and naming of the examination vary by facility, so ask at a checkup what will be examined and whether any part is an extra self-paid item.',
              'Whether and when the baby’s sex is disclosed depends on facility policy, and even at stages where ultrasound may show it, the view is not always clear. Tell your clinic whether you want to know or not, so the default does not decide for you.',
            ],
          },
          {
            heading: 'How costs split: voucher coverage versus self-paid testing',
            paragraphs: [
              'Vouchers cover part of regular checkups, while tests outside coverage may be self-paid. Prenatal testing is mostly self-paid on top of that, so budget for it separately and keep receipts and itemized statements.',
              'Facility differences are too large for a single price. Before booking, confirm the test name, timing, fee, and how results are communicated as one set.',
            ],
            bullets: ['Every 4 weeks until week 23', 'Every 2 weeks in weeks 24–35', 'Weekly from week 36, about 14 visits total', 'Tests outside voucher coverage may be self-paid'],
          },
          {
            heading: 'What to confirm at the first checkup',
            paragraphs: [
              'Four points cover most cases: whether you want prenatal testing, NT and mid-pregnancy ultrasound timing, NIPT cost and facility certification, and your sex-disclosure preference. Raising them at the first checkup keeps every window open. Discuss choices with your clinic doctor and follow the facility’s latest guidance.',
            ],
          },
        ],
        sources: ['Japan Society of Obstetrics and Gynecology', 'Children and Families Agency', 'Ministry of Health, Labour and Welfare'],
      },
    },
  },
  {
    slug: 'hospital-bag-three-bags',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['hospital-bag', 'shopping'],
    locales: {
      zh: {
        title: '日本入院包三袋分装：阵痛包、住院包、退院包清单与别急着买的',
        description:
          '日本产院习惯把入院包分三袋：阵痛时马上用的、住院期间用的、退院用的。怀孕8个月（28～31周）左右备好，先对照产院携带清单再买，避免产褥用品买重复。',
        keywords: ['日本入院包', '待产包清单', '阵痛包', '入院バッグ', '日本生娃准备'],
        sections: [
          {
            heading: '为什么分三袋：阵痛时不用翻箱子',
            paragraphs: [
              '国内待产包常是一大箱，日本产院更习惯分三袋：阵痛时马上用的、住院期间用的、退院用的。分开装的好处是阵痛时不用翻箱子，家人也能按袋拿；退院袋甚至可以之后再送来，不必一开始就全带去。',
              '目标是怀孕8个月（28～31周）左右备好。先对照产院的携带清单再买——很多产褥用品产院会提供，买重复最浪费。以产院清单为准，通用清单只用来查漏。',
            ],
          },
          {
            heading: '① 阵痛包：马上要用的放一袋',
            paragraphs: [
              '阵痛包放的是到院后立刻要用的东西：证件一袋、喝水与补充能量的小物、擦汗毛巾等。证件单独用文件袋装好，阵痛中找证件是最容易手忙脚乱的环节。',
            ],
            bullets: [
              '证件一袋：母子健康手册、マイナ保険証（个人编号卡医保）或资格确认书、就诊卡、入院材料',
              '吸管盖、饮料或果冻饮料',
              '擦汗毛巾、发圈、润唇膏',
              '产褥内裤1条加夜用卫生巾',
              '零钱、充电器',
            ],
          },
          {
            heading: '② 住院包：住院期间的日常用品',
            paragraphs: [
              '住院包以换洗衣物与洗漱为主。前开睡衣方便哺乳与检查，数量按住院天数与洗衣条件准备；拖鞋有些产院禁止、指定穿包脚跟的鞋，先确认规定再买，别买完才发现不能穿。',
              '延长线、S型挂钩这类小物不是必需，但有更方便。耳机、洗衣袋、杯子等按个人习惯增减，原则是住院期间每天用得上的才进这一袋。',
            ],
            bullets: [
              '前开睡衣2～3套',
              '产褥内裤合计2～4条、哺乳文胸2～3件',
              '毛巾、洗漱用品、纸巾、杯子',
              '耳机、洗衣袋、延长线或S型挂钩（有更方便）',
              '鞋：先确认产院规定，有些禁止拖鞋',
            ],
          },
          {
            heading: '③ 退院包：宝宝与自己的回家行头',
            paragraphs: [
              '退院包放宝宝贴身衣、婴儿服、包被、回家用尿布和湿巾，以及自己的退院衣服。这一袋可以让家人之后送来，所以不用和阵痛包一起拎去医院。',
              '宝宝衣服的季节感按预产期选，包被的厚薄同理。自己的退院衣服选宽松、方便穿脱的，产后身材与伤口情况都和孕前不同。',
            ],
          },
          {
            heading: '别急着买：先问产院提供什么、给多少',
            paragraphs: [
              '三样东西建议缓买：大量新生儿尿布（产院供给多）、吸奶器（看母乳情况再说）、环形坐垫（多可借）。产褥垫等产院套装里常有，问清数量再买，缺多少补多少。',
              '购物顺序因此是：先拿产院携带清单，划掉产院提供的，再按三袋补齐。通用待产包清单只用来查漏，不用来照单全买。',
            ],
            bullets: ['大量新生儿尿布：产院供给多，先缓', '吸奶器：看母乳情况再决定', '环形坐垫：多可向产院借', '产褥用品：问清套装数量再补'],
          },
          {
            heading: '最后一步：让伴侣知道三袋在哪',
            paragraphs: [
              '备好之后，让伴侣知道三袋放在哪、里面有什么，阵痛时不用你指挥也能拿走。怀孕8个月（28～31周）左右完成对照、自查与告知，之后只需按产检时的新说明微调。',
            ],
            bullets: ['三袋分好并贴上用途', '证件齐全放阵痛包', '产院清单对照完毕', '伴侣知道位置与内容'],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会'],
      },
      ja: {
        title: '入院バッグは3つに分ける：陣痛・入院・退院バッグの中身',
        description:
          '入院バッグは陣痛時、入院中、退院時の3つに分けると慌てません。妊娠8か月頃までに、産院の持ち物リストを確認してからそろえる順番をまとめました。',
        keywords: ['入院バッグ 中身', '陣痛バッグ', '出産準備 リスト', '産褥ショーツ 何枚', '退院バッグ'],
        sections: [
          {
            heading: '3つに分ける理由：陣痛時に探さなくて済む',
            paragraphs: [
              '入院バッグは、陣痛時にすぐ使うもの、入院中に使うもの、退院時に使うものの3つに分けるのがおすすめです。陣痛の最中に大きな荷物を探さずに済み、家族も袋ごとに運べます。退院バッグは後から届けてもらうこともできます。',
              '目安は妊娠8か月（28〜31週）頃までに準備することです。まず産院の持ち物リストを確認してから買いましょう。産褥用品など産院で用意されるものも多く、重複購入が一番の無駄になります。リストは産院により異なるため、産院の案内を優先してください。',
            ],
          },
          {
            heading: '① 陣痛バッグ：到着してすぐ使うもの',
            paragraphs: [
              '陣痛バッグには、書類一式と、飲み物や汗対策など到着後すぐに使うものを入れます。書類はファイルなどにまとめておくと、陣痛中に探さずに済みます。',
            ],
            bullets: [
              '書類一式：母子健康手帳、マイナ保険証または資格確認書、診察券、入院書類',
              'ストローキャップ、飲み物やゼリー飲料',
              '汗拭きタオル、ヘアゴム、リップクリーム',
              '産褥ショーツ1枚と夜用ナプキン',
              '小銭、充電器',
            ],
          },
          {
            heading: '② 入院バッグ：入院中の日用品',
            paragraphs: [
              '入院バッグは着替えと洗面用品が中心です。前開きのパジャマは授乳や診察に便利です。スリッパは禁止で、かかとのある靴を指定する産院もあるため、買う前に規定を確認してください。',
              '延長コードやS字フックは必須ではありませんが、あると便利です。イヤホンや洗濯袋、コップなどは、入院中に毎日使うかどうかで選んでください。',
            ],
            bullets: [
              '前開きパジャマ2〜3着',
              '産褥ショーツ合計2〜4枚、授乳ブラ2〜3枚',
              'タオル、洗面用品、ティッシュ、コップ',
              'イヤホン、洗濯袋、延長コードやS字フック',
              '靴は産院の規定を先に確認',
            ],
          },
          {
            heading: '③ 退院バッグ：赤ちゃんと自分の帰宅用',
            paragraphs: [
              '退院バッグには、赤ちゃんの肌着、ベビー服、おくるみ、帰宅用の紙おむつとおしりふき、自分の退院時の服を入れます。家族に後から届けてもらえるため、陣痛バッグと一緒に持っていく必要はありません。',
              '赤ちゃんの服やおくるみの厚さは出産予定日の季節に合わせ、自分の服はゆったりして着脱しやすいものを選んでください。',
            ],
          },
          {
            heading: '急いで買わないもの：産院の用意を確認してから',
            paragraphs: [
              '新生児用紙おむつの大量購入（産院の支給が多い）、搾乳器（母乳の状況を見てから）、円座クッション（借りられることが多い）は、急いで買う必要がありません。産褥パッドなども産院のセットに含まれることが多いため、数量を確認してから不足分だけ買い足しましょう。',
              '買い物の順番は、産院リストを入手し、産院が用意するものを除き、3つのバッグごとに不足を補うことです。一般的なリストは漏れ確認用で、全部買うためのものではありません。',
            ],
            bullets: ['紙おむつの大量購入は後回し', '搾乳器は母乳の状況を見てから', '円座クッションは借りられる場合が多い', '産褥用品はセット内容を確認してから'],
          },
          {
            heading: '仕上げ：パートナーが場所と中身を知っていること',
            paragraphs: [
              '準備ができたら、3つのバッグの置き場所と中身をパートナーと共有してください。陣痛時に指示しなくても持ち出せる状態が完成形です。妊娠8か月頃までに確認を終え、その後は健診時の案内で微調整しましょう。',
            ],
            bullets: ['3つのバッグに用途を表示', '書類は陣痛バッグに一式', '産院リストと照合済み', 'パートナーが場所と中身を把握'],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会'],
      },
      en: {
        title: 'The Three-Bag Hospital Packing System for Birth in Japan',
        description:
          'Labor, hospital-stay, and discharge bags for birth in Japan: pack around month 8 (weeks 28–31) and check your hospital list first.',
        keywords: ['hospital bag Japan birth', 'labor bag checklist Japan', 'what to pack hospital birth Japan', 'discharge bag baby Japan'],
        sections: [
          {
            heading: 'Why three bags: no digging through luggage during labor',
            paragraphs: [
              'Hospitals in Japan commonly suggest three bags: one for labor, one for the hospital stay, and one for discharge. You never dig through a single large suitcase during contractions, family members can carry bags by purpose, and the discharge bag can even be brought later.',
              'Aim to be packed around month 8 of pregnancy (weeks 28–31). Check your hospital’s packing list before buying: many postpartum supplies are provided, and duplicates are the most common waste. Your hospital’s list is the one to follow; general lists are only for spotting gaps.',
            ],
          },
          {
            heading: 'Bag 1, labor: what you need immediately on arrival',
            paragraphs: [
              'The labor bag holds documents and small comforts for arrival: drinks, a sweat towel, and similar items. Keep documents together in one folder so nothing needs hunting for during contractions.',
            ],
            bullets: [
              'Documents: health handbook, My Number insurance card or eligibility certificate, patient card, admission forms',
              'Straw cap, drinks or jelly drinks',
              'Sweat towel, hair tie, lip balm',
              'One pair of postpartum underwear plus a night pad',
              'Small change and a charger',
            ],
          },
          {
            heading: 'Bag 2, hospital stay: everyday items',
            paragraphs: [
              'The stay bag centers on changes of clothes and toiletries. Front-opening pajamas help with breastfeeding and examinations. Some hospitals prohibit slippers and specify shoes with a heel strap, so confirm the rule before buying footwear.',
              'An extension cord or S-hooks are optional but handy. Earphones, a laundry bag, and a cup belong here only if you will actually use them daily during the stay.',
            ],
            bullets: [
              'Front-opening pajamas, 2–3 sets',
              'Postpartum underwear, 2–4 pairs total; nursing bras, 2–3',
              'Towels, toiletries, tissues, a cup',
              'Earphones, laundry bag, extension cord or S-hooks',
              'Footwear: check hospital rules first',
            ],
          },
          {
            heading: 'Bag 3, discharge: going-home clothes for baby and you',
            paragraphs: [
              'The discharge bag holds the baby’s underwear and outfit, a wrap, diapers and wipes for the trip home, and your own going-home clothes. Family can bring it later, so it does not need to travel with the labor bag.',
              'Match baby clothes and wrap thickness to the season around your due date, and choose loose, easy-to-wear clothes for yourself; your body after birth differs from before pregnancy.',
            ],
          },
          {
            heading: 'Do not rush to buy: check what the hospital provides',
            paragraphs: [
              'Three purchases can wait: large stocks of newborn diapers (hospitals provide many), a breast pump (decide after seeing how breastfeeding goes), and a donut cushion (often available to borrow). Postpartum pads are frequently in the hospital set, so confirm quantities and top up only the shortfall.',
              'The shopping order is therefore: get the hospital list, cross off what the hospital provides, then fill each of the three bags. General packing lists are for spotting gaps, not for buying everything on them.',
            ],
            bullets: ['Bulk newborn diapers: wait', 'Breast pump: decide after birth', 'Donut cushion: often borrowable', 'Postpartum supplies: confirm set contents first'],
          },
          {
            heading: 'Final step: your partner knows where each bag is',
            paragraphs: [
              'Once packed, make sure your partner knows where the three bags are and what is inside, so they can grab them without instructions during labor. Finish the check by around month 8, then adjust only as checkup guidance requires.',
            ],
            bullets: ['Label each bag by purpose', 'Documents complete in the labor bag', 'Hospital list checked off', 'Partner knows locations and contents'],
          },
        ],
        sources: ['Children and Families Agency', 'Japan Society of Obstetrics and Gynecology'],
      },
    },
  },
  {
    slug: 'foreign-residents-procedures-japan',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    relatedTopics: ['foreign-residents-japan', 'postpartum-deadlines'],
    locales: {
      zh: {
        title: '在日外国人、国际夫妻怀孕生娃手续全程：建档到宝宝在留与护照',
        description:
          '在日外国人与国际夫妻从怀孕到产后的手续全程：建档与母子健康手册中文版、孕妇支援补助、出生申报14天、宝宝在留30天、国籍护照确认与自治体差异。',
        keywords: ['在日外国人生娃手续', '国际夫妻日本生娃', '宝宝在留资格30天', '母子手帐中文版', '日本建档'],
        sections: [
          {
            heading: '全程一条线：孕期建档，产后按期限办',
            paragraphs: [
              '在日外国人、国际夫妻的怀孕生娃手续，可以分成孕期与产后两段：孕期在住所地市区町村建档（妊娠届出），领取母子健康手册与产检受诊票，并确认孕妇支援补助；产后按出生申报14天、儿童津贴15天、外国籍宝宝在留30天的期限推进。',
              '与日本籍家庭相比，额外要确认的是三件事：外国语版手册、宝宝的在留资格、宝宝的国籍与护照。各自治体、入管和使领馆的要求不同，孕期逐项确认好，产后照着办即可。',
            ],
          },
          {
            heading: '孕期：建档时提出中文版手册希望',
            paragraphs: [
              '产院确认胎心后，怀孕6～10周左右向住所地市区町村提交妊娠届出，带妊娠届出书（如本地要求）、身份证件与个人编号材料。部分自治体备有母子健康手册中文版，先确认本地有没有，再向窗口提出希望；已领普通版的，有些自治体可追加交付，记录写哪本向产院与自治体双确认，就诊两本都带。',
              '产检受诊票另外交付，约14次，超出补助部分自付，补助额因自治体而异。能否代办、预约与面谈也因自治体而异，出发前确认。',
            ],
            bullets: [
              '建档：确认胎心后6～10周左右，市区町村办理',
              '中文版手册：先确认本地是否备有，再提出希望',
              '受诊票约14次，超出补助自付',
            ],
          },
          {
            heading: '孕妇支援补助5万加5万：第二次预产期前8周起',
            paragraphs: [
              '孕妇支援补助（妊婦支援給付金）第一次5万日元在建档时申请认定，期限为胎心确认日起2年内；第二次按胎儿数每人5万日元，预产期前8周起可届出胎儿数，期限为预产期前8周之日（提前分娩等情形起算不同，向自治体确认）起2年内，单胎合计10万日元。向住民票所在市区町村申请，建档面谈时常会一并说明。',
              '出産育児一時金（分娩育儿一次性补助）原则50万日元是另一笔；若计划回国生娃且分娩时有日本医保资格（含被扶养者；退职后6个月内分娩另有资格丧失后给付），海外分娩为48.8万日元、先全额支付后申请、期限分娩次日起2年内且材料需日文翻译，出发前向保险者确认。',
            ],
          },
          {
            heading: '产后14天与15天：出生申报与儿童津贴',
            paragraphs: [
              '出生申报含出生日在内14天内办理：父母一方为日本籍时可交本籍地、申报人所在地或出生地的市区町村，父母均为外国籍时交住所地或出生地的市区町村。带医院的出生证明书与母子健康手册，名字读音一并申报，迟交可能被处以过料。',
              '儿童津贴在出生次日起15天内申请最稳妥，尤其是月末出生时超过15天可能少领一个月且原则上不补发；金额为第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。公务员向单位、其他人向住民票所在市区町村申请。宝宝健康保险也别漏：社会保险被扶养者申报出生后5天内为原则，国民健康保险原则14天内申报。',
            ],
          },
          {
            heading: '产后30天：宝宝在留资格，别误读60天',
            paragraphs: [
              '外国籍宝宝在日本居住超过60天，须在出生日起30天内向住所地管辖的入管申请在留资格取得许可。「60天内无在留资格可停留」不等于60天内申请即可，申请期限是30天。顺序是先出生申报，再备材料去入管。',
              '父母一方为日本籍时，宝宝通常出生即取得日本国籍，无需在留申请；父母均为外国籍时，宝宝可取得的资格与材料因父母在留资格而异。孕期就向入管确认所需材料与窗口，出生后照着办即可。',
            ],
          },
          {
            heading: '国籍与护照、自治体差异：以官方最新说明为准',
            paragraphs: [
              '宝宝的国籍与护照办理，因父母国籍与出生地等组合而异。常见情形是：父母一方为日本籍时宝宝通常出生即取得日本国籍、无需在留申请；父母均为中国籍时宝宝通常为中国国籍，向使领馆办护照或旅行证（具体证件因父母在留状态而异）、不办在留资格。其余组合向大使馆、领事馆与自治体确认各自的申报与材料，不要套用其他家庭的经验。出生申报、在留申请与护照办理是三条不同的线，分别有各自的窗口与期限。',
              '最后提醒自治体差异：手册语言、补助额、窗口预约、材料要求都可能不同。本文为一般信息整理，金额、期限与材料以住所地自治体、入管、大使馆领事馆的最新说明为准。',
            ],
            bullets: [
              '国籍护照：向大使馆、领事馆与自治体分别确认',
              '三条线分开：出生申报、在留、护照',
              '自治体差异：语言、补助、预约、材料逐项确认',
            ],
          },
        ],
        sources: ['こども家庭庁', '法務省', '出入国在留管理庁', '厚生労働省'],
      },
      ja: {
        title: '在日外国人・国際カップルの妊娠・出産手続き：妊娠届出から在留資格まで',
        description:
          '妊娠届出と外国語版母子健康手帳、妊婦支援給付金、出生届14日以内、子の在留資格30日以内、国籍・パスポートの確認までを時系列でまとめました。',
        keywords: ['外国人 出産 手続き 日本', '赤ちゃん 在留資格 30日', '外国語版 母子健康手帳', '国際結婚 出生届'],
        sections: [
          {
            heading: '全体像：妊娠中は届出、出産後は期限順',
            paragraphs: [
              '在日外国人・国際カップルの手続きは、妊娠中と出産後に分かれます。妊娠中は住所地の市区町村へ妊娠届出をして母子健康手帳と受診票を受け取り、妊婦支援給付金を確認します。出産後は出生届14日以内、児童手当15日以内、外国籍の子の在留資格30日以内の順に進めます。',
              '追加で確認が必要なのは、外国語版手帳、子の在留資格、子の国籍とパスポートの3点です。金額・期限・必要書類は自治体、入管、大使館・領事館により異なるため、妊娠中に確認を済ませておきましょう。',
            ],
          },
          {
            heading: '妊娠中：妊娠届出のときに外国語版手帳を希望する',
            paragraphs: [
              '産院で心拍を確認したら、妊娠6〜10週頃に住所地の市区町村へ妊娠届出をします。妊娠届出書（自治体が求める場合）、本人確認書類、マイナンバーの分かるものを持参してください。外国語版母子健康手帳は備えている自治体と言語が限られるため、まず窓口で希望する言語版があるか確認し、あれば希望を伝えます。すでに通常版がある場合も、自治体によっては追加交付できるため相談してください。記録をどちらの手帳に書くかは産院と自治体の両方で確認し、受診時は両方を持参すると確実です。',
              '受診票は別に交付され、約14回分です。補助を超えた分は自己負担で、補助額は自治体により異なります。代理申請、予約、面談の扱いも自治体次第です。',
            ],
          },
          {
            heading: '妊婦支援給付金と出産育児一時金は別の給付',
            paragraphs: [
              '妊婦支援給付金は1回目が妊娠届出時の認定で5万円（期限は心拍確認日から2年以内）、2回目が胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎では合計10万円で、住民票のある市区町村へ申請します。',
              '出産育児一時金は原則50万円で、別の給付です。海外出産でも、出産時点で日本の公的医療保険の資格があれば（被扶養者も含みます。退職後6か月以内の出産には資格喪失後の給付もあります）申請でき、金額は48.8万円、直接支払は使えず支払い後の申請、期限は出産日の翌日から2年以内で、外国語書類の日本語訳などが必要です。出発前に保険者へ確認してください。',
            ],
          },
          {
            heading: '出産後14日と15日：出生届と児童手当',
            paragraphs: [
              '出生届は出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。出生証明書と母子健康手帳を持参し、名前のフリガナも届け出ます。遅れると過料の対象になる場合があります。',
              '児童手当は出生翌日から15日以内に申請するのが安心です。特に月末の出生では、15日を過ぎると1か月分少なくなり原則として後から請求できません。金額は第1子・第2子が3歳未満で月15,000円、3歳から高校生年代で月10,000円、第3子以降は月30,000円です。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。赤ちゃんの健康保険も忘れずに、社会保険の扶養届は出生から5日以内が原則、国民健康保険は原則14日以内の届出です。',
            ],
          },
          {
            heading: '出産後30日：子の在留資格と「60日」の誤解',
            paragraphs: [
              '外国籍の子が日本に60日を超えて滞在する場合は、出生日から30日以内に住所地を管轄する入管へ在留資格取得許可を申請します。60日間滞在できることと申請期限は別で、申請は30日以内です。出生届を先に済ませてから入管の書類をそろえてください。',
              '両親の在留資格の組み合わせによって、子の資格や必要書類が変わる場合があります。妊娠中に入管へ確認しておくと、出産後はリストどおりに進められます。',
            ],
          },
          {
            heading: '国籍・パスポートと自治体差は公式案内で確認',
            paragraphs: [
              '子の国籍とパスポートの手続きは、両親の国籍や出生地などの組み合わせにより異なります。よくあるケースとして、両親のいずれかが日本国籍の場合は子は通常出生により日本国籍を取得し、在留資格の申請は不要です。両親とも外国籍の場合は通常両親の国籍となり、大使館・領事館でパスポート等を申請します。その他の組み合わせは大使館・領事館と自治体へそれぞれ確認し、他の家庭の事例をそのまま当てはめないでください。出生届、在留資格、パスポートは窓口も期限も別の手続きです。',
              '手帳の対応言語、補助額、予約、必要書類は自治体により異なります。本記事は一般的な情報であり、金額・期限・書類はお住まいの自治体、入管、大使館・領事館の最新案内で確認してください。',
            ],
            bullets: ['国籍・パスポートは大使館・領事館と自治体へ確認', '出生届・在留資格・パスポートは別の手続き', '自治体差は言語・補助・予約・書類ごとに確認'],
          },
        ],
        sources: ['こども家庭庁', '法務省', '出入国在留管理庁', '厚生労働省'],
      },
      en: {
        title: 'Pregnancy and Birth Procedures in Japan for Foreign Residents and International Couples',
        description:
          'Pregnancy registration, support grants, 14-day birth registration, and 30-day baby residence status in Japan.',
        keywords: ['foreign residents pregnancy Japan procedures', 'baby residence status Japan 30 days', 'foreign language handbook Japan', 'international couple birth Japan'],
        sections: [
          {
            heading: 'The whole path: registration during pregnancy, deadlines after birth',
            paragraphs: [
              'Procedures split into two phases. During pregnancy, register with your municipality, receive the health handbook and checkup vouchers, and confirm the pregnancy support grants. After birth, work through birth registration within 14 days, child allowance within 15 days, and, for a foreign-national baby, status of residence within 30 days.',
              'Three items need extra confirmation compared with Japanese-national families: the foreign-language handbook, the baby’s residence status, and the baby’s nationality and passport. Amounts, deadlines, and documents vary by municipality, immigration, and embassy or consulate, so confirm each item during pregnancy and the postpartum steps will already be decided.',
            ],
          },
          {
            heading: 'During pregnancy: ask for a foreign-language handbook at registration',
            paragraphs: [
              'After a heartbeat is confirmed, register around weeks 6–10 with the notification form if your municipality requires one, ID, and a My Number document. Only some municipalities stock foreign-language handbook editions, so first ask whether your language edition is available, then state your wish at registration. If you already hold the standard edition, some municipalities can issue one additionally. Confirm with both clinic and municipality which handbook records go in, and bring both to visits.',
              'Vouchers are issued separately for about 14 checkups; amounts above the subsidy are self-paid and subsidy levels vary by municipality, as do proxy applications, appointments, and interviews.',
            ],
          },
          {
            heading: 'Support grants and the childbirth lump sum are separate money',
            paragraphs: [
              'The pregnancy support grant pays ¥50,000 first, certified at pregnancy registration with a deadline of two years from the day the heartbeat was confirmed, and then ¥50,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality), ¥100,000 total for a single baby, applied for at your registered-address municipality.',
              'The childbirth lump sum of ¥500,000 in principle is separate. Even for an overseas birth, you can claim if you hold Japanese public health insurance eligibility at birth (including as a dependent; a post-eligibility benefit can also apply within six months of leaving a job): the amount is ¥488,000, direct payment is unavailable, the deadline is two years from the day after birth, and Japanese translations of foreign-language documents are required. Confirm with your insurer before departure.',
            ],
          },
          {
            heading: 'After birth, 14 and 15 days: registration and child allowance',
            paragraphs: [
              'File birth registration within 14 days including the birth day: at the municipality of domicile, filer’s location, or birthplace if one parent is a Japanese national, or at the municipality of your address or of the birthplace if both parents are foreign nationals. Bring the hospital birth certificate and handbook, registering the name reading as well. Late filing can lead to a monetary penalty.',
              'Applying for child allowance within 15 days from the day after birth is the safe course; for a birth near month-end, filing later can mean one month less with no back-payment in principle. Amounts are ¥15,000 monthly for the first and second child under 3, ¥10,000 from age 3 through high-school age, and ¥30,000 for the third child onward. Public servants apply through their employer; others apply to the municipality of their registered address. Do not miss baby health insurance either: dependent filing within 5 days in principle for employee insurance, enrollment within 14 days in principle for National Health Insurance.',
            ],
          },
          {
            heading: 'After birth, 30 days: residence status and the 60-day misunderstanding',
            paragraphs: [
              'A foreign-national baby staying in Japan more than 60 days needs an application for permission to acquire status of residence within 30 days of birth at the immigration office for your address. Permission to stay 60 days without a status is not a 60-day application window. File birth registration first, then prepare immigration documents.',
              'Depending on the parents’ status combination, the baby’s status and required documents can differ. Checking with immigration during pregnancy turns the postpartum step into following a list.',
            ],
          },
          {
            heading: 'Nationality, passport, and municipal differences: check official guidance',
            paragraphs: [
              'The baby’s nationality and passport procedures depend on the parents’ nationalities, place of birth, and similar factors. In the common cases: if one parent is a Japanese national, the baby usually acquires Japanese nationality at birth and needs no residence-status application; if both parents are foreign nationals, the baby usually takes the parents’ nationality and you apply for a passport or travel document at your embassy or consulate. For other combinations, confirm with your embassy or consulate and municipality separately rather than copying another family’s case. Birth registration, residence status, and passport are three separate tracks with different offices and deadlines.',
              'Handbook languages, subsidy amounts, appointments, and document requirements vary by municipality. This article is general information; confirm amounts, deadlines, and documents against the latest guidance from your municipality, immigration, and embassy or consulate.',
            ],
            bullets: ['Confirm nationality and passport with embassy/consulate and municipality', 'Registration, residence status, and passport are separate tracks', 'Check municipal differences item by item'],
          },
        ],
        sources: ['Children and Families Agency', 'Ministry of Justice', 'Immigration Services Agency', 'Ministry of Health, Labour and Welfare'],
      },
    },
  },
  {
    slug: 'weaning-when-to-start',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
    relatedTopics: ['weaning-food', 'vaccination-schedule'],
    locales: {
      ja: {
        title: '離乳食はいつから？開始サインと月齢別の進め方',
        description:
          '離乳食は生後5〜6か月頃の開始サインを見て始めます。固さと回数、避ける食材、食べないときの見直し方をまとめました。',
        keywords: ['離乳食 いつから', '離乳食 開始 サイン', '離乳食 月齢別'],
        sections: [
          {
            heading: '開始の目安は月齢だけでなく、食べる準備',
            paragraphs: [
              '離乳食は生後5〜6か月頃、首がすわり支えると座れる、食べ物に興味を示す、スプーンを押し出さない頃が開始の目安です。最初はなめらかな10倍がゆを小さじ1から始めます。',
              '食物アレルギーを心配して開始を遅らせても、予防効果の科学的根拠はありません。湿疹がある場合は始める前に小児科へ相談します。',
            ],
            bullets: ['5〜6か月頃の開始サインを確認する', '最初はなめらかなペーストを少量から', '湿疹がある子は開始前に相談する'],
          },
          {
            heading: '月齢別の固さと、避ける食材',
            paragraphs: [
              '5〜6か月はなめらかなペースト状を1日1回、7〜8か月は舌でつぶせる固さを1日2回が目安です。9〜11か月は歯ぐきでつぶせる固さを1日3回、12〜18か月は歯ぐきでかめる固さへ進めます。月齢は目安で、進み方は個人差があります。',
              'はちみつは1歳未満に与えません。丸い食材は切って、のどに詰まらせない形にします。食べない時期は固さ・量・環境を一つずつ見直します。',
            ],
          },
        ],
        sources: ['こども家庭庁', '厚生労働省'],
      },
      zh: {
        title: '日本辅食什么时候开始：5–6个月的信号与按月龄推进',
        description:
          '辅食从出生后5～6个月左右的开始信号看起。软硬度与次数、要避开的食材，以及不愿进食时的调整。',
        keywords: ['辅食什么时候开始', '辅食开始信号', '辅食按月龄'],
        sections: [
          {
            heading: '开始参考不只看月龄，也看进食准备',
            paragraphs: [
              '辅食从出生后5～6个月左右开始：脖子稳、扶着能坐、对食物感兴趣、勺子放进嘴里不往外推，是开始的信号。最初从十倍粥（米与水约1∶10）茶匙1勺（约5ml）开始。',
              '因担心食物过敏而推迟开始，并没有预防效果的科学依据。有湿疹时，开始前先咨询儿科。',
            ],
            bullets: ['确认5～6个月左右的开始信号', '最初从顺滑糊状少量开始', '有湿疹的孩子开始前先咨询'],
          },
          {
            heading: '按月龄的硬度，以及要避开的食材',
            paragraphs: [
              '5～6个月为顺滑糊状、每天1次；7～8个月为舌头能压碎的硬度、每天2次为参考。9～11个月为牙龈能压碎的硬度、每天3次；12～18个月向可用牙龈咀嚼的软硬度推进。月龄只是参考，进度有个体差异。',
              '1岁前不要给蜂蜜。圆形食材要切开，避免噎住。不愿进食的阶段，逐个调整硬度、量与环境。',
            ],
          },
        ],
        sources: ['儿童家庭厅', '厚生劳动省'],
      },
      en: {
        title: 'When to start complementary foods in Japan: signs at 5-6 months and texture by age',
        description:
          'Start complementary foods around 5–6 months when readiness signs appear: texture by age, foods to avoid, and what to do during refusal phases.',
        keywords: ['weaning food Japan', 'when to start weaning', 'baby food texture by month'],
        sections: [
          {
            heading: 'Readiness signs matter as much as age',
            paragraphs: [
              'Complementary foods (solids) start around 5-6 months: head steady, sits with support, shows interest in food, and does not push the spoon out. Start with a teaspoon of rice porridge made with about ten parts water to one part rice.',
              'Delaying complementary foods to prevent food allergy is not supported by evidence. If the baby has eczema, consult a pediatrician before starting.',
            ],
            bullets: ['Check readiness signs around 5-6 months', 'Start with a small amount of smooth puree', 'Consult first if the baby has eczema'],
          },
          {
            heading: 'Texture by month, and foods to avoid',
            paragraphs: [
              'At 5-6 months, smooth puree once a day as a guide; at 7–8 months, a texture soft enough to mash with the tongue, twice a day. At 9–11 months, a texture soft enough to mash with the gums, three times a day; at 12–18 months, toward a texture soft enough to chew with the gums. Age is a guide and pace varies.',
              'No honey under 12 months. Cut round foods to prevent choking. During refusal phases, change texture, amount, or setting one at a time.',
            ],
          },
        ],
        sources: ['Children and Families Agency', 'Ministry of Health, Labour and Welfare'],
      },
    },
  },
  {
    slug: 'vaccines-from-two-months',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
    relatedTopics: ['vaccination-schedule', 'danger-signs'],
    locales: {
      ja: {
        title: '予防接種は生後2か月から：期限のあるワクチンと遅れたとき',
        description:
          '定期接種は生後2か月から始まります。ロタウイルス初回の期限、副反応の受診目安、遅れた場合の再開方法をまとめました。',
        keywords: ['予防接種 スケジュール', 'ロタウイルス 期限', '予防接種 遅れた'],
        sections: [
          {
            heading: '期限のある接種から予約する',
            paragraphs: [
              '生後2か月から五種混合、肺炎球菌、B型肝炎、ロタウイルスなどの定期接種が始まります。ロタウイルスワクチンの初回は生後14週6日までで、過ぎると接種できません。期限のあるものから優先して予約します。',
              '接種券、予診票、母子健康手帳を持参します。費用と予約方法は自治体と医療機関で確認します。',
            ],
            bullets: ['生後2か月から定期接種が始まる', 'ロタウイルス初回は生後14週6日まで', '接種券・予診票・母子手帳を持参する'],
          },
          {
            heading: '副反応と、遅れたときの扱い',
            paragraphs: [
              '接種部位の赤み・腫れや発熱は副反応として起こり得ます。ぐったりする、けいれん、発熱が続く場合は受診します。生後3か月未満で38℃以上の発熱は、接種後でも速やかに相談・受診します。',
              '接種が遅れても、すでに受けた分は有効で続きから再開できます。最初からやり直しにはなりません。接種券をなくしたら、交付した自治体へ再交付を相談します。',
            ],
          },
        ],
        sources: ['厚生労働省', '日本小児科学会'],
      },
      zh: {
        title: '日本疫苗从出生后2个月开始：有期限的接种与延误后怎么办',
        description:
          '定期接种从出生后2个月开始。轮状病毒首剂期限、不良反应就医判断，以及延误后如何续种。',
        keywords: ['日本疫苗时间表', '轮状病毒期限', '疫苗延误'],
        sections: [
          {
            heading: '先预约有期限的接种',
            paragraphs: [
              '出生后2个月起开始五联、肺炎球菌、乙肝、轮状病毒等定期接种。轮状病毒疫苗首剂须不晚于出生后14周6天（含当日）接种，过期无法补种，应最优先预约。',
              '携带接种券、预诊票（予診票）和母子健康手册。费用与预约方式请向自治体和医疗机构确认。',
            ],
            bullets: ['定期接种从出生后2个月开始', '轮状病毒首剂须不晚于出生后14周6天（含当日）', '携带接种券、预诊票（予診票）与母子健康手册'],
          },
          {
            heading: '不良反应，以及延误后的处理',
            paragraphs: [
              '接种部位发红、肿胀或发热可能作为不良反应出现。萎靡、抽搐、发热持续时应就诊。未满3个月发热达38℃以上时，即使在接种后也应迅速咨询或就诊。',
              '接种延误时，已经接种的剂次仍然有效，从后续继续即可，不必从头再来。接种券遗失时，向发放的自治体咨询补发。',
            ],
          },
        ],
        sources: ['厚生劳动省', '日本小儿科学会'],
      },
      en: {
        title: 'Vaccines in Japan from 2 months: deadline shots and what to do if delayed',
        description:
          'Routine shots start at 2 months: the first rotavirus deadline, side-effect care, and restarting after a delay.',
        keywords: ['Japan vaccine schedule', 'rotavirus deadline', 'missed vaccination Japan'],
        sections: [
          {
            heading: 'Book vaccines with deadlines first',
            paragraphs: [
              'Routine shots from 2 months include the five-in-one vaccine, pneumococcal vaccine, hepatitis B, and rotavirus. Have the first rotavirus dose given by 14 weeks 6 days; after that it cannot be given, so book it first.',
              'Bring municipal vouchers, the screening form, and the handbook. Check fees and booking with the municipality and clinic.',
            ],
            bullets: ['Routine shots start at 2 months', 'First rotavirus dose by 14 weeks 6 days', 'Bring vouchers, the screening form, and the handbook'],
          },
          {
            heading: 'Side effects, and what a delay means',
            paragraphs: [
              'Redness, swelling, and fever can occur after vaccination. Seek care for lethargy, convulsions, or persistent fever. A fever of 38°C or higher under 3 months needs prompt consultation even after vaccination.',
              'If delayed, doses already given remain valid and the series resumes from there. If vouchers are lost, ask the issuing municipality about reissue.',
            ],
          },
        ],
        sources: ['Ministry of Health, Labour and Welfare', 'Japan Pediatric Society'],
      },
    },
  },
];

export const ARTICLE_MAP: Record<string, Article> = Object.fromEntries(
  ARTICLES.map((article) => [article.slug, article]),
);

export function articlesForTopic(slug: TopicSlug): Article[] {
  return ARTICLES.filter((article) => article.relatedTopics.includes(slug));
}
