import type { Locale } from '@/lib/i18n/shared';

/**
 * Source attribution for checklist items whose tips do not already embed a
 * 出典 line (36 items carry one in their tips text). Only items backed by a
 * verifiable public source (ministries, agencies, academic societies, or
 * the reader's own municipality for locally-run schemes) are listed here;
 * shopping, lifestyle and celebration items intentionally have no source
 * line rather than an invented one. Coverage is reconciled by
 * scripts/verify-content.mjs.
 */
const ORGS = {
  mhlw: { ja: '厚生労働省', zh: '厚生劳动省', en: 'Ministry of Health, Labour and Welfare' },
  cfa: { ja: 'こども家庭庁', zh: '儿童家庭厅', en: 'Children and Families Agency' },
  jsog: { ja: '日本産科婦人科学会', zh: '日本妇产科学会', en: 'Japan Society of Obstetrics and Gynecology' },
  jaog: { ja: '日本産婦人科医会', zh: '日本妇产科医会', en: 'Japan Association of Obstetricians and Gynecologists' },
  jpa: { ja: '日本小児科学会', zh: '日本儿科学会', en: 'Japan Pediatric Society' },
  jds: { ja: '日本糖尿病学会', zh: '日本糖尿病学会', en: 'Japan Diabetes Society' },
  dental: { ja: '日本歯科医師会', zh: '日本牙科医师会', en: 'Japan Dental Association' },
  kyokai: { ja: '協会けんぽ', zh: '全国健康保险协会', en: 'Japan Health Insurance Association' },
  nta: { ja: '国税庁', zh: '国税厅', en: 'National Tax Agency' },
  caa: { ja: '消費者庁', zh: '消费者厅', en: 'Consumer Affairs Agency' },
  mlit: { ja: '国土交通省', zh: '国土交通省', en: 'Ministry of Land, Infrastructure, Transport and Tourism' },
  npa: { ja: '警察庁', zh: '警察厅', en: 'National Police Agency' },
  jrm: { ja: '日本生殖医学会', zh: '日本生殖医学会', en: 'Japan Society for Reproductive Medicine' },
  jua: { ja: '日本泌尿器科学会', zh: '日本泌尿器科学会', en: 'Japanese Urological Association' },
  jsn: { ja: '日本周産期メンタルヘルス学会', zh: '日本围产期心理健康学会', en: 'Japanese Society of Perinatal Mental Health' },
  fsc: { ja: '食品安全委員会', zh: '食品安全委员会', en: 'Food Safety Commission of Japan' },
  maff: { ja: '農林水産省', zh: '农林水产省', en: 'Ministry of Agriculture, Forestry and Fisheries' },
  municipal: { ja: 'お住まいの市区町村の案内', zh: '居住地市区町村的说明', en: 'your municipality’s guidance' },
  isa: { ja: '出入国在留管理庁', zh: '出入国在留管理厅', en: 'Immigration Services Agency of Japan' },
  embassy: { ja: '各国の大使館・領事館の案内', zh: '各国大使馆、领事馆的说明', en: 'your embassy’s or consulate’s guidance' },
  fluoride4: { ja: '日本口腔衛生学会・日本小児歯科学会・日本歯科保存学会・日本老年歯科医学会', zh: '日本口腔卫生学会、日本小儿齿科学会、日本齿科保存学会、日本老年齿科医学会', en: 'four Japanese dental societies (oral health, pediatric dentistry, conservative dentistry, gerodontology)' },
  fsa: { ja: '金融庁', zh: '金融厅', en: 'Financial Services Agency' },
  pmda: { ja: '医薬品医療機器総合機構（PMDA）添付文書', zh: '医药品医疗器械综合机构（PMDA）说明书', en: 'PMDA package inserts' },
} as const;

type OrgKey = keyof typeof ORGS;

const ITEM_SOURCES: Record<string, OrgKey[]> = {
  'prenatal_care-1': ['jsog', 'jrm'],
  'prenatal_care-2': ['mhlw'],
  'prenatal_care-3': ['cfa', 'municipal'],
  'prenatal_care-4': ['jua', 'jrm'],
  'prenatal_care-5': ['mhlw'],
  'prenatal_care-6': ['dental'],
  'prenatal_care-7': ['dental'],
  'prenatal_care-8': ['mhlw'],
  'prenatal_care-9': ['mhlw', 'jrm'],
  'prenatal_care-10': ['mhlw'],
  'prenatal_care-11': ['mhlw'],
  'prenatal_care-12': ['mhlw', 'municipal'],
  'prenatal_care-13': ['mhlw'],
  'prenatal_care-17': ['mhlw'],
  'prenatal_care-19': ['mhlw'],
  'prenatal_care-20': ['maff', 'mhlw'],
  'prenatal_care-22': ['mhlw'],
  'prenatal_care-23': ['mhlw'],
  'prenatal_care-25': ['jrm', 'jsog'],
  'prenatal_care-26': ['fsc', 'mhlw'],
  'prenatal_care-28': ['mhlw'],
  'prenatal_care-29': ['mhlw'],
  'pregnancy-1': ['cfa', 'municipal'],
  'pregnancy-3': ['mhlw'],
  'pregnancy-4': ['mhlw'],
  'pregnancy-5': ['cfa', 'mhlw'],
  'pregnancy-8': ['fsc', 'mhlw'],
  'pregnancy-10': ['jsog'],
  'pregnancy-11': ['cfa', 'municipal'],
  'pregnancy-12': ['dental', 'municipal'],
  'pregnancy-13': ['jsog', 'cfa'],
  'pregnancy-15': ['kyokai'],
  'pregnancy-16': ['mhlw'],
  'pregnancy-17': ['nta'],
  'pregnancy-21': ['municipal'],
  'pregnancy-25': ['jsog'],
  'pregnancy-27': ['mhlw', 'jsog'],
  'pregnancy-28': ['mhlw'],
  'pregnancy-29': ['mhlw'],
  'pregnancy-31': ['cfa'],
  'pregnancy-32': ['cfa', 'municipal'],
  'pregnancy-33': ['mhlw', 'jsog'],
  'pregnancy-35': ['jsog'],
  'pregnancy-38': ['jsog'],
  'pregnancy-42': ['jsog'],
  'pregnancy-43': ['jsog'],
  'pregnancy-54': ['mhlw'],
  'pregnancy-55': ['cfa', 'municipal'],
  'pregnancy-58': ['mlit', 'npa'],
  'pregnancy-61': ['jsog', 'jaog'],
  'pregnancy-62': ['jsog'],
  'pregnancy-63': ['jsog'],
  'pregnancy-64': ['jaog', 'jsog'],
  'pregnancy-65': ['jsog'],
  'pregnancy-66': ['mhlw'],
  'pregnancy-67': ['jsog'],
  'pregnancy-68': ['jsog', 'jds'],
  'pregnancy-69': ['jsog'],
  'pregnancy-70': ['mhlw'],
  'pregnancy-72': ['mhlw', 'cfa'],
  'pregnancy-73': ['cfa', 'municipal'],
  'pregnancy-74': ['jsog', 'cfa'],
  'pregnancy-75': ['cfa', 'municipal'],
  'pregnancy-76': ['cfa', 'municipal'],
  'postpartum-9': ['jsog', 'cfa'],
  'postpartum-10': ['jsog'],
  'postpartum-11': ['mhlw', 'cfa'],
  'postpartum-20': ['jsn'],
  'postpartum-21': ['mhlw'],
  'postpartum-29': ['jsog'],
  'childcare-1': ['mhlw', 'jpa'],
  'childcare-2': ['cfa', 'municipal'],
  'childcare-3': ['cfa', 'municipal'],
  'childcare-4': ['cfa', 'mhlw'],
  'childcare-5': ['cfa', 'municipal'],
  'childcare-6': ['cfa', 'municipal'],
  'childcare-7': ['jpa'],
  'childcare-8': ['caa', 'cfa'],
  'childcare-9': ['jsog', 'cfa'],
  'childcare-10': ['fluoride4'],
  'childcare-11': ['cfa', 'municipal'],
  'childcare-12': ['municipal', 'cfa'],
  'childcare-13': ['mhlw'],
  'childcare-14': ['cfa', 'mhlw'],
  'childcare-16': ['cfa'],
  'childcare-24': ['cfa', 'municipal'],
  'childcare-26': ['cfa'],
  'childcare-27': ['mhlw'],
  'childcare-28': ['mhlw', 'cfa'],
  'childcare-29': ['cfa', 'municipal'],
  'childcare-30': ['caa', 'cfa'],
  'childcare-31': ['cfa'],
  'childcare-33': ['cfa', 'jpa'],
  'prenatal_care-30': ['mhlw', 'cfa'],
  'pregnancy-77': ['cfa', 'municipal'],
  'pregnancy-78': ['cfa', 'municipal'],
  'postpartum-31': ['isa', 'municipal'],
  'postpartum-32': ['embassy', 'isa', 'municipal'],
  'childcare-34': ['mhlw', 'jpa'],
  'childcare-35': ['mhlw', 'jpa', 'municipal'],
  'childcare-36': ['cfa', 'mhlw'],
  'childcare-37': ['cfa', 'municipal'],
  'pregnancy-71': ['municipal'],
  // 2026-12-27 audit P1-3, verified against official publications:
  // pregnancy-2 MHLW 出産なび (facility services/costs published for comparison);
  // pregnancy-7 CFA maternal-health manual (family attentiveness during morning sickness);
  // prenatal_care-18 Food Safety Commission health-food message (excess-intake risk, diet first);
  // postpartum-22 MHLW sleep guide 2023 (sleep deprivation and postpartum depression risk);
  // postpartum-23 MHLW dietary reference values (breastfeeding energy addition, no drastic cuts);
  // childcare-15 FSA (NISA principal risk / long-term diversification, 学資保険 product disclosure).
  // Left without a source on purpose: prenatal_care-21 (no official guidance
  // backs warming habits for fertility; the item itself says so) and
  // postpartum-17 (初穂料 amount is custom, already hedged as 一般的な相場;
  // no ministry/society publication backs the figure).
  'pregnancy-2': ['mhlw'],
  'pregnancy-7': ['cfa'],
  'prenatal_care-18': ['fsc'],
  'postpartum-22': ['mhlw'],
  'postpartum-23': ['mhlw'],
  'childcare-15': ['fsa'],
  // 2026-12-29 content-truth audit D: high-risk unsourced items.
  // prenatal_care-27 PMDA package inserts (standard vs early test timing);
  // pregnancy-60 JSOG (episiotomy wording softened to facility practice);
  // childcare-21 same source as childcare-1 (MR/varicella from age 1).
  'prenatal_care-27': ['pmda'],
  'pregnancy-60': ['jsog'],
  'childcare-21': ['mhlw', 'jpa'],
  // Husband-first batch 1 (Issue #9): new husband tasks.
  'husband-1': ['mhlw'],
  'husband-2': ['mhlw'],
  'husband-3': ['cfa', 'jsog'],
  'husband-4': ['fsc', 'mhlw'],
  'husband-5': ['cfa'],
  'husband-6': ['jsog'],
  'husband-7': ['jsog'],
  'husband-8': ['caa', 'cfa'],
  'husband-9': ['mhlw', 'kyokai'],
  'husband-10': ['mhlw'],
  'husband-11': ['cfa'],
  'husband-12': ['jsn', 'cfa'],
  'husband-13': ['mhlw'],
  'husband-15': ['jsog', 'cfa'],
  'husband-16': ['cfa', 'municipal'],
  'husband-17': ['mhlw', 'jpa'],
  'husband-18': ['cfa', 'mhlw'],
  'husband-19': ['jpa', 'cfa'],
  'husband-20': ['caa'],
};

/** Localized source line for an item, or null when it has none here. */
export function sourceLineFor(itemId: string, lang: Locale): string | null {
  const orgs = ITEM_SOURCES[itemId];
  if (!orgs) return null;
  const names = orgs.map((o) => ORGS[o][lang]);
  if (lang === 'ja') return `出典：${names.join('・')}（2026年12月確認）`;
  if (lang === 'zh') return `来源：${names.join('、')}（2026年12月确认）`;
  return `Source: ${names.join('; ')} (checked Dec 2026)`;
}

