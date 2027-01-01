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
    updatedAt: '2026-12-26',
    relatedTopics: ['postpartum-deadlines', 'procedures-money', 'foreign-residents-japan'],
    locales: {
      zh: {
        title: '产后14/15/30天期限：出生申报、儿童津贴与宝宝在留资格｜丈夫负责的部分',
        description:
          '本文手续按丈夫管理期限、跑窗口的前提来写。产后手续有期限：出生申报含出生日14天内、儿童津贴从出生日第二天起15天内。外国籍宝宝出生后在日本停留超过60天时，要在出生日起30天内申请在留资格。另有健康保险5天和14天。按顺序写清去哪个柜台、带什么、交晚了会怎样。',
        keywords: ['日本产后手续', '出生申报14天', '儿童津贴15天', '宝宝在留30天', '児童手当'],
        sections: [
          {
            heading: '先说结论：不是满月再办，而是按期限短的顺序办',
            paragraphs: [
              '在日本生完宝宝，产后手续有三个常被并称为「14 / 15 / 30」的期限：出生申报（含出生日一共14天内）、儿童津贴（児童手当，从出生日第二天起15天内申请最稳妥）。外国籍宝宝出生后在日本停留超过60天时，要在出生日起30天内申请在留资格。再加上宝宝健康保险的申报，出院前就该把「谁去哪个柜台、带什么」定好，别等身体恢复了再慢慢办。',
              '三个期限算法不一样，这是最容易算错的地方：14天含出生日当天，15天从出生第二天算，30天从出生那天算。把三个截止日分别写进日历，并把柜台休息日和补材料的时间也算进去，比只记一个「一个月内」稳妥得多。金额和材料各市/区、保险不一样，以柜台的最新说明为准。',
            ],
          },
          {
            heading: '14天内：出生申报（出生届）',
            paragraphs: [
              '出生申报要在含出生日一共14天内办：父母一方是日本籍时，交到本籍地、申报人住的地方、出生地这三处里任意一处的市/区役所柜台；父母都是外国籍时，交住所地或出生地的市/区役所。申报时带上医院填好的出生证明书和母子健康手册；宝宝名字的读音（フリガナ）也要一起报，提前把汉字和读音定下来，能少跑一趟。',
              '没有正当理由而交晚了，可能会被处以5万日元以下的过料（非刑事处罚）。逾期后申报仍会被受理，所以不要拖到最后一天。外国籍家庭同样要办出生申报，之后向入管申请宝宝在留资格也要先有它，先办完这一步再准备入管材料。',
            ],
            bullets: [
              '期限：含出生日一共14天内',
              '去哪办：一方日本籍可交本籍地、申报人住的地方或出生地；均为外国籍交住所地或出生地',
              '带什么：出生证明书（医院填的）、母子健康手册',
              '一起报：名字读音（フリガナ）',
            ],
          },
          {
            heading: '15天内申请最稳妥：儿童津贴（児童手当），晚交的月份不补发',
            paragraphs: [
              '儿童津贴要在出生第二天起15天内申请最稳妥，尤其是月末出生、申请滑到次月时，15天内申请才能从申请月起支给；超过15天可能少领一个月，晚交的月份一般不补发——三个期限里，只有这一项拖了就直接少拿钱。金额为：第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。2024年10月起不再看收入，第几个孩子都算；第几个孩子，按有监护和负担生活费关系、到满22岁那个年度末为止的孩子数来算。公务员向工作单位申请，其他人向住民票所在的市/区役所申请。',
              '回父母家分娩（里帰り出産）也要在住民票所在地申请，出发前先确认能不能邮寄、让配偶代办或在线申请，别等回到住的地方再办，免得错过15天。去哪个柜台、要什么材料，各市/区不一样，怀孕时就可以先问清自己该走哪条申请渠道。',
            ],
          },
          {
            heading: '30天内：外国籍宝宝的在留资格，别把60天理解错',
            paragraphs: [
              '外国籍宝宝如果要在日本住超过60天，从出生那天起30天内，要向住址所在地管辖的地方出入国在留管理官署（入管）申请在留资格取得许可。最常见的误解是把「60天内无在留资格可停留」读成「60天内申请即可」——能待的宽限和申请期限是两回事，申请期限是30天。',
              '顺序是先办出生申报，再备齐材料去入管。父母一方是日本籍时，宝宝一般出生就取得日本国籍，不用申请在留；未婚的日本籍父亲若未在出生前认领，并不自动取得，向市/区役所确认。父母都是外国籍时，宝宝能拿到的资格和要交的材料看父母的在留资格，怀孕时就向入管问清，比生完再一项项核对从容。',
            ],
          },
          {
            heading: '别漏：宝宝健康保险的5天和14天',
            paragraphs: [
              '健康保险分两条线：协会健保的被扶养者届原则上出生后5天内，经公司提交。健康保险组合的期限、交到哪里、附什么材料，问工作单位。国民健康保险这边，一般14天内向市/区役所申报。父母保险不一样时，先定宝宝跟哪一边，再按那一边的期限走。',
              '满月检查本身多为自费或市/区公费，不会因为证件没到就变成先全额自付、之后再报销；但如果检查时同时有保险诊疗（如开药），而个人编号保险证或资格确认书还没到，可能要先全额垫付，事后凭新证件退款。把保险申报和出生申报排在同一周办完，出院后的第一次满月检查就不会被证件卡住。',
            ],
            bullets: [
              '协会健保：被扶养者届一般出生后5天内，经公司提交。健康保险组合的期限问工作单位',
              '国民健康保险：一般14天内向市/区役所申报',
              '保险诊疗时没有个人编号保险证或资格确认书：可能先全额垫付',
            ],
          },
          {
            heading: '期限最后一天赶上役所休息怎么办',
            paragraphs: [
              '出生申报有一条明确规则：第14天赶上周六日、节假日或年末年始闭厅，期限顺延到下一个开厅日（依据行政机构休息日相关法律等施行后的户籍事务处理）。举个年末的例子：2026年12月16–22日出生，第14天落在12月29日–1月4日；如果住的市/区12月29日–1月3日闭厅，期限统一到1月4日（周一）。多数市区町村年末闭厅是12月29日–1月3日，年内最后开厅多为12月28日（周一），但各市/区规定不一样，以官网说明为准。',
              '夜间和休息日窗口只是先收下材料：很多市/区夜间或休息日能交出生申报，但不当场审查，下一个开厅日审查无误后才按提交日受理；母子健康手册的届出済証明（申报完成证明）和儿童津贴当场办不了，要开厅日再跑一趟。',
              '儿童津贴的15天不要卡最后一天：第15天赶上闭厅时是否顺延，条文上不明确，不能指望顺延。第15天落在闭厅期的，赶在闭厅前最后一个开厅日办，或年始第一个开厅日，并提前确认住的市/区能不能邮寄或网上申请。例子：2026年12月14–19日出生，第15天落在12月29日–1月3日，年内能办就12月28日办；12月20日出生，第15天是1月4日。',
              '在留资格30天、健康保险5天和14天，期限最后一天赶上闭厅时怎么算，没有统一规定。提前向入管、公司或市/区役所确认，别等最后一天。',
            ],
            bullets: [
              '出生申报第14天闭厅：顺延到下一个开厅日',
              '夜间/休息日窗口：只收材料，证明和儿童津贴开厅日再办',
              '儿童津贴15天：顺延不明确，提前办并确认邮寄/网上申请',
              '在留30天、医保5/14天：提前向入管/公司/市/区确认',
            ],
          },
          {
            heading: '出院前自查：谁去办、去哪个柜台、带什么，一次定好',
            paragraphs: [
              '产后第一周又累又缺觉，不适合临时查制度。最好怀孕时或住院时就分好工：谁去市/区役所办出生申报和儿童津贴、谁向公司交扶养申报、谁去入管（外国籍宝宝），材料装成一袋，三个截止日写进两个人的日历。',
              '各市/区的柜台、预约和材料要求不一样，本文只是一般信息；出发前以你住的市/区、你加入的保险和入管的最新说明为准。',
            ],
            bullets: [
              '三个截止日分别算好，写进日历',
              '出生证明书、母子健康手册等材料装一袋',
              '回老家也要在住民票所在地申请儿童津贴',
              '外国籍宝宝：先办出生申报，再在30天内去入管',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '不要让产后的妻子算期限、跑窗口，丈夫负责下面4件事。',
            ],
            bullets: [
              '把含出生日14天内出生申报、出生次日起15天内儿童津贴、外国籍宝宝出生日起30天内在留资格申请记进日历',
              '出生证明书和母子健康手册装成一袋，丈夫去市/区窗口',
              '健康保险被扶养者届（被用者保险原则出生后5天内）提交给单位',
              '期限最后一天赶上闭厅时，提前向窗口确认并提前办完',
            ],
          },
        ],
        sources: ['法務省', 'こども家庭庁', '出入国在留管理庁', '協会けんぽ', '法務省戸籍事務取扱い'],
      },
      ja: {
        title: '産後の14日・15日・30日：出生届・児童手当・在留資格の期限まとめ｜夫がやること',
        description:
          'この記事の手続きは、夫が期限を管理して窓口へ行く前提で書いています。出産後の手続きは、出生届が出生日を含めて14日以内、児童手当が出生日の翌日から15日以内です。外国籍の子が出生後60日を超えて日本にいる場合は、出生日から30日以内に在留資格を申請します。健康保険の5日・14日とあわせ、窓口と持ち物を順にまとめました。',
        keywords: ['産後 手続き 期限', '出生届 14日以内', '児童手当 15日以内', '赤ちゃん 在留資格 30日', '健康保険 扶養届 5日'],
        sections: [
          {
            heading: '結論：1か月後ではなく、期限の短い順に進める',
            paragraphs: [
              '出産後の手続きには「14日・15日・30日」という3つの期限があります。出生届は出生日を含めて14日以内、児童手当は出生日の翌日から15日以内に申請します。外国籍の子が出生後60日を超えて日本にいる場合は、出生日から30日以内に在留資格を申請します。赤ちゃんの健康保険の届出も加わるため、退院前に「誰が・どの窓口へ・何を持って」行くかを決めておくのが安全です。',
              '起算日がそれぞれ違う点に注意してください。14日は出生日を含み、15日は出生翌日から、30日は出生日から数えます。締切日を別々にカレンダーへ入れておくと、数え間違いを防げます。金額や必要書類は自治体・加入保険により異なります。',
            ],
          },
          {
            heading: '14日以内：出生届',
            paragraphs: [
              '出生届は、出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。病院が記入した出生証明書と母子健康手帳を持参し、名前のフリガナもあわせて届け出ます。',
              '正当な理由なく期限を過ぎると、5万円以下の過料の対象になる場合があります。期限後でも届出は受理されます。外国籍の家庭でも出生届は必要で、在留資格の申請の前提にもなるため、まずこの手続きを済ませましょう。',
            ],
            bullets: ['期限：出生日を含めて14日以内', '窓口：一方日本国籍は本籍地も可、両親とも外国籍は住所地・出生地', '持ち物：出生証明書、母子健康手帳'],
          },
          {
            heading: '15日以内：児童手当',
            paragraphs: [
              '児童手当は出生翌日から15日以内に申請します。特に月末の出生で申請が翌月になる場合、15日以内に申請すれば申請月分から支給されますが、過ぎると1か月分少なくなり、原則として後から請求できません。金額は第1子・第2子が3歳未満で月15,000円、3歳から高校生年代で月10,000円、第3子以降は月30,000円です。2024年10月から所得制限はなく、何人目の子でも対象です。何人目かは、監護相当・生計費の負担関係がある22歳年度末までの子の数で数えます。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。',
              '里帰り出産の場合も、申請先は住民票のある市区町村です。戻ってから申請すると15日を過ぎてしまうことがあるため、里帰り先からでも手続きできるよう事前に確認しておきましょう。',
            ],
          },
          {
            heading: '30日以内：外国籍の子の在留資格と「60日」の誤解',
            paragraphs: [
              '外国籍の子が日本に60日を超えて滞在する場合は、出生日から30日以内に、住居地を管轄する地方出入国在留管理官署へ在留資格取得許可を申請します。「60日間は在留資格なしで滞在できる」ことと申請期限は別で、申請は30日以内です。',
              '順番は出生届を先に済ませ、それから入管の書類をそろえます。両親の在留資格によって子の資格や必要書類が変わる場合があるため、妊娠中に入管へ確認しておくと安心です。',
            ],
          },
          {
            heading: '忘れやすい健康保険：被用者保険5日・国民健康保険14日',
            paragraphs: [
              '協会けんぽの被扶養者届は出生から5日以内が原則で、勤務先経由で提出します。健康保険組合の期限、提出先、添付書類は勤務先に確認してください。国民健康保険では原則14日以内に市区町村へ届け出ます。両親の保険が異なる場合は、子がどちらの保険に入るかを先に決め、その期限に合わせてください。',
              '1か月健診自体は自己負担または自治体の公費負担が中心で、資格確認書類がないために全額自己負担後に払い戻し、という扱いにはなりません。ただし健診とあわせて保険診療（処方など）を受ける場合、資格確認ができるものが手元にないといったん全額自己負担し、後日新しい資格確認書類で払い戻しを受けることがあります。出生届と同じ週に保険の届出まで済ませておくと、退院後の受診で資格確認がしやすくなります。',
            ],
            bullets: ['協会けんぽ：被扶養者届は出生から5日以内が原則。健康保険組合は勤務先に確認', '国民健康保険：原則14日以内に市区町村へ', '保険診療で資格確認ができない場合は全額自己負担になる場合あり'],
          },
          {
            heading: '期限の最終日が役所の休みなら',
            paragraphs: [
              '出生届には明確なルールがあります。14日目が土日・祝日・年末年始の閉庁日に当たる場合、期限は翌開庁日まで延びます（行政機関の休日に関する法律等の施行に伴う戸籍事務の取扱い）。年末の例では、2026年12月16日〜22日生まれは14日目が12月29日〜1月4日に当たり、お住まいの市区町村が12月29日〜1月3日閉庁なら期限は1月4日（月）です。多くの市区町村は12月29日〜1月3日が閉庁で、年内最終開庁日は12月28日（月）のことが多いですが、条例により異なるため公式案内で確認してください。',
              '夜間・休日受付は預かりのみです。夜間や休日に出生届を受け付ける市区町村でも、その場では審査せず、翌開庁日に審査して問題がなければ提出日で受理されます。母子健康手帳の届出済証明や児童手当はその場では手続きできず、開庁日に改めて行く必要があります。',
              '児童手当の15日目は待たないでください。15日目が閉庁日の場合に期限が延びるかどうかは条文上明確でないため、延びる前提で待つのは危険です。15日目が閉庁期間に当たる場合は、閉庁前の最終開庁日か年始最初の開庁日に申請し、郵送やマイナポータルでの電子申請ができるか事前に確認してください。例えば2026年12月14日〜19日生まれは15日目が12月29日〜1月3日に当たるため、年内に済ませるなら12月28日です。12月20日生まれの15日目は1月4日です。',
              '在留資格の30日、健康保険の5日・14日については、最終日が閉庁期間に当たる場合の扱いに、全国で同じ決まりを確認できていません。期限が近づく前に、入管・勤務先・市区町村へ確認してください。',
            ],
            bullets: [
              '出生届14日目が閉庁日：翌開庁日まで延長',
              '夜間・休日受付：預かりのみ、証明と児童手当は開庁日に',
              '児童手当15日：延長の可否が不明確、早めに申請し郵送・電子申請を確認',
              '在留30日・健康保険5日/14日：入管・勤務先・市区町村へ事前確認',
            ],
          },
          {
            heading: '退院前の確認リスト',
            paragraphs: [
              '産後1週間は体力的にも余裕がありません。妊娠中か入院中に、市区町村・勤務先・入管の担当を分担し、書類をひとまとめにして、3つの締切日を双方のカレンダーへ入れておきましょう。',
              '窓口や予約、必要書類は自治体により異なります。お住まいの自治体、加入保険、入管の最新案内で確認してください。',
            ],
            bullets: ['締切日を別々に計算してカレンダーへ', '出生証明書と母子健康手帳をひとまとめに', '里帰りでも児童手当は住民地で申請', '外国籍の子は出生届のあと30日以内に入管へ'],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '産後の妻に期限の計算と窓口回りをさせないため、夫が次の4つを担当します。',
            ],
            bullets: [
              '出生日を含め14日以内の出生届、出生翌日から15日以内の児童手当、外国籍の子は出生日から30日以内の在留資格申請をカレンダーに入れる',
              '出生証明書と母子健康手帳をひとまとめにして、夫が市区町村の窓口へ行く',
              '健康保険の被扶養者届（被用者保険は出生から5日以内が原則）を勤務先へ提出する',
              '期限の最終日が閉庁日に当たる場合は、早めに窓口へ確認して前倒しで済ませる',
            ],
          },
        ],
        sources: ['法務省', 'こども家庭庁', '出入国在留管理庁', '協会けんぽ', '法務省戸籍事務取扱い'],
      },
      en: {
        title: 'After birth in Japan: the 14-, 15-, and 30-day deadlines, in order — what the husband handles',
        description:
          'This guide assumes the husband manages the deadlines and goes to the offices. Birth registration within 14 days including the birth day, child allowance within 15 days from the day after birth. If a foreign-national baby will stay more than 60 days, apply for status of residence within 30 days of birth. Health insurance deadlines are included.',
        keywords: ['birth registration Japan 14 days', 'child allowance Japan 15 days', 'baby status of residence 30 days', 'postpartum procedures Japan'],
        sections: [
          {
            heading: 'The short version: work in deadline order, not after one month',
            paragraphs: [
              'Postpartum paperwork in Japan runs on three deadlines often grouped as 14, 15, and 30: birth registration within 14 days including the birth day, and child allowance within 15 days from the day after birth. If a foreign-national baby will stay in Japan more than 60 days, apply for status of residence within 30 days of birth. Health-insurance enrollment for the baby comes on top of these, so decide who goes to which office with what before discharge.',
              'Each deadline counts from a different starting point, which is where mistakes happen: the 14 days include the birth day, the 15 days start the day after, and the 30 days run from the birth day. Put each cutoff in your calendar separately rather than remembering a single one-month window. Amounts and documents vary by municipality and insurer.',
            ],
          },
          {
            heading: 'Within 14 days: birth registration (shussei todoke)',
            paragraphs: [
              'File the birth registration within 14 days including the birth day. If one parent is a Japanese national, the municipal office of the registered domicile, the filer’s location, or the place of birth can be used; if both parents are foreign nationals, use the municipality of your address or of the place of birth. Bring the birth certificate completed by the hospital and the Maternal and Child Health Handbook, and register the reading (furigana) of the baby’s name at the same time.',
              'Filing late without a valid reason can lead to a non-criminal penalty of up to ¥50,000. A late filing is still accepted. Foreign-national families file this too, and it is the prerequisite for the baby’s status-of-residence application, so complete it first.',
            ],
            bullets: ['Deadline: 14 days including the birth day', 'Office: domicile, filer’s address, or place of birth if a parent is Japanese; otherwise address or birthplace municipality', 'Bring: hospital birth certificate, Maternal and Child Health Handbook'],
          },
          {
            heading: 'Apply within 15 days to be safe: child allowance',
            paragraphs: [
              'Apply for the child allowance within 15 days from the day after birth. In particular, for a birth near month-end where filing slips into the next month, filing within 15 days keeps payment starting from the filing month; filing later can mean one month less, with no retroactive payment in principle. Amounts are ¥15,000 per month for the first and second child under age 3, ¥10,000 from age 3 through high-school age, and ¥30,000 for the third child onward. Since October 2024 there is no income limit, for any child. The count includes children through the fiscal year they turn 22 whom you care for or support. Public servants apply through their employer; others apply to the municipality of their registered address.',
              'Even if you give birth near your parents (satogaeri shussan), the application goes to your registered-address municipality. Before you leave, confirm whether you can file by post, through your spouse, or online, so waiting until you return does not push you past the 15 days.',
            ],
          },
          {
            heading: 'Within 30 days: status of residence, and the 60-day misunderstanding',
            paragraphs: [
              'A foreign-national baby who will stay in Japan for more than 60 days needs an application for permission to acquire status of residence within 30 days of birth, filed with the immigration office for your address. Being allowed to stay without a status for 60 days is not the same as having 60 days to apply — the application deadline is 30 days.',
              'File the birth registration first, then prepare the immigration documents. Depending on the parents’ statuses, the baby’s status and required documents can differ, so checking with immigration during pregnancy is worthwhile.',
            ],
          },
          {
            heading: 'Do not miss health insurance: 5 days or 14 days',
            paragraphs: [
              'For Kyokai Kenpo, the dependent filing is in principle within 5 days of birth, submitted through the employer. Confirm a health-insurance society deadline, office, and attachments with the employer. With National Health Insurance, enrollment is in principle within 14 days at the municipality. If the parents are on different schemes, first decide which one the baby joins and follow that deadline.',
              'The one-month checkup itself is usually self-paid or covered by the municipality, so a missing card does not turn it into a pay-in-full-and-claim-later visit. But if insured treatment (such as a prescription) is provided at the same visit and no My Number insurance card or eligibility certificate is available yet, you may have to pay in full upfront and be refunded later with the new documents. Finishing insurance enrollment in the same week as birth registration keeps the first checkups simple.',
            ],
            bullets: ['Kyokai Kenpo: dependent filing within 5 days in principle. Confirm a health-insurance society deadline with the employer', 'National Health Insurance: within 14 days in principle', 'Insured treatment without a card can mean paying in full upfront'],
          },
          {
            heading: 'If a deadline falls on a day the office is closed',
            paragraphs: [
              'Birth registration has a clear rule: if day 14 falls on a weekend, a public holiday, or the year-end closure, the deadline moves to the next open day (under the family-register handling that follows the Act on Holidays of Administrative Organs and related rules). A year-end example: for a baby born on 16–22 December 2026, day 14 falls between 29 December and 4 January; if your municipality is closed from 29 December to 3 January, the deadline is 4 January (Monday) in each case. Most municipalities close from 29 December to 3 January, with the last open day of the year often 28 December (Monday), but this is set by local ordinance, so check your municipality’s official notice.',
              'Night and holiday desks only hold the form. Many municipalities accept the birth registration at night or on holidays, but they do not review it on the spot; it is reviewed on the next open day and, if in order, accepted as of the submission date. The registration stamp in the Maternal and Child Health Handbook and the child allowance cannot be done then — both need a trip on an open day.',
              'Do not wait until day 15 for the child allowance. Whether the deadline moves when day 15 falls during a closure is not clear in the rules, so do not count on an extension. If day 15 falls in the closure period, apply on the last open day before it or the first open day after, and check in advance whether your municipality accepts filing by post or online. For example, for a baby born on 14–19 December 2026, day 15 falls between 29 December and 3 January, so 28 December is the day to aim for within the year; for a baby born on 20 December, day 15 is 4 January.',
              'For the 30-day status-of-residence deadline and the 5- and 14-day health-insurance deadlines, we could not confirm a uniform rule for deadlines falling in a closure period. Ask immigration, your employer, or your municipality in advance rather than waiting until the last day.',
            ],
            bullets: [
              'Birth registration day 14 closed: moves to the next open day',
              'Night/holiday desk: holds the form only; stamp and allowance need an open day',
              'Child allowance day 15: extension unclear — apply early, check post/online filing',
              'Residence 30 days, insurance 5/14 days: confirm in advance',
            ],
          },
          {
            heading: 'Before discharge: assign people, offices, and documents',
            paragraphs: [
              'The first postpartum week is no time to research systems from scratch. During pregnancy or the hospital stay, split the tasks — municipality, employer, and immigration if applicable — bundle the documents, and put all three cutoffs in both parents’ calendars.',
              'Offices, appointments, and required documents vary by municipality. Confirm the latest guidance from your municipality, insurer, and immigration office before you go.',
            ],
            bullets: ['Calculate each cutoff separately', 'Keep the birth certificate and Maternal and Child Health Handbook together', 'Apply for child allowance at your registered address even during satogaeri', 'Foreign-national baby: birth registration first, immigration within 30 days'],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'So the mother does not calculate deadlines or run between offices after birth, the husband handles these four things.',
            ],
            bullets: [
              'Calendar birth registration within 14 days including the birth day, child allowance within 15 days from the day after birth, and status of residence within 30 days for foreign-national babies',
              'Bundle the birth certificate and Maternal and Child Health Handbook and go to the municipal office yourself',
              'File the health-insurance dependent form with the employer (within 5 days in principle for employee insurance)',
              'If a deadline falls on a closed day, confirm with the office early and finish ahead of time',
            ],
          },
        ],
        sources: ['Ministry of Justice', 'Children and Families Agency', 'Immigration Services Agency', 'Japan Health Insurance Association (Kyokai Kenpo)', 'Ministry of Justice family-register guidance'],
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
        title: '日本怀孕申报全流程：母子健康手册中文版怎么申请、带什么、几周去｜丈夫负责的部分',
        description:
          '怀孕申报的窗口预约和材料准备由丈夫负责。国内常说的建档，在日本是去市/区役所办怀孕申报（妊娠届出）：确认胎心后尽快去办，领母子健康手册和产检补助券（受診票）。法律上的期限是尽快，没有全国统一的周数。母子健康手册中文版不是每个市/区都备有，申报前先向柜台确认本地有没有。',
        keywords: ['日本建档', '母子健康手册中文版怎么申请', '妊娠届出', '日本产检补助券', '母子健康手册'],
        sections: [
          {
            heading: '先分清：日本的怀孕申报不在医院办，在市/区役所办',
            paragraphs: [
              '国内说的「建档」，在日本对应的是怀孕申报（妊娠届出）：不是在医院建一本档案，而是去住的地方的市/区役所申报怀孕，领母子健康手册（母子健康手帳）和产检补助券（受診票）。医院管确认怀孕和后面的产检，市/区役所管发手册、补助券和说明相关补助，两条线别混。',
              '有些市/区备有中文版等外语版母子健康手册，由你住的市/区发放，不用自己找翻译；但备有哪些语言各市/区不一样，不少市/区没有中文版库存。申报前先向柜台确认本地有没有中文版，再提出想要。',
            ],
          },
          {
            heading: '第1步：验孕阳性后预约妇产科，先确认胎心',
            paragraphs: [
              '月经规律、没有腹痛出血的话，大概在预计来月经的日期过1～2周后去看医生；有强烈腹痛、出血、头晕、肩痛，或者月经不规律，别等这个时间，尽早去。第一次看诊确认是不是宫内孕、有没有胎心、怀孕几周，费用大多自费。',
              '多数市/区建议确认胎心后再去申报，孕妇支援给付的认定也以胎心确认为准。有些市/区需要准备生产的医院（産院）的妊娠届出书、有些在柜台填写就行，第一次看诊时就确认本地要带什么，并把下次产检怎么安排问清楚。',
            ],
          },
          {
            heading: '第2步：确认胎心后尽快去市/区役所办怀孕申报',
            paragraphs: [
              '确认胎心后尽快带上妊娠届出书（如本地要求）、本人身份证件、能确认个人编号（マイナンバー）的材料，去住的地方的市/区役所办怀孕申报（妊娠届出）。柜台会发母子健康手册和产检补助券（约14次份）。',
              '注意补助券不是全免费：超出补助的部分要自付，能补多少各市/区不一样。能不能代办、要不要预约和面谈，也各市/区不一样，出发前先看你住的市/区的页面或打电话问清，免得白跑。',
            ],
            bullets: [
              '时间：确认胎心后尽快（没有全国统一的周数期限，窗口参考时间问你住的市/区）',
              '带什么：妊娠届出书（如需）、本人身份证件、个人编号材料',
              '领什么：母子健康手册、产检补助券（约14次份）',
              '先问清：预约、面谈、能不能代办（各市/区不一样）',
            ],
          },
          {
            heading: '母子健康手册中文版怎么申请：先确认本地有没有',
            paragraphs: [
              '先向申报柜台确认本地有没有中文版（外国語版母子健康手帳），有库存时再说想要，由你住的市/区发放。已经领了普通版也不用慌：有些市/区能再补发一本中文版，去母子保健柜台问。',
              '两个细节要问清：一是产检记录写在哪一本上，医院和你住的市/区都问一下，去产检时两本都带最稳妥；二是产检补助券是另外发的，有中文版手册不影响用补助券。手册丢了，去发手册的市/区役所柜台问能不能补发，各市/区做法不一样。',
            ],
            bullets: [
              '先确认本地有没有中文版，再说想要',
              '已领普通版：问能不能再补发一本',
              '记录写哪本：医院和市/区都问，去产检两本都带',
              '丢了：去发手册的柜台问补发',
            ],
          },
          {
            heading: '这段时间别漏：孕妇支援补助5万加5万',
            paragraphs: [
              '申报时通常会一起说明孕妇支援给付（妊婦のための支援給付）：第一次5万日元在确认胎心后申请认定，期限是胎心确认日起2年内；第二次按胎儿数每个5万日元，预产期前8周起可申报胎儿数，期限是预产期前8周之日起2年内（提前分娩等情形起算不同，向市/区役所确认），单胎一共10万日元。向住民票所在的市/区役所申请，申报面谈时常会一起说怎么申请。',
              '这笔钱和分娩时的生育育儿一次性补助（出産育児一時金，原则上50万日元）是两笔，别混。申请期限和要什么材料，申报当天记下来，生完就不用再回头查。',
            ],
          },
          {
            heading: '第3步：开始定期产检，收据留好',
            paragraphs: [
              '定期产检大概是这个节奏：23周前约4周1次，24～35周约2周1次，36周后约1周1次，全程约14次。补助券不覆盖的检查可能要自费，收据和明细留好，之后办医疗费扣除等用得上。',
              '本篇只是一般信息，不是医疗诊断；身体不舒服请联系准备生产的医院。柜台、材料和补助多少各市/区不一样，以你住的市/区的最新说明为准。',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '确认胎心后尽快申报，丈夫负责下面4件事。',
            ],
            bullets: [
              '打电话确认市/区窗口要不要预约、有没有外语版母子健康手册',
              '备齐怀孕申报书、身份证明、能确认个人编号的材料并陪同',
              '领取母子健康手册和产检检查券（受診票），数清剩余张数保管',
              '确认孕妇支援给付（第1次5万日元）申请材料和期限',
            ],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会', '厚生労働省'],
      },
      ja: {
        title: '妊娠届出の流れ｜心拍確認後、外国語版母子健康手帳の申請まで｜夫がやること',
        description:
          '妊娠届出の窓口予約と持ち物の準備は、夫が担当します。妊娠届出は心拍確認後、できるだけ早く市区町村へ。法律上の期限は「速やかに」で、週数の全国一律の決まりはありません。母子健康手帳と妊婦健診受診票の受け取り、外国語版手帳の希望の伝え方、妊婦支援給付金までまとめました。',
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
            heading: '心拍確認後、できるだけ早く市区町村で手続きする',
            paragraphs: [
              '心拍確認後できるだけ早く、妊娠届出書（自治体が求める場合）、本人確認書類、マイナンバーが分かるものを持って住所地の市区町村へ行きます。窓口で母子健康手帳と妊婦健診の受診票（約14回分）を受け取ります。',
              '受診票は全額無料になるものではなく、補助を超えた分は自己負担です。補助額、代理申請の可否、予約や面談の有無は自治体により異なるため、事前に確認してください。',
            ],
            bullets: ['時期：心拍確認後、できるだけ早く（週数の全国一律の期限はなく、窓口の目安は自治体に確認）', '持ち物：妊娠届出書（求められる場合）、本人確認書類、マイナンバーの分かるもの', '受け取るもの：母子健康手帳、受診票（約14回分）'],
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
              '妊婦のための支援給付は、1回目が胎児心拍の確認後の認定で5万円（期限は心拍確認日から2年以内）、2回目が胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎では合計10万円で、住民票のある市区町村へ申請します。妊娠届出の面談で案内されることが多いため、その場で申請方法を確認しておきましょう。',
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
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '心拍確認後できるだけ早く届け出るため、夫が次の4つを担当します。',
            ],
            bullets: [
              '市区町村の窓口の予約要否と、外国語版母子健康手帳の有無を電話で確認する',
              '妊娠届出書、本人確認書類、マイナンバーが分かるものをそろえて付き添う',
              '母子健康手帳と妊婦健診の受診票を受け取り、残り枚数を数えて保管する',
              '妊婦のための支援給付（1回目5万円）の申請書類と期限を確認する',
            ],
          },
        ],
        sources: ['こども家庭庁', '日本産科婦人科学会', '厚生労働省'],
      },
      en: {
        title: 'Pregnancy Notification in Japan and How to Get a Foreign-Language Maternal and Child Health Handbook — what the husband handles',
        description:
          'The husband handles the notification appointment and documents. After a heartbeat is confirmed, register promptly at your municipal office (the law says promptly; there is no nationwide week deadline), get the Maternal and Child Health Handbook and vouchers, and check whether a foreign-language edition is stocked.',
        keywords: ['pregnancy notification Japan', 'Maternal and Child Health Handbook Japan', 'foreign language handbook Japan', 'prenatal checkup vouchers Japan'],
        sections: [
          {
            heading: 'Registration happens at the municipal office, not at the hospital',
            paragraphs: [
              'Pregnancy notification (ninshin todokede) means notifying your municipality of residence and receiving the Maternal and Child Health Handbook plus prenatal checkup vouchers. The clinic confirms the pregnancy and provides checkups; the municipality issues the Maternal and Child Health Handbook, vouchers, and information about support. Keeping those two roles separate avoids most confusion.',
              'Some municipalities stock foreign-language editions of the Maternal and Child Health Handbook, so there is no need to arrange your own translation, but available languages vary and your language may not be in stock. Ask the municipal office whether your language edition is available before you register.',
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
            heading: 'Step 2: register at your municipality promptly after a heartbeat is confirmed',
            paragraphs: [
              'Promptly after a heartbeat is confirmed, take the notification form if your municipality requires one, ID, and something showing your My Number to your municipality. You receive the Maternal and Child Health Handbook and prenatal checkup vouchers covering about 14 visits.',
              'The vouchers do not make checkups fully free: amounts above the subsidy are self-paid, and subsidy levels vary by municipality. Whether a proxy may apply, and whether an appointment or interview is required, also varies, so check before you go.',
            ],
            bullets: ['Timing: promptly after a heartbeat is confirmed; ask your municipality for its usual timing', 'Bring: notification form if required, ID, My Number document', 'Receive: Maternal and Child Health Handbook and vouchers for about 14 checkups'],
          },
          {
            heading: 'Asking for a foreign-language edition, even after the standard one',
            paragraphs: [
              'Ask for the foreign-language edition when you register. If you already received the standard edition, some municipalities can issue a foreign-language edition additionally, so consult the maternal-health desk.',
              'Confirm with both your clinic and municipality which Maternal and Child Health Handbook the checkup records go in, and bring both to visits to be safe. Vouchers are issued separately, so a foreign-language Maternal and Child Health Handbook does not change how vouchers work. If you lose the Maternal and Child Health Handbook, ask the issuing municipality about reissue; handling varies.',
            ],
          },
          {
            heading: 'At the same time: pregnancy support grants of ¥50,000 plus ¥50,000',
            paragraphs: [
              'The pregnancy support payment pays ¥50,000 first, after certification once a heartbeat is confirmed, with a deadline of two years from that day; then ¥50,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality). That is ¥100,000 in total for a single baby. Apply to the municipality of your registered address; the pregnancy-notification interview often explains the process.',
              'This is separate money from the ¥500,000 childbirth and childcare lump-sum allowance. Note the deadline and required documents on registration day so nothing needs re-checking after birth.',
            ],
          },
          {
            heading: 'Step 3: regular checkups, and keep receipts',
            paragraphs: [
              'The usual checkup rhythm is about every 4 weeks until week 23, every 2 weeks from weeks 24–35, and weekly from week 36, about 14 visits in total. Tests outside voucher coverage may be self-paid, so keep receipts and itemized statements for later uses such as the medical expense deduction.',
              'This article is general information, not a diagnosis; contact your clinic if you feel unwell. Offices, documents, and subsidies vary by municipality, so follow your municipality’s latest guidance.',
            ],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'Notification happens promptly after a heartbeat is confirmed; the husband handles these four things.',
            ],
            bullets: [
              'Call to check whether the municipal office needs a booking and whether a foreign-language Maternal and Child Health Handbook is available',
              'Gather the notification form, ID, and My Number document and go with her',
              'Receive the Maternal and Child Health Handbook and checkup vouchers, count the remaining vouchers, and store them',
              'Confirm documents and deadlines for the pregnancy support benefit (first payment ¥50,000)',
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
    updatedAt: '2026-12-29',
    relatedTopics: ['childbirth-cost', 'procedures-money', 'painless-delivery'],
    locales: {
      zh: {
        title: '日本分娩费用：50万补助够不够？回国分娩与无痛另外加多少钱｜丈夫负责的部分',
        description:
          '分娩费用概算和差额准备由丈夫负责。生育育儿一次性补助一般50万日元，平均分娩费用约52万、含单间约59万，平均自付约9万。回国分娩48.8万、孕妇支援补助和无痛分娩另外加的钱，一并算清。',
        keywords: ['日本生孩子费用', '出産育児一時金50万', '回国分娩补助', '无痛分娩费用日本', '孕妇支援补助'],
        sections: [
          {
            heading: '结论：平均不够，先留出约9万日元差额',
            paragraphs: [
              '生育育儿一次性补助（出産育児一時金）一般是50万日元。厚生劳动省2024年度统计：平均分娩费用约52万日元，加上单间差额等，一共要负担约59万日元。也就是说平均下来，补助之外还要自付约9万日元，而且地区和医院差别很大。',
              '这组数字是全国平均，不是你的报价。选医院时先问大概要多少钱、单间费多少，把「平均约9万」当预算下限，再换成医院给你的估算。',
            ],
          },
          {
            heading: '50万怎么算：85天以上、双胎按胎儿数、什么时候是48.8万',
            paragraphs: [
              '这笔补助给的是怀孕4个月（85天）以上的分娩，双胞胎按胎儿数给。没加入产科医疗补偿制度的医院分娩，或者怀孕22周未满分娩，补助是48.8万日元，不是50万。选医院时问清它加没加入这个制度。',
              '付款方式主要是直接支付：补助直接付给准备生产的医院，出院时主要只付差额。用哪种付款方式由医院定，不是自己随便选；不用直接支付时，也可以先全额付清再向你加入的健康保险申请（另有受取代理制度）。预约金、预付金怎么安排也一并问清。',
              '2026年6月5日公布的改正法将把这笔补助改成分娩费加出产时一次性补助。2026年12月24日医疗保险部会整理：计划2028年2月开始，医院等医疗机构基本单价55万日元，助产所53万日元，出产时一次性补助以2万日元为底、最高10万日元。金额还要等告示和政令。现在分娩，先按现行的原则上50万日元算。',
            ],
            bullets: [
              '谁能领：怀孕85天以上的分娩，双胎按胎儿数',
              '一般50万日元；没加入产科医疗补偿制度，或怀孕22周未满分娩，是48.8万日元',
              '直接支付：补助付给医院，出院付差额；不用直接支付可先付清再申请',
            ],
          },
          {
            heading: '费用比补助低时：差额能申请，期限2年',
            paragraphs: [
              '如果实际费用比补助低，差额可以向你加入的健康保险申请，期限是生完第二天起2年内。收据和明细留好，申请差额和办医疗费扣除都用得上。',
              '反过来，费用比补助高的部分就是自付。怀孕时把大概多少钱、单间费、预约金这三项问完，出院结账时只需要核对明细，不用第一次知道价格。',
            ],
          },
          {
            heading: '回国分娩也能领：海外48.8万，先付清再申请',
            paragraphs: [
              '生的时候还保留日本公共医疗保险资格（含当时仍是被扶养者）的话，在海外生也能向你加入的健康保险申请。资格丧失后的给付只针对本人曾是被保险人的分娩，曾经是被扶养者的家属分娩不在范围内。退职后6个月等条件问你加入的保险。海外的医院不在产科医疗补偿制度范围内，金额是48.8万日元；不能用直接支付，要先全额付清再申请。',
              '期限是生完第二天起2年内，材料包括海外医院的证明、能确认出境的文件、外语文件的日文翻译（要有译者签名等）。打算回国分娩的，出发前先向你加入的健康保险问清材料清单。',
            ],
            bullets: [
              '前提：生的时候还保留日本医保资格（含当时仍是被扶养者）。资格丧失后的给付不覆盖曾经的被扶养者',
              '金额48.8万日元；没有直接支付，先全额付清再申请',
              '期限：生完第二天起2年内；材料要有日文翻译',
            ],
          },
          {
            heading: '另外两笔：孕妇支援补助和无痛分娩另外加的钱',
            paragraphs: [
              '孕妇支援补助（妊婦支援給付金）是另一笔钱：第一次5万日元、第二次按胎儿数每个5万日元（预产期前8周起可申报），单胎一共10万日元，和50万分开算。做总预算时把这10万算进来，但只算一次，别和分娩差额重复抵扣。',
              '无痛分娩的硬膜外麻醉费一般是自费、另外加的，金额看医院差别很大，预约前问清。东京都另有最高10万日元补助，但条件较严：要在东京都公布的对象医疗机构分娩、在都内市/区做怀孕申报（妊娠届出）并一直保持都内住民登记到申请日、2025年10月1日以后分娩，且申请期限是生完第二天起1年内，算预算前先确认自己是否符合。做不做、什么时段做、收多少钱，看医院差别很大，预约前问清，把这笔另外加的钱写进预算。',
            ],
          },
          {
            heading: '省钱顺序：问大概多少钱、问清怎么付、留收据',
            paragraphs: [
              '顺序建议是：选医院时先问大概多少钱和单间费，问清怎么付、预约金和预付金，怀孕时把孕妇支援补助的申请期限记下，生完保留所有收据和明细。金额看医院、保险和你住的市/区，本文数字是全国平均和制度的一般情况，你准备生产的医院的报价才是准数。',
            ],
            bullets: ['先问大概多少钱和单间费', '问清怎么付、预约金多少', '收据明细全留：申请差额和办医疗费扣除都用得上'],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '50万生育补助够不够，丈夫确认下面4件事记进家庭收支表。',
            ],
            bullets: [
              '向产院问分娩费用概算、单间费、预约金、支付方法做成表',
              '确认直接支付制度还是代领制度（受取代理），把差额预估从储蓄里留出',
              '希望无痛分娩时打电话确认追加费用和对应时间',
              '保管收据明细，为医疗费扣除申报做准备',
            ],
          },
        ],
        sources: ['厚生労働省', '協会けんぽ', 'こども家庭庁'],
      },
      ja: {
        title: '出産育児一時金50万円で足りる？平均費用・海外出産・無痛分娩の自己負担｜夫がやること',
        description:
          '分娩費用の概算と差額の準備は、夫が担当します。一時金は原則50万円、平均出産費用は約52万円、室料差額等を含む合計負担額の平均は約59万円で、一時金との差は平均約9万円です。海外出産48.8万円や無痛分娩の加算も整理しました。',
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
              '対象は妊娠4か月（85日）以上の出産で、双胎の場合は胎児数分が支給されます。産科医療補償制度に未加入の施設での出産、または妊娠22週未満の出産は48.8万円です。施設が制度に加入しているかどうかで金額が変わるため、予約時に確認しましょう。',
              '支払いは直接支払制度が中心で、一時金が産院へ直接払われ、退院時は差額の支払いが主になります。直接支払制度を採用するかどうかは施設で決まりますが、直接支払を使わず全額支払ってから保険者へ申請することもできます（受取代理制度もあります）。予約金や前払金の扱いもあわせて確認してください。',
              '2026年6月5日公布の改正法で、一時金は分娩費と出産時一時金に置き換わる予定です。2026年12月24日の医療保険部会で、開始は2028年2月、医療機関の基本単価55万円、助産所53万円、出産時一時金は2万円を基本に最大10万円とする議論の整理が了承されています。金額は告示と政令で決まります。いま出産する場合は、現行の原則50万円で考えてください。',
            ],
            bullets: ['対象：妊娠85日以上の出産、双胎は胎児数分', '原則50万円。未加入施設、または妊娠22週未満の出産は48.8万円', '直接支払では退院時に差額を支払う'],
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
              '出産時点で日本の公的医療保険の資格があれば（出産時点で被扶養者である場合を含みます）、海外出産でも加入する保険者へ申請できます。資格喪失後の給付は、被保険者であった人の出産が対象で、被扶養者であった家族の出産は対象外です。退職後6か月以内などの条件は保険者に確認してください。海外施設は産科医療補償制度の対象外のため金額は48.8万円で、直接支払制度は使えず、全額支払い後の申請になります。',
              '期限は出産日の翌日から2年以内で、海外医療機関の証明書、渡航が確認できる書類、外国語書類の日本語訳（翻訳者の署名等）が必要です。海外出産を予定する場合は、出発前に保険者へ必要書類を確認しておきましょう。',
            ],
          },
          {
            heading: '別の2つ：妊婦支援給付金と無痛分娩の加算',
            paragraphs: [
              '妊婦支援給付金は1回目5万円、2回目は胎児1人につき5万円（出産予定日の8週間前から届出可能）で、単胎では合計10万円です。一時金50万円とは別の給付として、総予算に入れてください。',
              '無痛分娩の麻酔費用は原則自己負担の加算で、金額は施設により大きく異なります。予約前に施設へ確認してください。東京都には最大10万円の助成がありますが、都が公表する対象医療機関での出産、都内自治体での妊娠届出と申請日まで継続した都内住民登録、2025年10月1日以降の出産が条件で、申請期限は出産日の翌日から1年以内です。その他の自治体の助成がある場合もあります。対応の有無、時間帯、料金は施設により大きく異なるため、予約前に確認して予算に加えてください。',
            ],
          },
          {
            heading: '確認の順番：概算、支払い方式、領収書',
            paragraphs: [
              '産院選びで概算と室料差額を聞き、支払い方式と予約金を確認し、妊婦支援給付金の申請期限をメモし、領収書と明細をすべて保管する。この順番で進めれば、金額の見通しが立ちます。金額は施設・保険・自治体により異なり、本文の数字は全国平均と制度の原則です。',
            ],
            bullets: ['概算と室料差額を先に聞く', '支払い方式と予約金を確認', '領収書と明細は差額申請・医療費控除用に保管'],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '出産育児一時金50万円で足りるかどうかは、夫が次の4つを確認して家計表に入れます。',
            ],
            bullets: [
              '産院へ分娩費用の概算、個室料、予約金、支払い方法を聞いて表にする',
              '直接支払制度か受取代理制度かを確認し、差額の見込みを貯蓄から確保する',
              '無痛分娩を希望する場合は追加費用と対応時間を電話で確認する',
              '領収書と明細を保管し、医療費控除の申告に備える',
            ],
          },
        ],
        sources: ['厚生労働省', '協会けんぽ', 'こども家庭庁'],
      },
      en: {
        title: 'Does Japan’s ¥500,000 childbirth and childcare lump-sum allowance cover average birth costs? — what the husband handles',
        description:
          'The husband handles delivery cost estimates and preparing the gap. The 500,000 yen lump sum versus average costs of 520,000-590,000 yen, plus overseas birth and epidural anesthesia extras.',
        keywords: ['childbirth cost Japan average', 'childbirth and childcare lump-sum allowance 500000 yen', 'overseas birth grant Japan', 'painless delivery cost Japan'],
        sections: [
          {
            heading: 'The short answer: on average, no — budget about ¥90,000 more',
            paragraphs: [
              'The childbirth and childcare lump-sum allowance (shussan ikuji ichijikin) is ¥500,000 in principle. MHLW FY2024 figures put average childbirth cost at about ¥520,000, and about ¥590,000 including room charges and similar items. On average that leaves roughly ¥90,000 to pay yourself, with large regional and facility differences.',
              'These are national averages, not your quote. Ask for an estimate and room charges when choosing a hospital, treat the average ¥90,000 as a budgeting floor, and replace it with your facility’s own estimate.',
            ],
          },
          {
            heading: 'The ¥500,000 rules: 85 days, per baby for twins, and the ¥488,000 case',
            paragraphs: [
              'The grant covers births at four months (85 days) of pregnancy or later, and twins are paid per baby. If the facility is not in the obstetric compensation scheme, or the birth is before 22 weeks, the amount is ¥488,000 instead of ¥500,000, so confirm your facility’s enrollment when booking.',
              'Payment is mainly by direct payment: the grant goes straight to the hospital and you mainly pay the difference at discharge. Whether a facility offers direct payment is up to the facility, but you can also pay in full yourself and claim from your insurer afterward (a proxy-receipt arrangement also exists), so also confirm booking deposits and prepayments.',
              'Under the amendment promulgated on June 5, 2026, the lump sum is to be replaced by a delivery fee plus a cash payment. On 24 December 2026 the Medical Insurance Subcommittee approved a plan to start in February 2028, with a hospital base rate of ¥550,000, ¥530,000 at midwifery homes, and a cash payment of ¥20,000 rising to at most ¥100,000. The amounts still need a notice and a cabinet order. For a birth now, plan on the current ¥500,000.',
            ],
            bullets: ['Covers births at 85 days or later; twins paid per baby', '¥500,000 in principle; ¥488,000 if the facility is not enrolled, or the birth is before 22 weeks', 'Direct payment: you pay the difference at discharge'],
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
              'If you hold Japanese public health insurance eligibility at the time of birth (including as a dependent at that time), you can claim from your insurer even for an overseas birth. The post-loss benefit covers a birth by the former insured person, not a birth by a former dependent. Confirm any post-resignation conditions with your insurer. Overseas facilities are outside the obstetric compensation scheme, so the amount is ¥488,000, and direct payment is unavailable — you pay in full and claim afterward.',
              'The deadline is two years from the day after birth. Documents include the overseas facility’s certificate, proof of travel, and Japanese translations of foreign-language documents with translator signature. If you plan to give birth in your home country, confirm the document list with your insurer before departure.',
            ],
          },
          {
            heading: 'Two more amounts: support grants and epidural anesthesia',
            paragraphs: [
              'The pregnancy support grant is separate money: ¥50,000 first and then ¥50,000 per fetus (reportable from eight weeks before the due date), ¥100,000 total for a single baby. Include it in your overall budget without double-counting it against the delivery difference.',
              'Epidural anesthesia for labor is in principle a self-paid add-on; fees vary greatly by facility, so confirm before booking. Tokyo offers a subsidy of up to ¥100,000, but conditions are strict: delivery at a Tokyo-designated facility, pregnancy notification with a Tokyo municipality and continuous Tokyo residence registration through the application date, birth on or after 1 October 2025, and application within one year from the day after birth, so check eligibility before budgeting. Availability, hours, and fees vary greatly by facility, so confirm before booking and add it to your budget.',
            ],
          },
          {
            heading: 'A sensible order: estimate, payment method, receipts',
            paragraphs: [
              'Ask for the estimate and room charges when choosing a hospital, confirm the payment method and deposit, note the support-grant deadline during pregnancy, and keep every receipt and statement. Amounts vary by facility, insurer, and municipality; the figures here are national averages and scheme rules, and your hospital’s quote is the number that counts.',
            ],
            bullets: ['Ask for estimate and room charges first', 'Confirm payment method and deposit', 'Keep receipts for the difference claim and tax deduction'],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'Whether the ¥500,000 allowance is enough is checked by the husband in these four steps and put in the budget.',
            ],
            bullets: [
              'Ask the hospital for cost estimates, private-room fees, deposits, and payment methods; tabulate them',
              'Confirm direct-payment or proxy-receipt system and reserve the expected gap from savings',
              'If epidural is wanted, call to confirm the surcharge and available hours',
              'Keep receipts and statements for the medical-expense deduction',
            ],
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
        title: '唐筛、大排畸、四维在日本对应什么检查？NIPT与性别会不会告诉｜丈夫负责的部分',
        description:
          '产前检查的机构、费用、期限调查由丈夫负责。唐筛、大排畸在日本没有同名项目；日本有4D超声，但多为自费观赏项目。接近的是NT测量（约11～13周）、NIPT（约10周起）等出生前检查和中期超声（约18～22周），但内容、时间和费用都不一样，不能当成一回事，先向准备生产的医院问清。',
        keywords: ['唐筛日本', '大排畸日本', '日本产检', 'NIPT日本自费', '四维日本对应检查'],
        sections: [
          {
            heading: '先说结论：没有同名项目，别拿国内的词去柜台问',
            paragraphs: [
              '唐筛、大排畸在日本没有同名项目，拿着国内的词去柜台问，对方多半听不懂。日本有4D超声（4Dエコー），但多为自费的观赏项目，不等于国内的大排畸。接近的检查有三类：孕早期超声的NT测量、NIPT等出生前检查、孕中期超声。但项目内容、时间、费用都和国内不一样，不能当成等价替换，具体向准备生产的医院（産院）问清。',
              '实用的做法是第一次产检就把想问的检查列出来，用日文词问：出生前検査（しゅっせいぜんけんさ）、NT、NIPT、超音波検査。错过时间就做不了的项目不少（参考孕周见各节），别等和国内时间表对上了再问。',
            ],
          },
          {
            heading: 'NT测量：孕早期超声的一部分',
            paragraphs: [
              'NT测量是在孕早期超声里看胎儿颈后透明层的厚度，参考孕周约11～13周，是出生前检查评估的一部分。它不是国内唐筛的同名项目，做不做、结果怎么看、后面要不要再做别的检查，都由医院结合整体情况说明。',
              '想了解这一项，直接向医院问NT和出生前検査怎么安排、什么时候做；本篇只是一般信息，不是医疗诊断，也不保证和国内项目等价。',
            ],
          },
          {
            heading: 'NIPT等出生前检查：大多自费，先问费用和谁能做',
            paragraphs: [
              '出生前检查大多自付，费用看医院，本文不列具体金额，因为医院之间差别大、写死了反而误导。NIPT参考孕周约10周起（看医院），有有认证的医院/诊所，也有没认证的，结果阳性时可能要再做羊水检查等确诊检查；能知道什么，也看具体检查。',
              '做不做检查、做哪一种，连费用和后面的流程一起，提前和医院商量。把「不做」也当成一个正当选项来谈，而不是默认必做。',
            ],
            bullets: [
              '费用：大多自付，看医院，提前问清',
              'NIPT：有认证的和没认证的都有',
              '结果阳性时：可能要再做羊水检查等确诊检查',
              '参考孕周：NT约11～13周、NIPT约10周起、中期超声约18～22周（看医院）',
            ],
          },
          {
            heading: '中期超声：时间接近「大排畸」，但叫法和范围看医院',
            paragraphs: [
              '孕中期（参考孕周约18～22周）用超声看胎儿发育和形态，时间上接近国内说的「大排畸」，但检查范围和叫法看医院。日本有4D超声（4Dエコー），但多为自费观赏项目，不等于大排畸。想知道能看到什么、有没有另外自费的项目，产检时直接问超音波検査包含什么。',
              '性别也一样：告不告诉、什么时候告诉，看医院的规定；就算到了超声可能看清的时候，也可能因为角度看不清。想知道或不想知道，产检时先跟医院说，免得被默认告知或默认不告知。',
            ],
          },
          {
            heading: '日本产检的骨架：约14次定期产检',
            paragraphs: [
              '日本产检以定期产检为主：23周前约4周1次、24～35周约2周1次、36周后约1周1次，全程约14次，查血压、尿、体重、超声、血液等。怀孕申报时领的补助券覆盖其中一部分，不覆盖的检查可能要自费，收据留好。',
              '把NT、NIPT、中期超声放在这条骨架上看：定期产检是人人走的主线，出生前检查是支线，要单独问清时间、费用和你想不想做。第一次产检前列好问题清单，是最省事的准备。',
            ],
            bullets: ['至23周为止约4周1次', '24～35周约2周1次', '36周后约1周1次，全程约14次', '补助券覆盖一部分，不覆盖的可能自费'],
          },
          {
            heading: '去医院这样问：日文词备好，时间先问清',
            paragraphs: [
              '备好四个词：出生前検査、NT、NIPT、超音波検査，再加一句问时间和费用。做不做检查请和医院医生商量；本篇不作诊断，也不保证项目等价，以医院的最新说明为准。',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '做不做两个人决定，丈夫先备齐下面4件事。',
            ],
            bullets: [
              '按检查种类把能做的周数、费用、出结果天数做成表',
              '把预约和结果说明日程记进日历，陪同说明',
              '记下医生说明两个人共享，记录整理成文件',
              '选择不做时也把决定记下来，不再翻旧账',
            ],
          },
        ],
        sources: ['日本産科婦人科学会', 'こども家庭庁', '厚生労働省'],
      },
      ja: {
        title: '出生前検査（NIPT・NT）と中期超音波検査：日本での受け方と費用｜夫がやること',
        description:
          '出生前検査の施設・費用・期限の調査は、夫が担当します。NT測定、NIPTなどの出生前検査、中期の超音波検査について、内容・時期・費用の考え方と性別告知の方針をまとめました。多くは自己負担で施設により異なります。',
        keywords: ['出生前検査 NIPT', 'NT測定', '中期超音波検査', '妊婦健診 約14回', '性別告知 いつ'],
        sections: [
          {
            heading: 'まず全体像：定期健診が中心で、出生前検査は別に確認する',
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
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '受けるかどうかは二人で決めるため、夫が次の4つを先にそろえます。',
            ],
            bullets: [
              '検査の種類ごとに受けられる週数、費用、結果が出るまでの日数を表にする',
              '予約と結果説明の日程をカレンダーに入れ、説明に同席する',
              '医師の説明をメモして二人で共有し、記録をファイルする',
              '受けない選択をした場合も決定をメモに残し、蒸し返さない',
            ],
          },
        ],
        sources: ['日本産科婦人科学会', 'こども家庭庁', '厚生労働省'],
      },
      en: {
        title: 'Prenatal screening in Japan: NT, NIPT, and mid-pregnancy ultrasound, and what each tells you — what the husband handles',
        description:
          'The husband researches prenatal testing facilities, costs, and deadlines. NT, NIPT, and mid-pregnancy ultrasound in Japan: timing, self-paid costs, and sex-disclosure policy by facility.',
        keywords: ['NIPT Japan cost', 'NT scan Japan', 'prenatal testing Japan', 'mid pregnancy ultrasound Japan', 'baby sex disclosure Japan'],
        sections: [
          {
            heading: 'The overall picture: regular checkups plus separately confirmed testing',
            paragraphs: [
              'Prenatal checkups in Japan run about every 4 weeks until week 23, every 2 weeks from weeks 24–35, and weekly from week 36 — about 14 visits in total, covering blood pressure, urine, weight, ultrasound, and blood tests. Vouchers from the pregnancy notification cover part of this.',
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
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'Whether to test is decided together; the husband prepares these four things first.',
            ],
            bullets: [
              'Tabulate each test’s eligible weeks, cost, and days to results',
              'Calendar bookings and results dates and attend the explanation',
              'Note the doctor’s explanation, share it, and file the records',
              'If you choose not to test, note the decision and do not reopen it',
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
    updatedAt: '2026-12-29',
    relatedTopics: ['hospital-bag', 'shopping'],
    locales: {
      zh: {
        title: '日本住院包三袋分装：阵痛包、住院包、出院包清单，还有别急着买的｜丈夫负责的部分',
        description:
          '住院包三袋由丈夫装好，拍照请妻子确认。日本准备生产的医院（産院）习惯把入院包分三袋：阵痛时马上用的、住院期间用的、出院用的。怀孕8个月（28～31周）左右备好，先对照医院给的清单再买，免得产褥用品买重复。',
        keywords: ['日本入院包', '待产包清单', '阵痛包', '入院バッグ', '日本待产准备'],
        sections: [
          {
            heading: '为什么分三袋：阵痛时不用翻箱子',
            paragraphs: [
              '国内待产包常是一大箱，日本医院更习惯分三袋：阵痛时马上用的、住院期间用的、出院用的。分开装的好处是阵痛时不用翻箱子，家人也能按袋拿；出院袋甚至可以之后再送来，不用一开始就全带去。',
              '争取怀孕8个月（28～31周）左右备好。先对照医院给的清单再买——很多产褥用品医院会给，买重复最浪费。清单看医院，医院的清单优先于任何通用清单，包括本文。',
            ],
          },
          {
            heading: '① 阵痛包：马上要用的放一袋',
            paragraphs: [
              '阵痛包放的是到医院后立刻要用的东西：全套文件、喝水和补充能量的小物、汗巾等。文件单独用文件袋装好，阵痛时找证件最容易手忙脚乱。',
            ],
            bullets: [
              '全套文件：母子健康手册、个人编号保险证或资格确认书、诊察券、入院文件',
              '吸管杯盖、饮料或果冻饮料',
              '汗巾、发圈、润唇膏',
              '产褥内裤1条加夜用卫生巾',
              '零钱、充电器',
            ],
          },
          {
            heading: '② 住院包：住院期间的日常用品',
            paragraphs: [
              '住院包主要是换洗衣物和洗漱用品。前开睡衣方便哺乳和检查，数量按住院天数和能不能洗衣服来准备；拖鞋有些医院不让穿、要求带后跟的鞋，先问清规定再买，别买完才发现不能穿。',
              '延长线、S型挂钩这类小物不是必需，但有更方便。耳机、洗衣袋、杯子等按个人习惯增减，住院期间每天用得上的才放进这一袋。',
            ],
            bullets: [
              '前开睡衣2～3套',
              '产褥内裤合计2～4条、哺乳文胸2～3件',
              '毛巾、洗漱用品、纸巾、杯子',
              '耳机、洗衣袋、延长线或S型挂钩（有更方便）',
              '鞋：先问医院的规定，有些不让穿拖鞋',
            ],
          },
          {
            heading: '③ 出院包：宝宝和自己回家的行头',
            paragraphs: [
              '出院包放宝宝的内衣、婴儿服、包被、回家用的尿布和湿巾，还有你自己出院穿的衣服。这一袋可以让家人之后送来，不用和阵痛包一起拎去医院。',
              '宝宝衣服按预产期的季节选，包被厚薄也一样。自己的出院衣服选宽松、好穿脱的，产后身材和伤口情况都和孕前不一样。',
            ],
          },
          {
            heading: '别急着买：先问医院给什么、给多少',
            paragraphs: [
              '三样东西建议缓买：大量新生儿尿布（医院给得多）、吸奶器（看母乳情况再说）、中空坐垫（多半能借）。产褥垫等医院套装里常有，问清数量再买，缺多少补多少。',
              '所以顺序是：先拿医院给的清单，划掉医院给的，再按三袋补齐。通用待产包清单只用来查漏，不照单全买。',
            ],
            bullets: ['大量新生儿尿布：医院给得多，先缓', '吸奶器：看母乳情况再决定', '中空坐垫：多半能向医院借', '产褥用品：问清套装里有多少再补'],
          },
          {
            heading: '最后一步：让伴侣知道三袋在哪',
            paragraphs: [
              '备好之后，让伴侣知道三袋放在哪、里面有什么，阵痛时不用你指挥也能拿走。怀孕8个月（28～31周）左右对照完、自查完、告诉伴侣，之后只需按产检时的新说明微调。',
            ],
            bullets: ['三袋分好并贴上用途', '文件齐全放阵痛包', '医院清单对照完毕', '伴侣知道位置与内容'],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '怀孕28周前完成，丈夫负责下面4件事。',
            ],
            bullets: [
              '阵痛包、住院包、出院包对照产院物品清单装好',
              '母子健康手册、保险证类、诊察券、住院材料、支付手段放进阵痛包外袋',
              '装好的内容拍照给妻子看，换掉缺的和不要的',
              '装好的包放玄关，丈夫的换洗衣物、简餐、现金、充电器装单独袋子',
            ],
          },
        ],
        sources: [],
      },
      ja: {
        title: '入院バッグは3つに分ける：陣痛・入院・退院バッグの中身｜夫がやること',
        description:
          '入院バッグ三袋の準備は、夫が詰めて写真で妻に確認してもらいます。入院バッグは陣痛時、入院中、退院時の3つに分けると慌てません。妊娠8ヶ月頃までに、産院の持ち物リストを確認してからそろえる順番をまとめました。',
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
              '準備ができたら、3つのバッグの置き場所と中身をパートナーと共有してください。陣痛時に指示しなくても持ち出せる状態が完成形です。妊娠8ヶ月頃までに確認を終え、その後は健診時の案内で微調整しましょう。',
            ],
            bullets: ['3つのバッグに用途を表示', '書類は陣痛バッグに一式', '産院リストと照合済み', 'パートナーが場所と中身を把握'],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '妊娠28週までに完成させるため、夫が次の4つを担当します。',
            ],
            bullets: [
              '陣痛バッグ・入院バッグ・退院用バッグを産院の持ち物リストと照らして詰める',
              '母子健康手帳、保険証類、診察券、入院書類、支払い手段を陣痛バッグの外ポケットに入れる',
              '詰めた中身を写真に撮って妻に見せ、不足と不要なものを入れ替える',
              '完成したバッグは玄関に置き、夫用の着替え・軽食・現金・充電器を別袋に入れる',
            ],
          },
        ],
        sources: [],
      },
      en: {
        title: 'Hospital bag in Japan: three bags for labor, stay, and going home — what the husband handles',
        description:
          'The husband packs the three hospital bags and photo-checks with his wife. Labor, hospital-stay, and discharge bags for birth in Japan: pack around month 8 (weeks 28–31) and check your hospital list first.',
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
              'Documents: Maternal and Child Health Handbook, My Number insurance card or eligibility certificate, patient card, admission forms',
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
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'To finish by week 28, the husband handles these four things.',
            ],
            bullets: [
              'Pack labor, stay, and going-home bags against the hospital’s list',
              'Put the Maternal and Child Health Handbook, insurance documents, patient card, admission forms, and payment method in the labor bag’s outer pocket',
              'Photograph the contents for your wife and swap missing or unneeded items',
              'Keep finished bags by the door and pack your own clothes, snacks, cash, and charger separately',
            ],
          },
        ],
        sources: [],
      },
    },
  },
  {
    slug: 'foreign-residents-procedures-japan',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-29',
    relatedTopics: ['foreign-residents-japan', 'postpartum-deadlines'],
    locales: {
      zh: {
        title: '在日外国人、国际夫妻的怀孕生育手续：从怀孕申报到宝宝在留资格与护照｜丈夫负责的部分',
        description:
          '从怀孕申报到宝宝在留资格、护照的材料管理由丈夫负责。在日外国人与国际夫妻从怀孕到产后的手续全程：怀孕申报与母子健康手册中文版、孕妇支援给付、出生申报14天。外国籍宝宝停留超过60天时，要在30天内申请在留资格。国籍护照怎么确认、各市/区有什么不一样。',
        keywords: ['在日外国人生育手续', '国际夫妻日本生育', '宝宝在留资格30天', '母子健康手册中文版', '日本建档'],
        sections: [
          {
            heading: '全程一条线：怀孕时申报，生完按期限办',
            paragraphs: [
              '在日外国人、国际夫妻怀孕生育的手续，分怀孕时和生完后两段：怀孕时去住的地方的市/区役所办怀孕申报（妊娠届出），领母子健康手册和产检补助券（受診票），问清孕妇支援给付；生完按出生申报14天、儿童津贴15天办。外国籍宝宝停留超过60天时，还要在出生日起30天内申请在留资格。',
              '和日本籍家庭比，多要问清三件事：外语版手册、宝宝的在留资格、宝宝的国籍和护照。金额、期限和材料看你住的市/区、入管和大使馆领事馆怎么说，怀孕时一项项问清，生完只管照着办。',
            ],
          },
          {
            heading: '怀孕时：申报时说想要中文版手册',
            paragraphs: [
              '准备生产的医院（産院）确认胎心后，尽快去住的地方的市/区役所办怀孕申报（妊娠届出），带妊娠届出书（如本地要求）、本人身份证件和个人编号材料。有些市/区备有母子健康手册中文版，先确认本地有没有，再向柜台说想要；已领普通版的，有些市/区能再补发一本，记录写哪本，医院和市/区都问一下，去产检两本都带。',
              '产检补助券另外发，约14次份，超出补助的部分自付，能补多少各市/区不一样。能不能代办、预约和面谈也各市/区不一样，出发前问清。',
            ],
            bullets: [
              '怀孕申报：确认胎心后尽快去市/区役所办',
              '中文版手册：先确认本地有没有，再说想要',
              '补助券约14次份，超出补助的部分自付',
            ],
          },
          {
            heading: '孕妇支援补助5万加5万：第二次预产期前8周起',
            paragraphs: [
              '孕妇支援给付（妊婦のための支援給付）第一次5万日元在确认胎心后申请认定，期限是胎心确认日起2年内；第二次按胎儿数每个5万日元，预产期前8周起可申报胎儿数，期限是预产期前8周之日起2年内（提前分娩等情形起算不同，向市/区役所确认），单胎一共10万日元。向住民票所在的市/区役所申请，申报面谈时常会一起说明。',
              '生育育儿一次性补助一般50万日元，是另一笔；如果打算回国分娩、且生的时候还保留日本医保资格（含当时仍是被扶养者），海外生是48.8万日元、先全额付清再申请、期限是生完第二天起2年内、材料要有日文翻译。资格丧失后的给付只针对本人曾是被保险人的分娩，曾经是被扶养者的家属不在范围内。出发前向你加入的健康保险问清。',
            ],
          },
          {
            heading: '生完14天和15天：出生申报与儿童津贴',
            paragraphs: [
              '出生申报含出生日一共14天内办：父母一方是日本籍时，交到本籍地、申报人住的地方、出生地任意一处的市/区役所柜台；父母都是外国籍时，交住所地或出生地的市/区役所。带医院的出生证明书和母子健康手册，名字读音一起报，没有正当理由而交晚了，可能会被处以5万日元以下的过料（非刑事处罚）。逾期后申报仍会被受理。',
              '儿童津贴出生第二天起15天内申请最稳妥，尤其是月末出生时，超过15天可能少领一个月，晚交的月份一般不补发；金额是第1、2个孩子3岁前每月15,000日元，3岁到高中生年龄每月10,000日元，第3个起每月30,000日元。2024年10月起不再看收入，第几个孩子都算；第几个孩子，按有监护和负担生活费关系、到满22岁那个年度末为止的孩子数来算。公务员向工作单位申请，其他人向住民票所在的市/区役所申请。宝宝健康保险也别漏：协会健保的被扶养者申报一般出生后5天内，健康保险组合的期限问工作单位，国民健康保险一般14天内申报。',
            ],
          },
          {
            heading: '生完30天：宝宝在留资格，别误读60天',
            paragraphs: [
              '外国籍宝宝要在日本住超过60天，从出生那天起30天内，要向住址所在地管辖的入管申请在留资格取得许可。「60天内没有在留资格也能待」不等于60天内申请就行，申请期限是30天。顺序是先办出生申报，再备材料去入管。',
              '父母一方是日本籍时，宝宝一般出生就取得日本国籍，不用申请在留；未婚的日本籍父亲若未在出生前认领，并不自动取得，向市/区役所确认。父母都是外国籍时，宝宝能拿到的资格和要交的材料看父母的在留资格。怀孕时就向入管问清要什么材料、去哪个柜台，生完照清单办就行。',
            ],
          },
          {
            heading: '国籍与护照：出生后先办哪一步',
            paragraphs: [
              '宝宝的国籍和护照怎么办理，看父母国籍、出生地等组合。常见情形是：父母一方是日本籍时，宝宝一般出生就取得日本国籍，不用申请在留，但未婚的日本籍父亲若未在出生前认领，并不自动取得。父母都是外国籍时，国籍和证件看父母国籍、婚姻和在留状态，向使领馆确认，别套用其他家庭的做法。其余组合向大使馆、领事馆和你住的市/区分别问清申报和材料。出生申报、在留申请、护照办理是三条不同的线，各有各的柜台和期限。',
              '最后提醒各市/区不一样：手册语言、补助多少、柜台预约、材料要求都可能不同。本文只是一般信息，金额、期限和材料以你住的市/区、入管、大使馆领事馆的最新说明为准。',
            ],
            bullets: [
              '国籍护照：向大使馆、领事馆和你住的市/区分别问清',
              '三条线分开办：出生申报、在留、护照',
              '各市/区不一样：语言、补助、预约、材料一项项问清',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '不错过有期限的手续，丈夫负责下面4件事。',
            ],
            bullets: [
              '怀孕申报窗口确认有没有外语版母子健康手册并领取',
              '把出生申报（含出生日14天内）和儿童津贴（出生次日起15天内）期限记进日历',
              '外国籍孩子备齐出生日起30天内申请在留资格的材料',
              '向大使馆领事馆确认国籍护照手续，所需材料列成表',
            ],
          },
        ],
        sources: ['こども家庭庁', '法務省', '出入国在留管理庁', '厚生労働省'],
      },
      ja: {
        title: '在日外国人・国際カップルの妊娠・出産手続き：妊娠届出から在留資格まで｜夫がやること',
        description:
          '妊娠届出から赤ちゃんの在留資格・パスポートまでの書類管理は、夫が担当します。妊娠届出と外国語版母子健康手帳、妊婦のための支援給付、出生届14日以内、外国籍の子が60日を超えて日本にいる場合の在留資格30日以内、国籍・パスポートの確認までを時系列でまとめました。',
        keywords: ['外国人 出産 手続き 日本', '赤ちゃん 在留資格 30日', '外国語版 母子健康手帳', '国際結婚 出生届'],
        sections: [
          {
            heading: '全体像：妊娠中は届出、出産後は期限順',
            paragraphs: [
              '在日外国人・国際カップルの手続きは、妊娠中と出産後に分かれます。妊娠中は住所地の市区町村へ妊娠届出をして母子健康手帳と受診票を受け取り、妊婦のための支援給付を確認します。出産後は出生届14日以内、児童手当15日以内の順に進めます。外国籍の子が出生後60日を超えて日本にいる場合は、出生日から30日以内に在留資格を申請します。',
              '追加で確認が必要なのは、外国語版手帳、子の在留資格、子の国籍とパスポートの3点です。金額・期限・必要書類は自治体、入管、大使館・領事館により異なるため、妊娠中に確認を済ませておきましょう。',
            ],
          },
          {
            heading: '妊娠中：妊娠届出のときに外国語版手帳を希望する',
            paragraphs: [
              '産院で心拍を確認したら、できるだけ早く住所地の市区町村へ妊娠届出をします。法律上の期限は「速やかに」で、週数の全国一律の決まりはありません。妊娠届出書（自治体が求める場合）、本人確認書類、マイナンバーの分かるものを持参してください。外国語版母子健康手帳は備えている自治体と言語が限られるため、まず窓口で希望する言語版があるか確認し、あれば希望を伝えます。すでに通常版がある場合も、自治体によっては追加交付できるため相談してください。記録をどちらの手帳に書くかは産院と自治体の両方で確認し、受診時は両方を持参すると確実です。',
              '受診票は別に交付され、約14回分です。補助を超えた分は自己負担で、補助額は自治体により異なります。代理申請、予約、面談の扱いも自治体次第です。',
            ],
          },
          {
            heading: '妊婦支援給付金と出産育児一時金は別の給付',
            paragraphs: [
              '妊婦のための支援給付は1回目が胎児心拍の確認後の認定で5万円（期限は心拍確認日から2年以内）、2回目が胎児1人につき5万円で、出産予定日の8週間前から胎児の数を届け出られます（期限は出産予定日の8週間前の日から2年以内。予定日より前の出産等では起算が異なるため自治体へ確認）。単胎では合計10万円で、住民票のある市区町村へ申請します。',
              '出産育児一時金は原則50万円で、別の給付です。海外出産でも、出産時点で日本の公的医療保険の資格があれば（出産時点で被扶養者である場合を含みます）申請できます。資格喪失後の給付は被保険者であった人の出産が対象で、被扶養者であった家族の出産は対象外です。金額は48.8万円、直接支払は使えず支払い後の申請、期限は出産日の翌日から2年以内で、外国語書類の日本語訳などが必要です。出発前に保険者へ確認してください。',
            ],
          },
          {
            heading: '出産後14日と15日：出生届と児童手当',
            paragraphs: [
              '出生届は出生日を含めて14日以内に提出します。両親のいずれかが日本国籍の場合は本籍地・届出人の所在地・出生地のいずれかの市区町村へ、両親とも外国籍の場合は住所地または出生地の市区町村へ提出してください。出生証明書と母子健康手帳を持参し、名前のフリガナも届け出ます。正当な理由なく遅れると、5万円以下の過料の対象になる場合があります。期限を過ぎても届出は受理されます。',
              '児童手当は出生翌日から15日以内に申請します。特に月末の出生では、15日を過ぎると1か月分少なくなり原則として後から請求できません。金額は第1子・第2子が3歳未満で月15,000円、3歳から高校生年代で月10,000円、第3子以降は月30,000円です。2024年10月から所得制限はなく、何人目の子でも対象です。何人目かは、監護相当・生計費の負担関係がある22歳年度末までの子の数で数えます。公務員は勤務先、それ以外は住民票のある市区町村へ申請します。赤ちゃんの健康保険も忘れずに、協会けんぽの被扶養者届は出生から5日以内が原則。健康保険組合は勤務先に確認、国民健康保険は原則14日以内の届出です。',
            ],
          },
          {
            heading: '出産後30日：子の在留資格と「60日」の誤解',
            paragraphs: [
              '外国籍の子が日本に60日を超えて滞在する場合は、出生日から30日以内に住所地を管轄する地方出入国在留管理官署へ在留資格取得許可を申請します。60日間滞在できることと申請期限は別で、申請は30日以内です。出生届を先に済ませてから入管の書類をそろえてください。',
              '両親の在留資格の組み合わせによって、子の資格や必要書類が変わる場合があります。妊娠中に入管へ確認しておくと、出産後はリストどおりに進められます。',
            ],
          },
          {
            heading: '国籍・パスポート：出生後に先にやること',
            paragraphs: [
              '子の国籍とパスポートの手続きは、両親の国籍や出生地などの組み合わせにより異なります。よくあるケースとして、両親のいずれかが日本国籍の場合、子は通常出生により日本国籍を取得し、在留資格の申請は不要です。ただし、婚姻していない日本人の父が出生前に認知していない場合などは自動では取得しないため、市区町村に確認してください。両親とも外国籍の場合は通常両親の国籍となり、大使館・領事館でパスポート等を申請します。その他の組み合わせは大使館・領事館と自治体へそれぞれ確認し、他の家庭の事例をそのまま当てはめないでください。出生届、在留資格、パスポートは窓口も期限も別の手続きです。',
              '手帳の対応言語、補助額、予約、必要書類は自治体により異なります。本記事は一般的な情報であり、金額・期限・書類はお住まいの自治体、入管、大使館・領事館の最新案内で確認してください。',
            ],
            bullets: ['国籍・パスポートは大使館・領事館と自治体へ確認', '出生届・在留資格・パスポートは別の手続き', '自治体差は言語・補助・予約・書類ごとに確認'],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '期限のある手続きを落とさないため、夫が次の4つを担当します。',
            ],
            bullets: [
              '妊娠届出の窓口で外国語版母子健康手帳の有無を確認して受け取る',
              '出生届（出生日を含め14日以内）と児童手当（出生翌日から15日以内）の期限をカレンダーに入れる',
              '外国籍の子は在留資格取得を出生日から30日以内に申請する書類をそろえる',
              '国籍とパスポートの手続きを大使館・領事館で確認し、必要書類を一覧にする',
            ],
          },
        ],
        sources: ['こども家庭庁', '法務省', '出入国在留管理庁', '厚生労働省'],
      },
      en: {
        title: 'Having a baby in Japan as a foreign resident: registration to baby’s status of residence — what the husband handles',
        description:
          'The husband manages documents from pregnancy notification to the baby’s status of residence and passport. Pregnancy notification, support payments, birth registration within 14 days including the birth day, and, if a foreign-national baby will stay more than 60 days, status of residence within 30 days.',
        keywords: ['foreign residents pregnancy Japan procedures', 'baby status of residence Japan 30 days', 'foreign language handbook Japan', 'international couple birth Japan'],
        sections: [
          {
            heading: 'The whole path: notification during pregnancy, deadlines after birth',
            paragraphs: [
              'Procedures split into two phases. During pregnancy, file a pregnancy notification with your municipality, receive the Maternal and Child Health Handbook and checkup vouchers, and confirm the pregnancy support payments. After birth, work through birth registration within 14 days including the birth day and child allowance within 15 days from the day after birth. If a foreign-national baby will stay more than 60 days, apply for status of residence within 30 days of birth.',
              'Three items need extra confirmation compared with Japanese-national families: the foreign-language Maternal and Child Health Handbook, the baby’s status of residence, and the baby’s nationality and passport. Amounts, deadlines, and documents vary by municipality, immigration, and embassy or consulate, so confirm each item during pregnancy and the postpartum steps will already be decided.',
            ],
          },
          {
            heading: 'During pregnancy: ask for a foreign-language Maternal and Child Health Handbook at registration',
            paragraphs: [
              'After a heartbeat is confirmed, register promptly with the notification form if your municipality requires one, ID, and a My Number document. Only some municipalities stock foreign-language Maternal and Child Health Handbook editions, so first ask whether your language edition is available, then state your wish at registration. If you already hold the standard edition, some municipalities can issue one additionally. Confirm with both clinic and municipality which Maternal and Child Health Handbook records go in, and bring both to visits.',
              'Vouchers are issued separately for about 14 checkups; amounts above the subsidy are self-paid and subsidy levels vary by municipality, as do proxy applications, appointments, and interviews.',
            ],
          },
          {
            heading: 'Support grants and the childbirth and childcare lump-sum allowance are separate money',
            paragraphs: [
              'The pregnancy support payment pays ¥50,000 first, after certification once a heartbeat is confirmed, with a deadline of two years from that day; then ¥50,000 per fetus, with the fetal count reported from eight weeks before the due date and a deadline of two years from that date (the starting point differs for an early birth, so confirm with your municipality). That is ¥100,000 total for a single baby, applied for at your registered-address municipality.',
              'The childbirth and childcare lump-sum allowance of ¥500,000 in principle is separate. Even for an overseas birth, you can claim if you hold Japanese public health insurance eligibility at birth (including as a dependent at that time): the amount is ¥488,000, direct payment is unavailable, the deadline is two years from the day after birth, and Japanese translations of foreign-language documents are required. The post-loss benefit covers a birth by the former insured person, not a former dependent. Confirm with your insurer before departure.',
            ],
          },
          {
            heading: 'After birth, 14 and 15 days: registration and child allowance',
            paragraphs: [
              'File birth registration within 14 days including the birth day: at the municipality of domicile, filer’s location, or birthplace if one parent is a Japanese national, or at the municipality of your address or of the birthplace if both parents are foreign nationals. Bring the hospital birth certificate and Maternal and Child Health Handbook, registering the name reading as well. Filing late without a valid reason can lead to a non-criminal penalty of up to ¥50,000. A late filing is still accepted.',
              'Apply for child allowance within 15 days from the day after birth; for a birth near month-end, filing later can mean one month less with no back-payment in principle. Amounts are ¥15,000 monthly for the first and second child under 3, ¥10,000 from age 3 through high-school age, and ¥30,000 for the third child onward. Since October 2024 there is no income limit, for any child. The count includes children through the fiscal year they turn 22 whom you care for or support. Public servants apply through their employer; others apply to the municipality of their registered address. Do not miss baby health insurance either: Kyokai Kenpo dependent filing within 5 days in principle, confirm a health-insurance society deadline with the employer, and enrollment within 14 days in principle for National Health Insurance.',
            ],
          },
          {
            heading: 'After birth, 30 days: status of residence and the 60-day misunderstanding',
            paragraphs: [
              'A foreign-national baby staying in Japan more than 60 days needs an application for permission to acquire status of residence within 30 days of birth at the immigration office for your address. Permission to stay 60 days without a status is not a 60-day application window. File birth registration first, then prepare immigration documents.',
              'Depending on the parents’ status combination, the baby’s status and required documents can differ. Checking with immigration during pregnancy turns the postpartum step into following a list.',
            ],
          },
          {
            heading: 'Nationality and passport: what to do first after birth',
            paragraphs: [
              'The baby’s nationality and passport procedures depend on the parents’ nationalities, place of birth, and similar factors. In the common cases: if one parent is a Japanese national, the baby usually acquires Japanese nationality at birth and needs no status-of-residence application, unless an unmarried Japanese father has not acknowledged the child before birth — confirm that with your municipality; if both parents are foreign nationals, the baby usually takes the parents’ nationality and you apply for a passport or travel document at your embassy or consulate. For other combinations, confirm with your embassy or consulate and municipality separately rather than copying another family’s case. Birth registration, status of residence, and passport are three separate tracks with different offices and deadlines.',
              'Handbook languages, subsidy amounts, appointments, and document requirements vary by municipality. This article is general information; confirm amounts, deadlines, and documents against the latest guidance from your municipality, immigration, and embassy or consulate.',
            ],
            bullets: ['Confirm nationality and passport with embassy/consulate and municipality', 'Registration, status of residence, and passport are separate tracks', 'Check municipal differences item by item'],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'To miss no deadline, the husband handles these four things.',
            ],
            bullets: [
              'Check for and receive a foreign-language Maternal and Child Health Handbook at the notification office',
              'Calendar birth registration (14 days including birth day) and child allowance (15 days from the day after birth)',
              'Prepare status-of-residence application documents within 30 days of birth for foreign-national babies',
              'Confirm nationality and passport procedures with the embassy or consulate and list required documents',
            ],
          },
        ],
        sources: ['Children and Families Agency', 'Ministry of Justice', 'Immigration Services Agency', 'Ministry of Health, Labour and Welfare'],
      },
    },
  },
  {
    slug: 'weaning-when-to-start',
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-27',
    relatedTopics: ['weaning-food', 'vaccination-schedule'],
    locales: {
      ja: {
        title: '離乳食はいつから？開始サインと月齢別の進め方｜夫がやること',
        description:
          '離乳食の作り置きと記録は、夫が担当します。離乳食は生後5〜6か月頃の開始サインを見て始めます。固さと回数、避ける食材、食べないときの見直し方をまとめました。',
        keywords: ['離乳食 いつから', '離乳食 開始 サイン', '離乳食 月齢別'],
        sections: [
          {
            heading: '開始の目安は月齢だけでなく、食べる準備',
            paragraphs: [
              '離乳食は生後5〜6か月頃、首がすわり支えると座れる、食べ物に興味を示す、スプーンを口に入れても押し出さない頃が開始の目安です。最初はなめらかなつぶしがゆを小さじ1から、機嫌のよい午前中に1日1回で始めます。',
              '新しい食材は1日1種類を少量ずつ試します。体調の悪い日は無理に進めず、食べた量と様子を記録しておくと、後の相談で伝えやすくなります。',
            ],
            bullets: ['5〜6か月頃の開始サインを確認する', '最初はなめらかなペーストを少量から', '新しい食材は1日1種類を少量ずつ'],
          },
          {
            heading: 'アレルギーを心配して開始を遅らせない、卵の進め方',
            paragraphs: [
              '食物アレルギーを心配して離乳食の開始を遅らせても、予防効果の科学的根拠はありません。卵はおかゆや野菜、豆腐などに慣れたら、固ゆでした卵黄をごく少量から始め、慣れたら全卵へ進めます。',
              '湿疹やアトピー性皮膚炎がある場合は、始める前に小児科へ相談して進め方を決めましょう。新しい食材は体調のよい平日の午前中に少量を試し、食後2時間ほど様子を見て記録します。じんましん、嘔吐、呼吸の苦しさなどが出たら受診し、重い症状は迷わず119番へ連絡してください。',
            ],
          },
          {
            heading: '月齢別の固さと回数',
            paragraphs: [
              '5〜6か月はなめらかなペースト状を1日1回、7〜8か月は舌でつぶせる固さを1日2回が目安です。9〜11か月は歯ぐきでつぶせる固さを1日3回、12〜18か月は歯ぐきでかめる固さへ、食べ方を見ながら進めます。',
              '月齢は目安で、進み方は個人差があります。食べ方と体調に合わせて、無理に段階を上げないことが大切です。',
            ],
          },
          {
            heading: '避ける食材と味付け',
            paragraphs: [
              'はちみつはボツリヌス症予防のため1歳未満に与えません。ミニトマトやぶどうなど丸い食材は切って、のどに詰まらせない形にします。',
              '塩分・糖分の多い味付けや刺激の強いものは避け、大人の食事からの取り分けは味付け前にします。',
            ],
          },
          {
            heading: '食べない・進まないときの見直し方',
            paragraphs: [
              '食べる量には日ごとの波があり、月齢の目安量に届かない日があっても直ちに問題とは限りません。固さが合っていない、量が多すぎる、眠い・空腹でない時間帯など、条件を一つずつ変えて試します。無理に食べさせたり食事を叱る場にしたりすると食べる意欲が下がるため、短時間で切り上げましょう。',
              '母乳・ミルクの量と離乳食のバランスは月齢で変わります。体重が増えない、飲み込みにくい、むせが多い、発達の遅れが心配な場合は、小児科や自治体の相談窓口へ相談してください。自治体の離乳食教室や栄養相談では実物を見ながら相談できます。開催と申込は自治体により異なります。',
            ],
          },
          {
            heading: '健診で進み具合を確認する',
            paragraphs: [
              '乳児健診（名称と時期は自治体により異なる）では、お座りの安定や離乳食の進み具合を確認し、量・固さ・進め方や授乳・ミルクとのバランスを相談できます。受診票の有無や費用は自治体により異なります。案内を確認して予約しましょう。',
              '体重の増え方は健診で確認します。できないことだけでなく、普段できる様子や食べた食材と反応の記録を伝えると、判断しやすくなります。',
            ],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '5〜6か月頃から始める離乳食を、夫が次の4つを担当します。',
            ],
            bullets: [
              '週末に1週間分を作り、1回分ずつ冷凍容器に入れて食材名と日付を書く',
              '新しい食材は体調のよい平日の午前中に少量試し、反応を記録する',
              '月齢別の食材リストを作って買い物し、1歳まではちみつを与えない',
              '症状が出たら写真を撮り、食材と量をメモして小児科へ電話する',
            ],
          },
        ],
        sources: ['こども家庭庁', '厚生労働省'],
      },
      zh: {
        title: '日本辅食什么时候开始：5–6个月的信号与按月龄怎么加｜丈夫负责的部分',
        description:
          '辅食备餐和记录由丈夫负责。辅食从出生后5～6个月左右的开始信号看起。软硬和次数、要避开的食材，还有宝宝不愿吃时怎么调整。',
        keywords: ['辅食什么时候开始', '辅食开始信号', '辅食按月龄'],
        sections: [
          {
            heading: '什么时候开始，不只看月龄，也看宝宝准备好没有',
            paragraphs: [
              '辅食从出生后5～6个月左右开始：脖子稳、扶着能坐、对食物感兴趣、勺子放进嘴里不往外推，是开始的信号。先从顺滑的糊状粥小勺1勺开始，选宝宝心情好的上午，每天1次。',
              '新食材每天试1种、少量。身体不舒服的日子不要硬推进，把吃了多少、反应怎么样记下来，之后咨询时好说明。',
            ],
            bullets: ['确认5～6个月左右的开始信号', '先从顺滑糊状、少量开始', '新食材每天1种、少量试'],
          },
          {
            heading: '不要因为怕过敏推迟开始，鸡蛋怎么加',
            paragraphs: [
              '因为担心食物过敏就推迟辅食开始，没有能预防过敏的科学依据。鸡蛋等宝宝习惯了粥、蔬菜、豆腐之后，先从煮熟的蛋黄极少量开始，习惯了再过渡到全蛋。',
              '有湿疹或特应性皮炎时，开始前先咨询儿科，定好怎么推进。新食材选身体好的平日上午少量试，吃完观察约2小时并记录。出现荨麻疹、呕吐、呼吸费劲要去看医生，症状重时马上打119。',
            ],
          },
          {
            heading: '按月龄的软硬和次数',
            paragraphs: [
              '5～6个月是顺滑糊状、每天1次；7～8个月是舌头能压碎的软硬、每天2次左右。9～11个月是牙龈能压碎的软硬、每天3次；12～18个月慢慢过渡到牙龈能嚼的软硬，看宝宝怎么吃再推进。',
              '月龄只是参考，每个宝宝进度不一样。按吃法和身体状况来，不要硬往上跳阶段。',
            ],
          },
          {
            heading: '要避开的食材和调味',
            paragraphs: [
              '1岁前不要给蜂蜜，是为了预防肉毒杆菌中毒。小番茄、葡萄等圆形的食材要切开，免得噎住。',
              '盐分、糖分多的调味和刺激强的食物避开；从大人饭菜里分出来给宝宝，要在调味之前分。',
            ],
          },
          {
            heading: '宝宝不愿吃、推进不顺时怎么调整',
            paragraphs: [
              '吃多少每天有波动，某天没达到月龄参考量，不一定马上就是问题。软硬不合适、量太多、时间正好困了或不饿——条件一样一样换着试。硬喂、把吃饭变成挨骂的场合，会降低宝宝吃饭的意愿，短时间吃完就收。',
              '母乳、奶粉的量和辅食的平衡随月龄变化。体重不长、吞咽困难、经常呛、担心发育慢时，咨询儿科或你住的市/区的咨询窗口。市/区的辅食教室和营养咨询能看着实物问，举办和报名各市/区不一样。',
            ],
          },
          {
            heading: '在宝宝体检时确认推进情况',
            paragraphs: [
              '婴儿体检（名称和时期各市/区不一样）会确认坐得稳不稳、辅食推进到哪一步，也能咨询量、软硬、推进方法，还有和母乳、奶粉的平衡。有没有体检券、费用多少，各市/区不一样，看通知预约。',
              '体重长得怎么样在体检时确认。除了做不到的事，也把平时能做到的样子、吃过的食材和反应记录告诉医生，更容易判断。',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '5～6个月左右开始的辅食，丈夫负责下面4件事。',
            ],
            bullets: [
              '周末做一周的量，按一餐份装进冷冻盒写食材名日期',
              '新食材在身体好的平日上午少量试，记录反应',
              '做按月龄食材清单采购，1岁前不给蜂蜜',
              '出现症状拍照，记下食材量给儿科打电话',
            ],
          },
        ],
        sources: ['儿童家庭厅', '厚生劳动省'],
      },
      en: {
        title: 'When to start complementary foods in Japan: signs at 5-6 months and texture by age — what the husband handles',
        description:
          'The husband handles weaning batch cooking and records. Start complementary foods around 5–6 months when readiness signs appear: texture by age, foods to avoid, and what to do during refusal phases.',
        keywords: ['weaning food Japan', 'when to start weaning', 'baby food texture by month'],
        sections: [
          {
            heading: 'Readiness signs matter as much as age',
            paragraphs: [
              'Complementary foods (solids) start around 5-6 months: head steady, sits with support, shows interest in food, and does not push the spoon out. Start with a teaspoon of smooth mashed rice porridge, once a day in the morning when the baby is in a good mood.',
              'Try new foods one kind per day in small amounts. On unwell days, do not push ahead; recording amounts eaten and reactions makes later consultation easier.',
            ],
            bullets: ['Check readiness signs around 5-6 months', 'Start with a small amount of smooth puree', 'New foods: one kind a day, small amounts'],
          },
          {
            heading: 'Do not delay for allergy fears; how to introduce egg',
            paragraphs: [
              'Delaying complementary foods to prevent food allergy is not supported by evidence. Once the baby is used to porridge, vegetables, and tofu, start egg with a very small amount of hard-boiled yolk, moving to whole egg as tolerated.',
              'If the baby has eczema or atopic dermatitis, consult a pediatrician before starting and agree on the approach. Try new foods in small amounts on a weekday morning when the baby is well, watch for about two hours after eating, and record reactions. Seek care for hives, vomiting, or labored breathing, and call 119 without hesitation for severe symptoms.',
            ],
          },
          {
            heading: 'Texture and frequency by month',
            paragraphs: [
              'At 5-6 months, smooth puree once a day as a guide; at 7–8 months, a texture soft enough to mash with the tongue, twice a day. At 9–11 months, a texture soft enough to mash with the gums, three times a day; at 12–18 months, toward a texture soft enough to chew with the gums, watching how the baby eats.',
              'Age is a guide and pace varies. Match texture and condition, and do not force the next stage.',
            ],
          },
          {
            heading: 'Foods and seasoning to avoid',
            paragraphs: [
              'No honey under 12 months, to prevent botulism. Cut round foods such as cherry tomatoes and grapes so they cannot block the throat.',
              'Avoid salty, sugary, or strongly stimulating seasoning. When sharing adult food, set the baby portion aside before seasoning.',
            ],
          },
          {
            heading: 'When the baby will not eat or progress stalls',
            paragraphs: [
              'Amounts vary day to day, and a day below the age guide is not immediately a problem. Change one condition at a time: texture, amount, or timing when sleepy or not hungry. Forcing food or turning meals into scolding lowers willingness to eat, so keep meals short.',
              'The balance between breast milk or formula and solids changes with age. Consult a pediatrician or municipal consultation desk if weight is not increasing, swallowing is difficult, choking is frequent, or development is a concern. Municipal weaning classes and nutrition consultations let you ask while looking at real food; schedules and sign-up vary by municipality.',
            ],
          },
          {
            heading: 'Check progress at health checkups',
            paragraphs: [
              'The infant checkup (the name and timing vary by municipality) reviews sitting stability and weaning progress, and you can ask about amounts, texture, pacing, and the balance with breast milk or formula. Vouchers and fees vary by municipality, so check the notice and book.',
              'Weight gain is checked there too. Sharing what the baby usually can do, plus records of foods tried and reactions, makes assessment easier than reporting only what is not yet possible.',
            ],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'For complementary foods starting around 5-6 months, the husband handles these four things.',
            ],
            bullets: [
              'Batch-cook a week’s worth on weekends, freeze in single portions, and label food and date',
              'Try new foods in small amounts on healthy weekday mornings and record reactions',
              'Make age-based food lists, do the shopping, and give no honey before age 1',
              'If symptoms appear, photograph them, note food and amount, and call the pediatrician',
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
    updatedAt: '2026-12-27',
    relatedTopics: ['vaccination-schedule', 'danger-signs'],
    locales: {
      ja: {
        title: '予防接種は生後2か月から：期限のあるワクチンと遅れたとき｜夫がやること',
        description:
          '予防接種の予約と記録は、夫が担当します。定期接種は生後2か月から始まります。ロタウイルス初回の期限、副反応の受診目安、遅れた場合の再開方法をまとめました。',
        keywords: ['予防接種 スケジュール', 'ロタウイルス 期限', '予防接種 遅れた'],
        sections: [
          {
            heading: '期限のある接種から予約する',
            paragraphs: [
              '生後2か月から五種混合、肺炎球菌、B型肝炎、ロタウイルスなどの定期接種が始まります。ロタウイルスワクチンの初回の標準的な接種期間は生後14週6日までです。過ぎた場合は定期接種の対象外になり、出生15週0日以降の初回は医師に相談してください。期限のあるものから優先して予約します。',
              'その後の目安として、BCGは生後5〜8か月が標準、MRと水痘は1歳からです。おたふくかぜ・インフルエンザ（6か月〜）は任意接種です。',
            ],
            bullets: ['生後2か月から定期接種が始まる', 'ロタウイルス初回は生後14週6日まで', 'BCGは生後5〜8か月、MR・水痘は1歳から'],
          },
          {
            heading: '予約と持ち物、かかりつけ小児科',
            paragraphs: [
              '自治体から届く接種券と予診票、母子健康手帳を持参します。費用と予約方法は自治体と医療機関で確認します。',
              '普段の受診先として、自宅から通いやすく予防接種や乳児健診の予約が取りやすい小児科を候補にしましょう。診療時間やWeb予約の可否を確認し、夜間・休日の#8000（こども医療電話相談）や自治体の救急案内も共有しておくと安心です。',
            ],
          },
          {
            heading: '同時接種は医師の判断で',
            paragraphs: [
              '同時接種は、必要な接種を適切な時期に進めやすく、通院回数を減らせます。組み合わせは接種歴と体調を見て医師が判断します。受けたい組み合わせがある場合は、予約時や接種時に相談してください。',
            ],
          },
          {
            heading: '副反応と受診の目安',
            paragraphs: [
              '接種部位の赤み・腫れ・しこりや発熱は副反応として起こり得ます。出やすい時期と続く期間はワクチンにより異なります。元気で水分がとれ、接種時に説明された経過の範囲なら様子を見られます。解熱薬は年齢と処方時の指示に従います。',
              'ぐったりする、けいれん、発熱が続く、強い発疹、腫れが広がる場合は受診します。生後間もない発熱は、接種後でも速やかに相談・受診してください。生後3か月未満・38℃は全国一律の公式基準としては確認できていないため、#8000か小児科の案内に従ってください。接種後の発熱とは限りません。呼吸が苦しい、顔色が悪い、意識がおかしい場合は119番へ連絡します。接種後すぐの重いアレルギー反応に備え、接種後は説明された時間、医療機関の近くで様子を見ましょう。',
            ],
          },
          {
            heading: '遅れたときは続きから再開できる',
            paragraphs: [
              '接種が遅れても、すでに受けた分は有効で続きから再開できます。最初からやり直しにはなりません。',
              'ただしワクチンごとに接種できる年齢の上限や、公費で受けられる期間が決まっているものがあります。母子健康手帳を持って、早めに小児科・自治体へ相談してください。ロタウイルス初回のように、標準的な接種期間を過ぎると定期接種の対象外になるものから優先します。',
            ],
          },
          {
            heading: '接種券をなくした・引っ越したとき、記録の確認',
            paragraphs: [
              '接種券・予診票をなくしたら、交付した自治体の窓口へ再交付を相談します。扱いは自治体により異なります。引っ越しの場合は転入先の自治体で接種券の交換が必要か確認し、接種記録は母子健康手帳で引き継ぎます。',
              '乳児健診のときにも、母子健康手帳で打ち忘れがないか一緒に確認しましょう。乳児健診（名称と時期は自治体により異なる）ではBCGなど、1歳6か月児健診ではMR・水痘などの接種状況を確認できます。',
            ],
          },
          {
            heading: '夫の担当チェックリスト',
            paragraphs: [
              '生後2か月から始まる定期接種を、夫が次の4つで管理します。',
            ],
            bullets: [
              '接種スケジュール表を作り、接種券の期限と予約日をカレンダーに入れる',
              '小児科へ予約し、接種券・予診票・母子健康手帳・医療証を前日にそろえる',
              '接種後は体温と機嫌を24時間記録し、生後間もない発熱は速やかに相談・受診する。生後3か月未満・38℃は全国一律の公式基準としては確認できていないため、#8000か小児科の案内に従ってください',
              '遅れた場合は母子健康手帳を持って再予約し、次回接種日をその場で入れる',
            ],
          },
        ],
        sources: ['厚生労働省', '日本小児科学会'],
      },
      zh: {
        title: '日本疫苗从出生后2个月开始：有期限的疫苗与晚打了怎么办｜丈夫负责的部分',
        description:
          '疫苗接种预约和记录由丈夫负责。定期疫苗从出生后2个月开始。轮状病毒第一剂的期限、副反应什么时候去看医生，还有晚打了怎么接着打。',
        keywords: ['日本疫苗时间表', '轮状病毒期限', '疫苗延误'],
        sections: [
          {
            heading: '先预约有期限的疫苗',
            paragraphs: [
              '出生后2个月起开始打五联、肺炎球菌、乙肝、轮状病毒等定期疫苗。轮状病毒第一剂的标准接种期最晚到出生后14周6天（含当天）。过了这个期限就不属于定期接种，出生15周0天以后的第一剂要问医生。要最优先预约。',
              '之后的参考：卡介苗（BCG）标准在出生后5～8个月，麻疹风疹（MR）和水痘从1岁开始。腮腺炎、流感（6个月起）是自愿接种（任意接種）。',
            ],
            bullets: ['定期疫苗从出生后2个月开始', '轮状病毒第一剂最晚出生后14周6天（含当天）', '卡介苗5～8个月，MR、水痘从1岁开始'],
          },
          {
            heading: '预约、要带的东西，还有常去的儿科',
            paragraphs: [
              '带上你住的市/区寄来的接种券、预诊票（予診票）和母子健康手册。费用和怎么预约，向你住的市/区和医院问清。',
              '平时看病的儿科，选离家方便、疫苗和宝宝体检好预约的。确认诊疗时间、能不能网上预约；夜里和休息日的#8000（儿童医疗电话咨询）和市/区的急救指引也先共享好，更安心。',
            ],
          },
          {
            heading: '同时接种由医生判断',
            paragraphs: [
              '同时接种能让需要的疫苗在合适的时间推进，也减少跑医院的次数。怎么组合，医生看接种记录和身体状况判断。想同时打某几种，预约或接种时咨询。',
            ],
          },
          {
            heading: '副反应和什么时候去看医生',
            paragraphs: [
              '打针的地方发红、肿胀、硬结或发烧，可能是副反应。什么时候容易出现、持续多久，看疫苗不同。精神好、能喝水，也在接种时说的正常范围里，可以先观察。退烧药按年龄和开药时的指示用。',
              '没精神、抽搐、一直发烧、出很重的疹子、肿胀扩大时，要去看医生。刚出生不久发烧，就算刚打完疫苗也要尽快咨询或去看医生，不一定是疫苗引起的发烧。未满3个月、38℃不是全国统一标准，按#8000或儿科的说明来。呼吸费劲、脸色差、意识不对时，打119。为防接种后马上出现严重过敏，接种后按说明的时间，在医院附近观察。',
            ],
          },
          {
            heading: '晚打了，接着往下打就行',
            paragraphs: [
              '晚打了，已经打的剂次还有效，接着往下打就行，不用从头再来。',
              '但每种疫苗有能打的年龄上限和公费期间。带上母子健康手册，尽早问儿科和你住的市/区。像轮状病毒第一剂这样，过了标准接种期就不属于定期接种的，先打。',
            ],
          },
          {
            heading: '接种券丢了、搬家了，还有记录确认',
            paragraphs: [
              '接种券、预诊票丢了，向发券的市/区窗口问补发，做法各市/区不一样。搬家时确认新住处的市/区要不要换接种券，接种记录靠母子健康手册交接。',
              '宝宝体检时也一起用母子健康手册确认有没有漏打：婴儿体检（名称和时期各市/区不一样）确认卡介苗等，1岁6个月体检确认MR、水痘等接种情况。',
            ],
          },
          {
            heading: '丈夫负责清单',
            paragraphs: [
              '出生后2个月开始的定期接种，丈夫用下面4件事管理。',
            ],
            bullets: [
              '做接种日程表，把接种券期限和预约日记进日历',
              '向儿科预约，前一天备齐接种券、预诊票（予診票）、母子健康手册、医疗证',
              '接种后24小时记录体温精神状态，刚出生不久发烧迅速咨询就诊。未满3个月、38℃不是全国统一标准，按#8000或儿科的说明来',
              '晚了带母子健康手册重新预约，当场约好下次接种日',
            ],
          },
        ],
        sources: ['厚生劳动省', '日本小儿科学会'],
      },
      en: {
        title: 'Vaccines in Japan from 2 months: deadline shots and what to do if delayed — what the husband handles',
        description:
          'The husband handles vaccination bookings and records. Routine shots start at 2 months: the first rotavirus deadline, side-effect care, and restarting after a delay.',
        keywords: ['Japan vaccine schedule', 'rotavirus deadline', 'missed vaccination Japan'],
        sections: [
          {
            heading: 'Book vaccines with deadlines first',
            paragraphs: [
              'Routine shots from 2 months include the five-in-one vaccine, pneumococcal vaccine, hepatitis B, and rotavirus. Have the first rotavirus dose given by 14 weeks 6 days, the standard period. After that it is outside the routine schedule; ask a doctor about a first dose from 15 weeks 0 days. Book it first.',
              'Later guides: BCG is standard at 5–8 months, and MR and varicella start at age 1. Mumps and influenza (from 6 months) are voluntary vaccinations.',
            ],
            bullets: ['Routine shots start at 2 months', 'First rotavirus dose by 14 weeks 6 days', 'BCG at 5–8 months; MR and varicella from age 1'],
          },
          {
            heading: 'Booking, what to bring, and a regular pediatrician',
            paragraphs: [
              'Bring the vouchers and pre-vaccination forms from your municipality and the Maternal and Child Health Handbook. Check fees and booking with the municipality and clinic.',
              'For regular care, shortlist a pediatrician who is easy to reach and easy to book for vaccinations and infant checkups. Check hours and online booking, and share the night/holiday #8000 children\u2019s medical phone consultation and municipal emergency guidance in advance.',
            ],
          },
          {
            heading: 'Combined vaccination is the doctor\u2019s call',
            paragraphs: [
              'Combined vaccination keeps needed shots on schedule and reduces visits. The combination is decided by the doctor based on vaccination history and condition. If you want a particular combination, ask when booking or at the visit.',
            ],
          },
          {
            heading: 'Side effects and when to seek care',
            paragraphs: [
              'Redness, swelling, lumps at the injection site, and fever can occur as side effects; timing and duration differ by vaccine. If the baby is well, drinking, and within the course explained at vaccination, you can watch and wait. Use fever medicine according to age and the instructions given when prescribed.',
              'Seek care for lethargy, convulsions, persistent fever, a strong rash, or spreading swelling. A fever in a very young baby needs prompt consultation even after vaccination. Under 3 months and 38°C are not a nationwide official cutoff; follow #8000 or your pediatrician. It is not necessarily caused by the shot. Call 119 for labored breathing, poor color, or altered consciousness. In case of a severe allergic reaction soon after vaccination, stay near the clinic for the time explained.',
            ],
          },
          {
            heading: 'Delays resume where you left off',
            paragraphs: [
              'If delayed, doses already given remain valid and the series resumes from there. You do not start over.',
              'But each vaccine has age limits and publicly funded periods. Consult your pediatrician or municipality early with the Maternal and Child Health Handbook, prioritizing shots that leave the routine schedule after a deadline, such as the first rotavirus dose.',
            ],
          },
          {
            heading: 'Lost vouchers, moving, and checking records',
            paragraphs: [
              'If vouchers or forms are lost, ask the issuing municipality about reissue; handling varies. When moving, check whether the new municipality requires voucher exchange; vaccination records carry over in the Maternal and Child Health Handbook.',
              'At infant checkups, check the Maternal and Child Health Handbook together for missed shots: BCG and others at the infant checkup (the name and timing vary by municipality), MR and varicella at the 18-month checkup.',
            ],
          },
          {
            heading: 'Husband\'s checklist',
            paragraphs: [
              'For routine vaccinations from 2 months, the husband manages these four things.',
            ],
            bullets: [
              'Make a schedule chart and calendar voucher deadlines and appointments',
              'Book the pediatrician and gather vouchers, questionnaires, Maternal and Child Health Handbook, and medical card the day before',
              'Record temperature and mood for 24 hours after; a fever in a very young baby means prompt consultation. Under 3 months and 38°C are not a nationwide official cutoff; follow #8000 or your pediatrician',
              'If delayed, rebook with the Maternal and Child Health Handbook and set the next date on the spot',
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
