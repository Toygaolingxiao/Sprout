import type { Locale } from '@/lib/i18n';

export interface PageIllustration {
  src: string;
  alt: Record<Locale, string>;
}

const ill = (name: string, ja: string, zh: string, en: string): PageIllustration => ({
  src: `/illustrations/${name}.jpg`,
  alt: { ja, zh, en },
});

/** Topic header illustrations (journal style, generated to match journal-hero). */
export const TOPIC_ILLUSTRATIONS: Record<string, PageIllustration> = {
  'danger-signs': ill('topic-danger-signs',
    '月明かりの窓辺で、小さな芽をそっと包む両手のイラスト',
    '月光窗边，双手轻轻护着一株小芽的插图',
    'Illustration of hands gently cupping a small sprout by a moonlit window'),
  'procedures-money': ill('topic-procedures-money',
    '書類と封筒、電卓と小銭が並ぶ机のイラスト',
    '桌上摆着文件、信封、计算器和硬币的插图',
    'Illustration of documents, an envelope, a calculator and coins on a desk'),
  shopping: ill('topic-shopping',
    '籐かごに畳まれた小さなベビー服と靴下のイラスト',
    '藤篮里叠放着小衣服和小袜子的插图',
    'Illustration of folded baby clothes and socks in a woven basket'),
  'early-pregnancy-symptoms': ill('topic-early-pregnancy-symptoms',
    '朝の窓辺に温かいお茶と毛布、手帳が置かれたイラスト',
    '清晨窗边放着热茶、毛毯和记录本的插图',
    'Illustration of warm tea, a blanket and a journal by a morning window'),
  'morning-sickness': ill('topic-morning-sickness',
    '生姜湯とレモン、クラッカーが窓辺に置かれたイラスト',
    '窗边放着姜茶、柠檬和苏打饼干的插图',
    'Illustration of ginger tea, lemon and crackers by a window'),
  'maternal-health-handbook': ill('topic-maternal-health-handbook',
    '母子健康手帳と受診票、ドライフラワーのイラスト',
    '母子健康手册、产检补助券（受診票）和干花的插图',
    'Illustration of a Maternal and Child Health Handbook, checkup tickets and dried flowers'),
  'hospital-bag': ill('topic-hospital-bag',
    '入院バッグに畳んだ服や水筒を詰めたイラスト',
    '入院包里装着叠好的衣服和水壶的插图',
    'Illustration of a hospital bag packed with folded clothes and a water bottle'),
  'painless-delivery': ill('topic-painless-delivery',
    '花瓶と整えたベッドのある、静かな病室のイラスト',
    '安静的病房里有花瓶和整好的床铺的插图',
    'Illustration of a calm hospital room with flowers and a neatly made bed'),
  'parental-leave': ill('topic-parental-leave',
    '二つのマグカップとベビーブランケット、カレンダーのイラスト',
    '两个马克杯、宝宝毯和日历的插图',
    'Illustration of two mugs, a baby blanket and a wall calendar'),
  'childbirth-cost': ill('topic-childbirth-cost',
    '貯金箱と封筒、小銭とドライフラワーのイラスト',
    '存钱罐、信封、硬币和干花的插图',
    'Illustration of a piggy bank, an envelope, coins and dried flowers'),
  'nursery-application': ill('topic-nursery-application',
    '木の棚の前に小さなリュックと靴が並ぶイラスト',
    '木格柜前摆着小书包和小鞋子的插图',
    'Illustration of a tiny backpack and shoes by wooden cubbies'),
  'nursery-application-timing': ill('topic-nursery-application-timing',
    '秋の葉とカレンダー、小さな時計とリュックのイラスト',
    '秋叶、日历、小钟和小书包的插图',
    'Illustration of autumn leaves, a calendar, a small clock and a backpack'),
  'postpartum-deadlines': ill('topic-postpartum-deadlines',
    '丸印のついたカレンダーと印鑑、封筒のイラスト',
    '圈出日期的日历、印章和信封的插图',
    'Illustration of a calendar with circled dates, stamps and an envelope'),
  'satogaeri-delivery': ill('topic-satogaeri-delivery',
    '列車の窓から見える田園と山、座席の荷物のイラスト',
    '火车窗外是田野和山，座位上放着行李的插图',
    'Illustration of countryside and mountains from a train window, with luggage on the seat'),
  'foreign-residents-japan': ill('topic-foreign-residents-japan',
    'パスポートと地図、桜の枝のイラスト',
    '护照、地图和樱花枝的插图',
    'Illustration of a passport, a map and a cherry blossom branch'),
  'vaccination-schedule': ill('topic-vaccination-schedule',
    '開いた手帳に丸いシールと星印の絆創膏が並ぶイラスト',
    '打开的记录本上摆着圆形贴纸和带星星的创可贴的插图',
    'Illustration of round stickers and star bandages on an open journal'),
  'trying-to-conceive': ill('topic-trying-to-conceive',
    '朝日に照らされる鉢植えの芽とじょうろのイラスト',
    '晨光里盆栽小芽和浇水壶的插图',
    'Illustration of a sprouting seed in a pot with a watering can in morning light'),
  'weaning-food': ill('topic-weaning-food',
    'おかゆと野菜の小さな器と木のスプーンのイラスト',
    '小碗粥、蔬菜泥和木勺的插图',
    'Illustration of small bowls of porridge and mashed vegetables with a wooden spoon'),
  'omutsu-teikibin-tokyo': ill('topic-omutsu-teikibin-tokyo',
    '玄関先に積まれた包みと配達箱、スリッパのイラスト',
    '门口堆着包裹和配送箱，旁边放着拖鞋的插图',
    'Illustration of stacked wrapped packages and a delivery box with slippers at a doorstep'),
  'preterm-follow-up': ill('topic-preterm-follow-up',
    '温かいランプのそばの小さな毛糸の靴下と帽子のイラスト',
    '暖灯旁小小的毛线袜和帽子的插图',
    'Illustration of tiny knitted socks and a hat beside a warm lamp'),
  'pediatric-chronic-disease': ill('topic-pediatric-chronic-disease',
    'ぬいぐるみと絵本のある小児科待合室のイラスト',
    '有毛绒玩具和绘本的儿科候诊角的插图',
    'Illustration of a gentle pediatric waiting corner with plush toys and picture books'),
};

export const ARTICLE_ILLUSTRATIONS: Record<string, PageIllustration> = {
  'postpartum-three-deadlines': ill('article-postpartum-three-deadlines',
    '新生児のブランケットと丸印のカレンダーのイラスト',
    '新生儿毯子和圈出日期的日历的插图',
    'Illustration of a newborn blanket and a calendar with circled dates'),
  'handbook-chinese-edition-jiandang': ill('article-handbook-chinese-edition-jiandang',
    '色違いの母子健康手帳が二冊並ぶイラスト',
    '两本不同颜色的母子健康手册并排的插图',
    'Illustration of two Maternal and Child Health Handbooks side by side'),
  'childbirth-500k-enough': ill('article-childbirth-500k-enough',
    '封筒と電卓、観葉植物のイラスト',
    '信封、计算器和绿植的插图',
    'Illustration of an envelope, a calculator and a house plant'),
  'tangshai-dapaiji-japan-checks': ill('article-tangshai-dapaiji-japan-checks',
    '手帳に貼られたエコー写真とドライフラワーのイラスト',
    '贴在记录本上的超声照片和干花的插图',
    'Illustration of an ultrasound photo taped into a journal with dried flowers'),
  'hospital-bag-three-bags': ill('article-hospital-bag-three-bags',
    '窓辺に三つのバッグが並ぶイラスト',
    '窗边并排三个包的插图',
    'Illustration of three packed bags in a row by a window'),
  'foreign-residents-procedures-japan': ill('article-foreign-residents-procedures-japan',
    '書類とパスポート、桜のある市役所のイラスト',
    '文件、护照和樱花下的市役所的插图',
    'Illustration of documents, a passport and a city hall with cherry blossoms'),
  'weaning-when-to-start': ill('article-weaning-when-to-start',
    'ベビーチェアと小さな器、野菜のイラスト',
    '宝宝餐椅、小碗和蔬菜的插图',
    'Illustration of a baby high chair with a small bowl and vegetables'),
  'vaccines-from-two-months': ill('article-vaccines-from-two-months',
    '星シールの母子健康手帳と小さな毛糸帽子のイラスト',
    '贴星星贴纸的母子健康手册和小毛线帽的插图',
    'Illustration of a Maternal and Child Health Handbook with star stickers and a tiny knitted hat'),
};

export const STAGE_ILLUSTRATIONS: Record<string, PageIllustration> = {
  prenatal_care: TOPIC_ILLUSTRATIONS['trying-to-conceive'],
  pregnancy: ill('stage-pregnancy',
    '花瓶の中で育つ芽と手帳、ドライフラワーのイラスト',
    '玻璃瓶里生长的小芽、记录本和干花的插图',
    'Illustration of a growing sprout in a vase beside a journal and dried flowers'),
  postpartum: ill('stage-postpartum',
    '新生児のブランケットと温かいお茶、ランプのイラスト',
    '新生儿毯子、热茶和台灯的插图',
    'Illustration of a newborn blanket, warm tea and a soft lamp'),
  childcare: ill('stage-childcare',
    '積み木と絵本、鉢植えの芽のイラスト',
    '积木、绘本和盆栽小芽的插图',
    'Illustration of wooden toy blocks, a picture book and a potted sprout'),
};

export function monthIllustration(slug: string): PageIllustration {
  if (slug === 'postpartum-1') return STAGE_ILLUSTRATIONS.postpartum;
  const n = Number(slug.replace('pregnancy-', ''));
  if (n <= 4) {
    return ill('month-early',
      '小さな鉢の芽とカレンダーのイラスト',
      '小盆里两片叶子的小芽和日历的插图',
      'Illustration of a tiny sprout in a pot beside a calendar page');
  }
  if (n >= 8) {
    return ill('month-late',
      '窓の満月とバラ、畳んだベビーブランケットのイラスト',
      '窗外满月、玫瑰和叠好的宝宝毯的插图',
      'Illustration of a full moon and rose through a window with a folded baby blanket');
  }
  return STAGE_ILLUSTRATIONS.pregnancy;
}

export const EMPTY_DONE_ILLUSTRATION = ill('empty-all-done',
  'チェックのついた手帳ページと花びらのイラスト',
  '勾满的记录本页和花瓣的插图',
  'Illustration of a completed checklist page with flower petals');
export const EMPTY_SEARCH_ILLUSTRATION = ill('empty-search',
  '空白の手帳ページと虫眼鏡、小さな芽のイラスト',
  '空白记录本页、放大镜和小芽的插图',
  'Illustration of a magnifying glass over a blank journal page with a tiny sprout');
export const NOT_FOUND_ILLUSTRATION = ill('not-found',
  '分かれ道の道しるべと小さな芽のイラスト',
  '岔路口路标和小芽的插图',
  'Illustration of a small sprout beside a wooden signpost on a winding path');
export const MONTHS_INDEX_ILLUSTRATION = ill('index-months',
  '付箋タブの付いた開いた手帳、鉢植えの芽、編んだ靴下と木の箱のイラスト',
  '带标签页的打开记录本、盆栽小芽、毛线袜和木盒的插图',
  'Illustration of an open journal with index tabs, a potted sprout, knitted socks and a wooden box');
export const ARTICLES_INDEX_ILLUSTRATION = ill('index-articles',
  '開いた手帳の上に編んだ靴下と木のがらがら、リボンと万年筆、茶碗のイラスト',
  '打开的记录本上放着毛线袜和木拨浪鼓，旁边有丝带、钢笔和茶杯的插图',
  'Illustration of knitted socks and a wooden rattle on an open journal, with a ribbon, fountain pen and tea cup');
export const SETTINGS_ILLUSTRATION = ill('page-settings',
  '開いた手帳と万年筆、鉢植えの芽のイラスト',
  '打开的记录本、钢笔和盆栽小芽的插图',
  'Illustration of an open journal, a fountain pen and a potted sprout');
export const SNAPSHOT_ILLUSTRATION = ill('page-snapshot',
  '並んだ二冊の手帳と鉢植えの芽のイラスト',
  '并排两本记录本和盆栽小芽的插图',
  'Illustration of two journals side by side with a potted sprout');
export const CHECKLISTS_INDEX_ILLUSTRATION = ill('journal-check',
  '手帳のチェックリスト。四角いチェック欄と植物の飾り',
  '记录本清单页，方框勾选与植物边饰',
  'A journal checklist page with square boxes and botanical borders');
export const MANUAL_ILLUSTRATION = SETTINGS_ILLUSTRATION;
