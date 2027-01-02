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
          'チェック状態・出産予定日・表示設定は、ユーザーの端末のブラウザ内（localStorage）に保存されます。進捗そのものは端末内に残ります。利用状況の把握のため、どの項目がチェックされたか等の匿名イベントを送る場合があり、設定画面の「アクセス解析の設定」から停止できます。',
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
          'Check states, due date and display settings are stored in your browser (localStorage). Progress itself stays on the device. Anonymous events such as which item was checked may be sent to understand usage, and can be stopped from Analytics settings.',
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
          '本条款规定 Sprout（以下简称「本服务」）的使用条件。本服务是免费、免注册公开备孕、怀孕、产后、育儿清单的信息网站，不提供账号注册、家庭共享或付费方案。',
          '使用本服务即视为同意本条款。',
        ],
      },
      {
        title: '第2条（本机数据）',
        orderedItems: [
          '勾选状态、预产期与显示设置保存在用户本机浏览器（localStorage）中。进度本身留在本机。为了解使用情况，可能发送“勾选了哪一条”等匿名事件，可在设置页的“访问分析设置”中停止发送。',
          '清除浏览器数据或更换设备可能导致本机数据丢失，运营方不保证恢复。建议使用设置中的导出功能备份。',
        ],
      },
      {
        title: '第3条（医疗信息）',
        paragraphs: [
          '本服务内容仅供一般信息参考，不能替代医疗建议、诊断或治疗。身体状况请咨询你准备生产的医院、诊所或其他医疗机构。紧急情况请立即联系医疗机构或拨打 119（日本）。',
          '金额、期限与制度可能因市/区役所和时期而异，申请前请务必确认官方信息。',
        ],
      },
      {
        title: '第4条（禁止事项）',
        lead: '用户不得从事以下行为：',
        orderedItems: [
          '违反法令或公序良俗的行为',
          '妨害本服务运营的行为（包括过度自动访问）',
          '伪造出处再分发本服务内容的行为',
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
        title: '第9条（适用法律与管辖）',
        paragraphs: ['本条款适用日本法，相关纠纷以东京地方法院为第一审专属管辖法院。'],
      },
    ],
  },
};

export const PRIVACY_COPY: Record<LegalLocale, LegalDocumentCopy> = {
  ja: {
    heading: 'プライバシーポリシー',
    updatedAtLabel: '最終更新日',
    updatedAt: '2027年1月2日',
    sections: [
      {
        title: '1. 取得する情報',
        paragraphs: [
          '本サービスはアカウント登録を不要とし、氏名・メールアドレス等の個人情報を取得しません。チェック状態・出産予定日・表示設定はお使いの端末のブラウザ内にのみ保存されます（利用状況の把握のため、どの項目がチェックされたか等の匿名イベントのみを送信する場合があります。次項参照）。',
          '進捗共有リンクは、チェック状態（と、任意で出産予定日）をURLの末尾（#以降）に埋め込んだものです。この部分はブラウザの仕様上サーバーへ送信されず、運営者が内容を取得することはありません。リンクを知っている人は誰でも内容を見られるため、共有先の管理はユーザー自身の責任となります。',
          'フッターのフィードバックフォームから送信された自由記述（本文・送信元ページのパス・アプリのバージョン）は、内容改善の目的で取得・保存します。フォームでは、氏名・連絡先・健康状態などの個人情報を入力しないよう案内しています。',
        ],
      },
      {
        title: '2. アクセス解析・広告・フィードバックの保存先',
        paragraphs: [
          '本サービスは、利用状況の把握のために Vercel Analytics を、広告配信のために Google AdSense を利用しています。これらの事業者は、Cookie 等を用いてアクセス情報を取得する場合があります。取得情報の取り扱いは各事業者のプライバシーポリシーに従います。',
          'あわせて、改善のための匿名アクセスログを、委託先である Supabase（共有基盤 somme-commons）のデータベースに記録します。記録する項目は、閲覧ページのパスとその種別（ステージ・月別・テーマ別等の区分）、チェックした項目のIDとカテゴリ・チェック状態、検索キーワード（40文字まで。メールアドレス様・長い数字列は送信しません）、共有・アフィリエイトクリックの種別とリンク先の区分、外部サイトへ出るリンクの相手ドメイン、参照元ドメイン、表示言語、URLにクエリ文字列があったかどうか、キャンペーン用の utm_source / utm_medium / utm_campaign（各40文字まで。メールアドレス様・長い数字列は送信しません）、再訪の目安（初回訪問日は端末内にのみ保存し、粗い区分のみ送信）、セッションIDです。セッションIDは同一セッション内の行動を結び付ける仮名識別子であり、個人を特定する目的では使用しません。IPアドレスはアクセスログのテーブルには保存しません。ただし、配信基盤（Vercel等）や委託先プラットフォームのサーバーログには、運用上IPアドレス等が記録される場合があります。',
          'フィードバックフォームの送信内容も、同じく委託先 Supabase（somme-commons）のデータベースに保存します。',
          'Google Analytics は、広告表示に同意いただいた場合にのみ読み込まれます。同意時は、イベント名とページ種別などのページ情報のみを Google Analytics へ送信し、検索キーワードやチェック項目の明細は送信しません。',
          'エラー監視のため、Sentry（Functional Software, Inc.）を利用する場合があります。その場合、発生したエラーのメッセージ・スタックトレース・エラー種別等の技術情報が Sentry へ送信されます。チェック進捗や出産予定日などの端末内データは送信しません。',
          '匿名アクセスログ、Vercel Analytics、Google Analytics への送信は、設定画面の「アクセス解析の設定」からいつでも停止できます（オプトアウト）。ブラウザの Do Not Track / Global Privacy Control 信号が有効な場合も、送信を停止します。',
          'アフィリエイトリンクを経由して外部サイトへ移動した場合、そのサイトのプライバシーポリシーが適用されます。',
        ],
      },
      {
        title: '3. Cookie・ローカルストレージ',
        paragraphs: [
          '端末内には次のデータを保存します。いずれも設定画面やブラウザの機能から削除できます。',
        ],
        bulletItems: [
          'localStorage「sprout-local-v1」：チェック進捗と出産予定日',
          'Cookie および localStorage「sprout-locale」：表示言語',
          'localStorage「sprout-font-size」：文字サイズ',
          'localStorage「sprout-ads-consent-v1」：広告・Google Analytics への同意状態',
          'localStorage「sprout-analytics-opt-out-v1」：アクセス解析のオプトアウト状態',
          'localStorage「sprout_first_seen」：初回訪問日（再訪の目安の計算にのみ端末内で使用）',
          'localStorage「sprout-seen-version」：新着案内を既読にしたバージョン',
          'sessionStorage「sprout_sid」：セッションID（タブを閉じると消えます）',
        ],
      },
      {
        title: '4. 第三者提供・委託',
        paragraphs: [
          '運営者がユーザーの個人情報を第三者に提供することはありません（取得自体を行っていないため）。匿名アクセスログとフィードバックの保存は Supabase に委託しています。法令に基づく開示請求があった場合は、法令に従って対応します。',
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
    updatedAt: 'January 2, 2027',
    sections: [
      {
        title: '1. Information we collect',
        paragraphs: [
          'The Service requires no account and does not collect personal information such as names or email addresses. Check states, due date and display settings are stored only in your browser (anonymous usage events, such as which item was checked, may be sent to understand usage; see the next section).',
          'Progress share links embed your checked items (and optionally your due date) in the part of the URL after the # sign. Browsers never send that part to the server, so we cannot receive its contents. Anyone who has the link can view it, so managing who you share it with is your responsibility.',
          'Free-text feedback submitted through the footer form (the message, the page path it was sent from, and the app version) is collected and stored to improve the content. The form asks you not to include personal information such as your name, contact details, or health status.',
        ],
      },
      {
        title: '2. Analytics, advertising, and where feedback is stored',
        paragraphs: [
          'We use Vercel Analytics to understand usage and Google AdSense for advertising. These providers may collect access information using cookies and similar technologies, handled under their own privacy policies.',
          'We also keep an anonymous access log in a database operated by our processor Supabase (the shared somme-commons project). Recorded fields are: page path and its type (stage, month, topic and similar categories), toggled checklist item IDs with category and checked state, search keywords (up to 40 characters; email-like or long digit strings are never sent), share/affiliate click types and link categories, the destination domain of outbound links, referrer domain, display language, whether the URL had a query string, campaign tags utm_source / utm_medium / utm_campaign (up to 40 characters each; email-like or long digit strings are never sent), a coarse returning-visitor bucket (the first-visit date stays on your device; only the bucket is sent), and a session ID. The session ID is a pseudonymous identifier linking actions within one session; it is not used to identify individuals. IP addresses are not stored in the access-log table, although the hosting platform (such as Vercel) and our processor may record IP addresses in their operational server logs.',
          'Feedback form submissions are likewise stored in the Supabase (somme-commons) database.',
          'Google Analytics loads only if you consent to ad display. When consented, only event names and page type are sent to Google Analytics; search keywords and checklist-item details are not sent.',
          'We may use Sentry (Functional Software, Inc.) for error monitoring. When enabled, technical details of an error — its message, stack trace and type — are sent to Sentry. On-device data such as checklist progress and due date is not sent.',
          'You can stop the anonymous access log, Vercel Analytics, and Google Analytics at any time from "Analytics settings" on the Settings page (opt-out). Sending also stops when your browser sends a Do Not Track / Global Privacy Control signal.',
          'When you follow an affiliate link to an external site, that site\'s privacy policy applies.',
        ],
      },
      {
        title: '3. Cookies and local storage',
        paragraphs: [
          'The following data is stored on your device. All of it can be removed from Settings or your browser controls.',
        ],
        bulletItems: [
          'localStorage "sprout-local-v1": checklist progress and due date',
          'Cookie and localStorage "sprout-locale": display language',
          'localStorage "sprout-font-size": text size',
          'localStorage "sprout-ads-consent-v1": ad / Google Analytics consent state',
          'localStorage "sprout-analytics-opt-out-v1": analytics opt-out state',
          'localStorage "sprout_first_seen": first-visit date (used on-device only to compute the returning-visitor bucket)',
          'localStorage "sprout-seen-version": version whose release notice you have seen',
          'sessionStorage "sprout_sid": session ID (cleared when the tab closes)',
        ],
      },
      {
        title: '4. Sharing and processors',
        paragraphs: [
          'We do not provide personal information to third parties (we do not collect it in the first place). Storage of the anonymous access log and feedback is entrusted to Supabase. Disclosure requests based on law are handled in accordance with the law.',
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
    updatedAt: '2027年1月2日',
    sections: [
      {
        title: '1. 收集的信息',
        paragraphs: [
          '本服务无需注册账号，不收集姓名、邮箱等个人信息。勾选状态、预产期与显示设置仅保存在你的浏览器中（为了解使用情况，可能发送「勾选了哪一条」这类匿名事件，见下一节）。',
          '进度分享链接把勾选状态（以及可选的预产期）嵌入 URL 中 # 之后的部分。按浏览器规范，这一部分不会发送到服务器，运营方无法获取其内容。任何拿到链接的人都能查看，分享对象的管理由用户自行负责。',
          '通过页脚反馈表单发送的自由文本（正文、发送来源页面路径、应用版本）将为改进内容而收集并保存。表单已提示请勿填写姓名、联系方式、健康状况等个人信息。',
        ],
      },
      {
        title: '2. 访问分析、广告与反馈的保存方',
        paragraphs: [
          '本服务使用 Vercel Analytics 了解使用情况，使用 Google AdSense 投放广告。这些服务商可能通过 Cookie 等收集访问信息，其处理遵循各自的隐私政策。',
          '此外，为改进服务，本服务会在受托方 Supabase（共享基础设施 somme-commons）的数据库中记录匿名访问日志。记录字段包括：浏览页面路径及其类型（阶段、月份、专题等分类）、勾选条目的 ID 与分类和勾选状态、搜索关键词（最多40字；疑似邮箱地址或长数字串不发送）、分享/联盟点击类型与链接分类、点出站外链接时的对方域名、来源域名、显示语言、URL 是否带查询字符串、投放用的 utm_source / utm_medium / utm_campaign（各最多40字；疑似邮箱或长数字串不发送）、回访档位（首次访问日期仅保存在本机，只发送粗略档位）、会话 ID。会话 ID 是把同一会话内行为关联起来的假名化标识符，不用于识别个人。IP 地址不保存在访问日志表中；但托管平台（如 Vercel）与受托方平台的服务器日志在运营上可能记录 IP 地址等信息。',
          '反馈表单的发送内容同样保存在 Supabase（somme-commons）的数据库中。',
          'Google Analytics 仅在你同意展示广告时加载。同意时只向 Google Analytics 发送事件名与页面类型等页面维度，不发送搜索关键词或勾选条目明细。',
          '为监控错误，本服务可能使用 Sentry（Functional Software, Inc.）。启用时，错误的 message、堆栈信息与错误类型等技术信息会发送给 Sentry；勾选进度、预产期等本机数据不会发送。',
          '匿名访问日志、Vercel Analytics 与向 Google Analytics 的发送，可随时在设置页「访问分析设置」中停止（opt-out）。浏览器开启 Do Not Track / Global Privacy Control 信号时也会停止发送。',
          '通过联盟链接前往外部网站时，适用该网站的隐私政策。',
        ],
      },
      {
        title: '3. Cookie 与本地存储',
        paragraphs: [
          '本机保存以下数据，均可通过设置页或浏览器功能删除。',
        ],
        bulletItems: [
          'localStorage「sprout-local-v1」：清单进度与预产期',
          'Cookie 与 localStorage「sprout-locale」：显示语言',
          'localStorage「sprout-font-size」：字号',
          'localStorage「sprout-ads-consent-v1」：广告与 Google Analytics 同意状态',
          'localStorage「sprout-analytics-opt-out-v1」：访问分析 opt-out 状态',
          'localStorage「sprout_first_seen」：首次访问日期（仅在本机用于计算回访档位）',
          'localStorage「sprout-seen-version」：已读更新提示的版本',
          'sessionStorage「sprout_sid」：会话 ID（关闭标签页即消失）',
        ],
      },
      {
        title: '4. 向第三方提供与委托',
        paragraphs: [
          '运营方不会向第三方提供个人信息（本服务本身不收集）。匿名访问日志与反馈的保存委托给 Supabase。基于法令的披露请求将依法处理。',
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
    heading: '特定商业交易法公示',
    updatedAtLabel: '最后更新',
    updatedAt: '2026年12月18日',
    sections: [
      {
        title: '关于付费服务',
        paragraphs: [
          'Sprout 目前不销售付费方案或付费内容，全部清单均可免费使用。',
          '通过本站广告或联盟链接进行的购买，是与各广告主、销售商之间的交易，遵循其公示条件。',
          '将来如开始付费销售，将在本页公示销售商名称、地址、联系方式、价格、支付方式与退货条件。',
        ],
      },
    ],
  },
};
