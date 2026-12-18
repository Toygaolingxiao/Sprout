import type { Locale } from '@/lib/i18n';

export type LegalLocale = Locale;

export interface LegalSection {
  title: string;
  lead?: string;
  paragraphs?: string[];
  orderedItems?: string[];
  bulletItems?: string[];
}

export interface LegalDocumentCopy {
  heading: string;
  updatedAtLabel: string;
  updatedAt: string;
  sections: LegalSection[];
}

export function resolveLegalLocale(locale: string): LegalLocale {
  if (locale === 'en' || locale === 'zh' || locale === 'ja') return locale;
  return 'ja';
}

/**
 * Content-first redesign (2026-12-18): Sprout no longer has accounts,
 * family sharing, or paid plans. These documents describe the current
 * service only: public checklists + progress stored on the user's device.
 */

export const TERMS_COPY: Record<LegalLocale, LegalDocumentCopy> = {
  ja: {
    heading: '利用規約',
    updatedAtLabel: '最終更新日',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '第1条（適用・サービス内容）',
        paragraphs: [
          '本規約は、Sprout（以下「本サービス」）の利用条件を定めるものです。本サービスは、妊活・妊娠・産後・育児に関するチェックリストを無料・登録不要で公開する情報サイトです。アカウント登録、家族共有、有料プランは提供していません。',
          'ユーザーは、本サービスを利用することにより本規約に同意したものとみなされます。',
        ],
      },
      {
        title: '第2条（端末内データ）',
        orderedItems: [
          'チェック状態・出産予定日・表示設定は、ユーザーの端末のブラウザ内（localStorage）にのみ保存され、運営者のサーバーには送信・保存されません。',
          'ブラウザのデータ削除、端末の変更等により端末内データが失われる場合があります。運営者はその復旧を保証しません。設定画面のエクスポート機能によるバックアップを推奨します。',
        ],
      },
      {
        title: '第3条（医療情報について）',
        paragraphs: [
          '本サービスの内容は一般的な情報提供を目的としたものであり、医療上の助言、診断、治療に代わるものではありません。体調に関する判断は、かかりつけの産院・医療機関等の専門家にご相談ください。緊急の症状がある場合は、ためらわず医療機関へ連絡するか119番へ通報してください。',
          '金額・期限・制度に関する情報は、自治体や時期により異なる場合があります。申請前に必ず自治体等の公式情報をご確認ください。',
        ],
      },
      {
        title: '第4条（禁止事項）',
        lead: 'ユーザーは以下の行為を行ってはなりません。',
        orderedItems: [
          '法令または公序良俗に違反する行為',
          '本サービスの運営を妨害する行為（過度な自動アクセス等を含む）',
          '本サービスのコンテンツを、出典を偽って再配布する行為',
          'その他、運営者が不適切と判断する行為',
        ],
      },
      {
        title: '第5条（広告・アフィリエイト）',
        paragraphs: [
          '本サービスには広告およびアフィリエイトリンクが含まれます。リンク先での購入等は、各事業者の規約に従います。',
        ],
      },
      {
        title: '第6条（免責事項）',
        orderedItems: [
          '本サービスは「現状有姿」で提供され、掲載情報の正確性・完全性・最新性を保証するものではありません。',
          '運営者は、事前の通知なくサービスの内容を変更し、または提供を中止できるものとします。',
          '本サービスの利用により生じた損害について、運営者は法令上免責が認められない場合を除き責任を負いません。',
        ],
      },
      {
        title: '第7条（知的財産権）',
        paragraphs: [
          '本サービスに関する著作権その他の知的財産権は運営者に帰属します。個人利用の範囲での閲覧・印刷・リンク共有は自由です。',
        ],
      },
      {
        title: '第8条（規約の変更）',
        paragraphs: [
          '運営者は必要に応じて本規約を変更できるものとします。変更後の規約は、本サービス上に掲示した時点で効力を生じます。',
        ],
      },
      {
        title: '第9条（準拠法・管轄）',
        paragraphs: [
          '本規約は日本法に準拠し、本サービスに関する紛争は東京地方裁判所を第一審の専属的合意管轄裁判所とします。',
        ],
      },
    ],
  },
  en: {
    heading: 'Terms of Service',
    updatedAtLabel: 'Last updated',
    updatedAt: 'December 18, 2026',
    sections: [
      {
        title: 'Article 1 (Scope and service)',
        paragraphs: [
          'These Terms govern the use of Sprout (the "Service"). The Service is a free information site publishing checklists for trying to conceive, pregnancy, postpartum and childcare, with no sign-up required. We do not offer accounts, family sharing, or paid plans.',
          'By using the Service, you are deemed to have agreed to these Terms.',
        ],
      },
      {
        title: 'Article 2 (On-device data)',
        orderedItems: [
          'Check states, due date and display settings are stored only in your browser (localStorage) and are never sent to or stored on our servers.',
          'On-device data may be lost when browser data is cleared or you change devices. We do not guarantee recovery; use the export feature in Settings to keep a backup.',
        ],
      },
      {
        title: 'Article 3 (Medical information)',
        paragraphs: [
          'The Service provides general information only and is not a substitute for medical advice, diagnosis or treatment. Consult your maternity hospital or healthcare provider about your health. In an emergency, contact a medical institution or call 119 (in Japan) without hesitation.',
          'Amounts, deadlines and programs may vary by municipality and over time. Always check official sources before applying.',
        ],
      },
      {
        title: 'Article 4 (Prohibited conduct)',
        lead: 'You must not:',
        orderedItems: [
          'Violate laws or public order',
          'Interfere with the operation of the Service (including excessive automated access)',
          'Redistribute the content while misrepresenting its source',
          'Engage in any other conduct we deem inappropriate',
        ],
      },
      {
        title: 'Article 5 (Advertising and affiliates)',
        paragraphs: [
          'The Service contains advertising and affiliate links. Purchases made through those links are governed by each provider\'s terms.',
        ],
      },
      {
        title: 'Article 6 (Disclaimer)',
        orderedItems: [
          'The Service is provided "as is" without guarantees of accuracy, completeness or currency.',
          'We may change or discontinue the Service without prior notice.',
          'Except where liability cannot be excluded by law, we are not liable for damages arising from use of the Service.',
        ],
      },
      {
        title: 'Article 7 (Intellectual property)',
        paragraphs: [
          'Copyright and other intellectual property rights in the Service belong to the operator. Viewing, printing and sharing links for personal use are permitted.',
        ],
      },
      {
        title: 'Article 8 (Changes)',
        paragraphs: [
          'We may revise these Terms as needed. Revised Terms take effect when posted on the Service.',
        ],
      },
      {
        title: 'Article 9 (Governing law)',
        paragraphs: [
          'These Terms are governed by Japanese law, and the Tokyo District Court has exclusive jurisdiction in the first instance.',
        ],
      },
    ],
  },
  zh: {
    heading: '使用条款',
    updatedAtLabel: '最后更新',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '第1条（适用与服务内容）',
        paragraphs: [
          '本条款规定 Sprout（以下简称「本服务」）的使用条件。本服务是免费、免注册公开备孕・怀孕・产后・育儿清单的信息网站，不提供账号注册、家庭共享或付费方案。',
          '使用本服务即视为同意本条款。',
        ],
      },
      {
        title: '第2条（本机数据）',
        orderedItems: [
          '勾选状态、预产期与显示设置仅保存在用户本机浏览器（localStorage）中，不会发送或保存在运营方服务器。',
          '清除浏览器数据或更换设备可能导致本机数据丢失，运营方不保证恢复。建议使用设置中的导出功能备份。',
        ],
      },
      {
        title: '第3条（医疗信息）',
        paragraphs: [
          '本服务内容仅供一般信息参考，不能替代医疗建议、诊断或治疗。身体状况请咨询您的产院或医疗机构。紧急情况请立即联系医疗机构或拨打 119（日本）。',
          '金额、期限与制度可能因自治体和时期而异，申请前请务必确认官方信息。',
        ],
      },
      {
        title: '第4条（禁止事项）',
        lead: '用户不得从事以下行为：',
        orderedItems: [
          '违反法令或公序良俗的行为',
          '妨害本服务运营的行为（包括过度自动访问）',
          '冒充出处再分发本服务内容的行为',
          '运营方认为不适当的其他行为',
        ],
      },
      {
        title: '第5条（广告与联盟链接）',
        paragraphs: ['本服务包含广告与联盟链接。通过链接进行的购买遵循各商家的条款。'],
      },
      {
        title: '第6条（免责）',
        orderedItems: [
          '本服务按「现状」提供，不保证信息的准确性、完整性与时效性。',
          '运营方可不经事先通知变更或停止服务。',
          '除法律规定不得免责的情形外，运营方不对使用本服务产生的损害负责。',
        ],
      },
      {
        title: '第7条（知识产权）',
        paragraphs: ['本服务的著作权等知识产权归运营方所有。个人范围内的浏览、打印与分享链接不受限制。'],
      },
      {
        title: '第8条（条款变更）',
        paragraphs: ['运营方可根据需要变更本条款，变更后条款自在本服务公示时生效。'],
      },
      {
        title: '第9条（准据法与管辖）',
        paragraphs: ['本条款适用日本法，相关纠纷以东京地方法院为第一审专属管辖法院。'],
      },
    ],
  },
};

export const PRIVACY_COPY: Record<LegalLocale, LegalDocumentCopy> = {
  ja: {
    heading: 'プライバシーポリシー',
    updatedAtLabel: '最終更新日',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '1. 取得する情報',
        paragraphs: [
          '本サービスはアカウント登録を不要とし、氏名・メールアドレス等の個人情報を取得しません。チェック状態・出産予定日・表示設定はお使いの端末のブラウザ内にのみ保存されます（利用状況の把握のため、どの項目がチェックされたか等の匿名イベントのみを送信する場合があります。次項参照）。',
        ],
      },
      {
        title: '2. アクセス解析・広告',
        paragraphs: [
          '本サービスは、利用状況の把握のために Vercel Analytics を、広告配信のために Google AdSense を利用しています。これらの事業者は、Cookie 等を用いてアクセス情報を取得する場合があります。取得情報の取り扱いは各事業者のプライバシーポリシーに従います。',
          'あわせて、改善のための匿名アクセスログ（閲覧ページとその種別、チェックした項目、検索キーワード（40文字まで）、共有・アフィリエイトクリックの種別、参照元ドメイン、表示言語、再訪の目安、セッション内のランダムID等。IPアドレスや個人を特定する情報は保存しません）を運営者の管理するデータベースに記録します。Google Analytics は、広告表示に同意いただいた場合にのみ読み込まれます。',
          'アフィリエイトリンクを経由して外部サイトへ移動した場合、そのサイトのプライバシーポリシーが適用されます。',
        ],
      },
      {
        title: '3. Cookie・ローカルストレージ',
        paragraphs: [
          '言語・テーマ・文字サイズ・チェック進捗・出産予定日の保存に、ブラウザの localStorage および Cookie を使用します。これらは端末内でのみ利用され、設定画面からいつでもリセットできます。',
        ],
      },
      {
        title: '4. 第三者提供',
        paragraphs: [
          '運営者がユーザーの個人情報を第三者に提供することはありません（取得自体を行っていないため）。法令に基づく開示請求があった場合は、法令に従って対応します。',
        ],
      },
      {
        title: '5. 変更',
        paragraphs: [
          '本ポリシーは必要に応じて変更される場合があります。変更後の内容は本ページに掲示した時点で効力を生じます。',
        ],
      },
    ],
  },
  en: {
    heading: 'Privacy Policy',
    updatedAtLabel: 'Last updated',
    updatedAt: 'December 18, 2026',
    sections: [
      {
        title: '1. Information we collect',
        paragraphs: [
          'The Service requires no account and does not collect personal information such as names or email addresses. Check states, due date and display settings are stored only in your browser (anonymous usage events, such as which item was checked, may be sent to understand usage; see the next section).',
        ],
      },
      {
        title: '2. Analytics and advertising',
        paragraphs: [
          'We use Vercel Analytics to understand usage and Google AdSense for advertising. These providers may collect access information using cookies and similar technologies, handled under their own privacy policies.',
          'We also keep an anonymous access log for improvement (page viewed and its type, checklist items toggled, search keywords up to 40 characters, share/affiliate click types, referrer domain, display language, a coarse returning-visitor bucket, a random per-session ID; no IP addresses or identifying information) in a database we operate. Google Analytics loads only if you consent to ad display.',
          'When you follow an affiliate link to an external site, that site\'s privacy policy applies.',
        ],
      },
      {
        title: '3. Cookies and local storage',
        paragraphs: [
          'We use localStorage and cookies to save language, theme, text size, checklist progress and due date on your device. You can reset them at any time in Settings.',
        ],
      },
      {
        title: '4. Sharing with third parties',
        paragraphs: [
          'We do not provide personal information to third parties (we do not collect it in the first place). Disclosure requests based on law are handled in accordance with the law.',
        ],
      },
      {
        title: '5. Changes',
        paragraphs: [
          'This policy may be revised as needed. Revisions take effect when posted on this page.',
        ],
      },
    ],
  },
  zh: {
    heading: '隐私政策',
    updatedAtLabel: '最后更新',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '1. 收集的信息',
        paragraphs: [
          '本服务无需注册账号，不收集姓名、邮箱等个人信息。勾选状态、预产期与显示设置仅保存在您的浏览器中（为了解使用情况，可能发送「勾选了哪一条」这类匿名事件，见下一节）。',
        ],
      },
      {
        title: '2. 访问分析与广告',
        paragraphs: [
          '本服务使用 Vercel Analytics 了解使用情况，使用 Google AdSense 投放广告。这些服务商可能通过 Cookie 等收集访问信息，其处理遵循各自的隐私政策。',
          '此外，为改进服务，本服务会在运营方管理的数据库中记录匿名访问日志（浏览页面及其类型、勾选的条目、搜索关键词（最多40字）、分享/联盟点击类型、来源域名、显示语言、回访档位、会话内随机 ID 等；不保存 IP 地址或可识别个人的信息）。Google Analytics 仅在您同意展示广告时加载。',
          '通过联盟链接前往外部网站时，适用该网站的隐私政策。',
        ],
      },
      {
        title: '3. Cookie 与本地存储',
        paragraphs: [
          '语言、主题、字号、清单进度与预产期通过浏览器 localStorage 与 Cookie 保存在本机，可随时在设置中重置。',
        ],
      },
      {
        title: '4. 向第三方提供',
        paragraphs: [
          '运营方不会向第三方提供个人信息（本服务本身不收集）。基于法令的披露请求将依法处理。',
        ],
      },
      {
        title: '5. 变更',
        paragraphs: ['本政策可能根据需要变更，变更后内容自本页公示时生效。'],
      },
    ],
  },
};

export const TOKUSHO_COPY: Record<LegalLocale, LegalDocumentCopy> = {
  ja: {
    heading: '特定商取引法に基づく表記',
    updatedAtLabel: '最終更新日',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '有料サービスの提供について',
        paragraphs: [
          'Sprout は現在、有料プラン・有料コンテンツ等の販売を行っていません。すべてのチェックリストは無料でご利用いただけます。',
          '本サービス内の広告およびアフィリエイトリンク経由の購入は、各広告主・販売事業者との取引となり、販売条件等は各事業者の表示に従います。',
          '将来、有料販売を開始する場合は、本ページに販売事業者名・所在地・連絡先・販売価格・支払方法・返品条件等を掲載します。',
        ],
      },
    ],
  },
  en: {
    heading: 'Legal notice (Specified Commercial Transactions Act)',
    updatedAtLabel: 'Last updated',
    updatedAt: 'December 18, 2026',
    sections: [
      {
        title: 'Paid services',
        paragraphs: [
          'Sprout does not currently sell paid plans or paid content. All checklists are free to use.',
          'Purchases made through advertising or affiliate links on this site are transactions with each advertiser or seller, under their stated terms.',
          'If paid sales begin in the future, this page will list the seller, address, contact, prices, payment methods and return terms.',
        ],
      },
    ],
  },
  zh: {
    heading: '特定商业交易法相关标识',
    updatedAtLabel: '最后更新',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '关于付费服务',
        paragraphs: [
          'Sprout 目前不销售付费方案或付费内容，全部清单均可免费使用。',
          '通过本站广告或联盟链接进行的购买，是与各广告主・销售商之间的交易，遵循其公示条件。',
          '将来如开始付费销售，将在本页公示销售商名称、地址、联系方式、价格、支付方式与退货条件。',
        ],
      },
    ],
  },
};
