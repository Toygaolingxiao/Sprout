export const APP_VERSION = '1.17.0';

export const RELEASE_NOTES: { version: string; date: string; items: string[] }[] = [
  {
    version: '1.17.0',
    date: '2026-12-18',
    items: [
      '全体の排版を整備：要点・注意事項を構造化リスト表示にし、文字サイズと行間を読みやすく調整',
      'ホームのカード余白、見出し階層、グループ見出しとカード間隔のリズムを統一',
      '要点ボックスの文字色コントラストを改善',
    ],
  },
  {
    version: '1.16.0',
    date: '2026-12-18',
    items: [
      '孕前〜出産段を深化：バースプラン、無痛分娩、計画分娩、帝王切開、陣痛・破水対応、体重目安、胎動カウント、妊娠糖尿病・高血圧、産休育休書類、上の子預け先、母乳開始、保活など14項目を追加し全164項目に',
      '入院バッグを三袋（陣痛・入院・退院）の照着打包詳单に拡充し、数量目安・夫用・買わなくていいものを明記',
      '一時金の支払い方式と出産費用目安、つわり受診ライン、NST、運動基準を既存項目に追記（三言語）',
    ],
  },
  {
    version: '1.15.0',
    date: '2026-12-18',
    items: [
      '全150項目に拡充：全項目のtipsを大幅に詳しくし、RSウイルス母子免疫ワクチン・里帰り出産・切迫早産・陣痛タクシー・産後2週間健診・#8000・安全な睡眠など18項目を追加',
      '厚生労働省・こども家庭庁・日本産科婦人科学会等の出典で事実を再確認（葉酸の表述、妊婦健診の自己負担、予防接種スケジュール2026年版、育休給付と出生後休業支援給付金など）',
      '危険サイン・手続きとお金の項目に出典と確認年月を明記、三言語すべて同期更新',
    ],
  },
  {
    version: '1.14.4',
    date: '2026-12-18',
    items: ['Google Search Console の所有権確認メタタグを追加'],
  },
  {
    version: '1.14.3',
    date: '2026-12-18',
    items: [
      'チェックリストにキーワード検索とカテゴリ別見出しを追加、危険サインへの導線と月別ページへのリンクを各項目に設置',
      'ページ最下部で絞り込みバーがヘッダーに隠れる問題、robots.txtの旧ドメイン、英語タイトルの空白・括弧、ホーム月チップの見切れを修正',
      '広告枠は配信されるまで折りたたみ、フッターに姉妹サイトKomeSommeへのリンクを追加',
    ],
  },
  {
    version: '1.14.2',
    date: '2026-12-18',
    items: [
      '楽天アフィリエイトリンクにIDを付与できるようにし、提携のない保険リンクを撤去',
      'ページフッターにフィードバック欄を追加（共有フィードバック基盤へ送信、失敗時は静かに無視）',
      'リポジトリの利用マニュアル三言語を現行仕様に更新',
    ],
  },
  {
    version: '1.14.1',
    date: '2026-12-17',
    items: [
      '言語リダイレクト修正：選好言語は307・既定は308、/ja/login等の旧ルートも処理、ルートでAccept-Language交渉',
      'SWキャッシュ更新と三言語翻訳カバレッジの対帳チェック追加',
    ],
  },
  {
    version: '1.14.0',
    date: '2026-12-17',
    items: [
      '三言語ルーティング /ja /zh /en と hreflang・三言語sitemap（旧URLは308で移行、項目アンカー保持）',
      'FAQ構造化データと広告同意設定を設定画面に追加',
      'テンプレート翻訳をサーバー側で事前翻訳しクライアントJSを削減',
    ],
  },
  {
    version: '1.13.0',
    date: '2026-12-17',
    items: [
      '旧アカウント・共有・課金コードを物理削除し依存を整理（lint全緑）',
      '広告は同意後にのみ読み込む保守的な既定に変更',
      'タッチ対象を44px以上に拡大し404を三言語化',
    ],
  },
  {
    version: '1.12.0',
    date: '2026-12-17',
    items: [
      '登録不要の内容サイトに刷新：132項目をステージ別・妊娠月数別・テーマ別に公開',
      'アカウント・夫婦共有は終了し、チェックと出産予定日は端末に保存（旧アカウントの進捗は移行されません。エクスポート/インポート対応）',
      '危険サイン14項目・手続きとお金・買い物タイムラインと共有リンク（LINE/X/OG画像）',
      '排版・UX・アクセシビリティを全面刷新',
    ],
  },
  {
    version: '1.11.0',
    date: '2026-12-17',
    items: [
      '逐月ガイド32項目を追加（買うもの・健診・手続き）',
      '緊急の危険サイン項目を追加',
      '設定に「不足分のテンプレートを追加」を追加',
      '既存項目19件のtipsを補強（三言語）',
    ],
  },
  {
    version: '1.10.34',
    date: '2026-10-13',
    items: [
      '模板写入改为管理员密钥',
      '首页显示家庭动态',
      '离线页与推送通知',
      '可选 Sentry',
      '特定商取引法页面',
      '公开项目说明',
    ],
  },
  {
    version: '1.10.33',
    date: '2026-05-06',
    items: [
      'Site URL环境变量化',
      'AdSense独自ドメイン運用注意追記',
      'README部署示例更新',
    ],
  },
  {
    version: '1.10.32',
    date: '2026-05-06',
    items: [
      '广告拦截提示弹窗',
      '扩展程序选项引导',
      '刷新页面操作按钮',
    ],
  },
  {
    version: '1.10.31',
    date: '2026-05-06',
    items: [
      '公開LP広告枠をファーストビューへ移動',
      '審査用ラベルを常時表示',
      '審査確認しやすさを改善',
    ],
  },
  {
    version: '1.10.30',
    date: '2026-05-06',
    items: [
      'トップページ審査用広告枠を追加',
      'LPは1枠のみで表示',
      '公開面のAdSenseクローラ確認を強化',
    ],
  },
  {
    version: '1.10.29',
    date: '2026-05-06',
    items: [
      'single-ad-slot-per-page',
      'remove-consecutive-ad-blocks',
      'route-based-slot-selection',
    ],
  },
  {
    version: '1.10.28',
    date: '2026-05-06',
    items: [
      'ad-slot-size-compact',
      'prevent-oversized-ad-frame',
      'mobile-web-ad-layout-fix',
    ],
  },
  {
    version: '1.10.27',
    date: '2026-05-06',
    items: [
      'ads-race-condition-fix',
      'slot-fallback-enabled',
      'ads-ready-polling',
    ],
  },
  {
    version: '1.10.26',
    date: '2026-05-06',
    items: [
      'adsense-top-bottom-unit-enabled',
      'checklist-bottom-slot-wired',
      'dual-slot-rendering',
    ],
  },
  {
    version: '1.10.25',
    date: '2026-05-06',
    items: [
      '更新履歴日本語化',
      'AdSenseスクリプト読み込みを安定化',
      '広告初回表示の改善',
    ],
  },
  {
    version: '1.10.24',
    date: '2026-05-06',
    items: [
      '背景色を明るく調整し、画面全体の視認性を改善',
      '下部メニューバーを不透明化して見やすさを向上',
      '言語切替ボタンの改行崩れを修正',
    ],
  },
  {
    version: '1.10.23',
    date: '2026-05-05',
    items: [
      'stronger-background-tint,brighter-button-colors,theme-contrast-boost',
    ],
  },
  {
    version: '1.10.22',
    date: '2026-05-05',
    items: [
      'soften-green-pink-aqua,reduce-theme-saturation,lighter-theme-variants',
    ],
  },
  {
    version: '1.10.21',
    date: '2026-05-05',
    items: [
      'public-cream-theme,replace-aqua-on-public-pages,cream-yellow-fff2b8',
    ],
  },
  {
    version: '1.10.20',
    date: '2026-05-05',
    items: [
      'brighter-yellow-theme,improve-yellow-readability,lighter-ui-tone',
    ],
  },
  {
    version: '1.10.19',
    date: '2026-05-05',
    items: [
      'public-theme-lock-aqua,fix-public-color-consistency,conversion-focused-color',
    ],
  },
  {
    version: '1.10.18',
    date: '2026-05-05',
    items: [
      'locale-layout-stability,uniform-card-heights,multi-page-size-fix',
    ],
  },
  {
    version: '1.10.17',
    date: '2026-05-05',
    items: [
      'copy-cleanup-ja-en-zh,remove-dev-facing-auth-messages,hide-provider-error-code-from-ui',
    ],
  },
  {
    version: '1.10.16',
    date: '2026-05-05',
    items: [
      'move-ad-slot-below-header',
      'global-main-layout-ad-banner',
      'remove-checklist-inline-ads',
    ],
  },
  {
    version: '1.10.15',
    date: '2026-05-05',
    items: [
      'ad-slot-pending-placeholder',
      'localized-placeholder-copy',
      'ad-creative-detection',
    ],
  },
  {
    version: '1.10.14',
    date: '2026-05-05',
    items: [
      'middleware-static-asset-bypass',
      'manifest-json-public-access',
      'ads-txt-public-access',
    ],
  },
  {
    version: '1.10.13',
    date: '2026-05-05',
    items: [
      'proxy-static-file-bypass',
      'manifest-redirect-fix',
      'ads-txt-crawler-access',
    ],
  },
  {
    version: '1.10.12',
    date: '2026-05-05',
    items: [
      'adsense-global-verification-script',
      'ads-txt-added',
      'verification-hardening',
    ],
  },
  {
    version: '1.10.11',
    date: '2026-05-05',
    items: [
      'feedback-comment-submission',
      'landing-voice-safety',
      'public-feedback-api',
    ],
  },
  {
    version: '1.10.10',
    date: '2026-05-05',
    items: [
      'adsense-consent-gating',
      'free-plan-only-ads',
      'privacy-readme-update',
    ],
  },
  {
    version: '1.10.9',
    date: '2026-04-30',
    items: [
      'auth-switcher-position-unified',
    ],
  },
  {
    version: '1.10.8',
    date: '2026-04-30',
    items: [
      'legal-nav-links-added',
    ],
  },
  {
    version: '1.10.7',
    date: '2026-04-30',
    items: [
      '認証画面の言語切替UIをコンパクト化、右上配置でロゴ周辺の余白を確保、ログイン画面の視覚バランスを改善',
    ],
  },
  {
    version: '1.10.6',
    date: '2026-04-30',
    items: [
      '利用規約ページを日中英の多言語表示に対応、プライバシーポリシーを日中英で提供、法務ページのlocale連動とメタタイトルを改善',
    ],
  },
  {
    version: '1.10.5',
    date: '2026-04-30',
    items: [
      '認証画面に日中英の言語切替を追加、ログイン前でも言語選択可能化、認証導線の多言語UXを改善',
    ],
  },
  {
    version: '1.10.4',
    date: '2026-04-30',
    items: [
      'ログイン画面にホームへ戻るリンクを追加、Sproutロゴクリックでトップへ遷移、認証画面導線を改善',
    ],
  },
  {
    version: '1.10.3',
    date: '2026-04-30',
    items: [
      '日付入力langをロケール連動へ修正、英語UIで英語表記に変更、設定画面の表示整合性を改善',
    ],
  },
  {
    version: '1.10.2',
    date: '2026-04-30',
    items: [
      '設定画面の日付入力をja-JPロケール固定',
      '英語UIでも日付プレースホルダーを年/月/日表示に維持',
      'スケジュール設定画面の表示一貫性を改善',
    ],
  },
  {
    version: '1.10.1',
    date: '2026-04-30',
    items: [
      'チェックリスト項目の英語翻訳を100件全対応',
      'sort_order基準の翻訳参照で類似項目漏れを解消',
      '英語tips内URLを保全してリンク破損を防止',
    ],
  },
  {
    version: '1.10.0',
    date: '2026-04-30',
    items: [
      '英語翻訳キーを全項目対応（jaと同数）',
      '英語版ユーザーマニュアルを新規追加',
      'READMEに英語ドキュメント導線と3言語対応を反映',
    ],
  },
  {
    version: '1.9.54',
    date: '2026-04-30',
    items: [
      'イエローテーマの明度を引き上げて全体を明るく調整',
      'テーマ選択チップの黄色グラデーションを明るく修正',
      'ビルド検証済みで配色のみ改善',
    ],
  },
  {
    version: '1.9.53',
    date: '2026-04-30',
    items: [
      'UX改善:黄/水色テーマと文字サイズ切替を追加',
      '英語ロケール(beta)対応とLP言語スイッチ拡張',
      'ダッシュボード空状態CTAを追加',
    ],
  },
  {
    version: '1.9.52',
    date: '2026-04-30',
    items: [
      '課金UIを運用フラグで非表示化',
      'BILLING_ENABLEDがOFF時は課金アクションを停止',
      'READMEに課金フラグ運用手順を追記',
    ],
  },
  {
    version: '1.9.51',
    date: '2026-04-30',
    items: [
      '更新履歴ラベルから簡略表記を削除',
      '日中マニュアル文言を更新履歴表現へ統一',
      '設定画面の表示文言を簡潔化',
    ],
  },
  {
    version: '1.9.50',
    date: '2026-04-30',
    items: [
      'Pro向けCSVエクスポート機能を追加',
      '低侵襲アフィリエイト導線をチェックリストに追加',
      'Stripe CheckoutとWebhook連携を実装',
    ],
  },
  {
    version: '1.9.49',
    date: '2026-04-30',
    items: [
      '有料無料のプラン区分基盤を追加',
      'subscription_tierマイグレーションと型を追加',
      'テンプレ管理の全ステージ削除をPro限定化',
    ],
  },
  {
    version: '1.9.48',
    date: '2026-04-30',
    items: [
      '1.9.x履歴の説明更新',
      'READMEとマニュアルを現行機能へ同期',
      '日中ドキュメントと翻訳文言を整合',
    ],
  },
  {
    version: '1.9.47',
    date: '2026-04-30',
    items: [
      '家族グループ退出機能を追加',
      '退出時の所有権移譲と空家族削除RPCを実装',
      'ログアウトを削除操作から分離して誤操作を抑制',
    ],
  },
  {
    version: '1.9.46',
    date: '2026-04-30',
    items: [
      '設定画面へプロフィール/日程編集を統合',
      '設定セクション内ジャンプ導線を追加',
      '主要ページ遷移のprefetchと読取処理最適化',
    ],
  },
  {
    version: '1.9.45',
    date: '2026-04-30',
    items: [
      '設定画面を機能単位で再編成',
      'プロフィール/日程編集の導線を明確化',
      '危険操作を専用セクションへ分離',
    ],
  },
  {
    version: '1.9.44',
    date: '2026-04-30',
    items: [
      'LINEログイン後に出るDB警告の原因を修正',
      'レンダリング中のrevalidatePath呼び出しを削除',
      '初期タスク投入処理をNext16仕様に適合',
    ],
  },
  {
    version: '1.9.43',
    date: '2026-04-30',
    items: [
      'Googleログイン成功時の誤エラー表示を修正',
      'Server Actionのredirect例外経路をURL返却へ変更',
      'ログイン/登録画面でOAuth遷移をクライアント処理に統一',
    ],
  },
  {
    version: '1.9.42',
    date: '2026-04-30',
    items: [
      'Googleログイン失敗時のエラー分類を改善',
      'OAuth callback失敗を原因別に表示',
      'ログインと登録画面の翻訳エラー表示を拡充',
    ],
  },
  {
    version: '1.9.41',
    date: '2026-04-26',
    items: [
      '設定画面に簡略更新履歴を追加',
      'アプリ情報カード内で直近履歴を折りたたみ表示',
      '更新項目テキストのノイズ記号を整形',
    ],
  },
  {
    version: '1.9.40',
    date: '2026-04-26',
    items: [
      '野良 families 清掃の定期実行関数を追加',
      'pg_cron 有効時に日次ジョブを自動登録',
      'owner不整合の自動補正を関数化',
    ],
  },
  {
    version: '1.9.39',
    date: '2026-04-26',
    items: [
      '孤立 family 修復 SQL の UUID 集約エラーを修正',
      'MIN(uuid) を DISTINCT ON へ置換',
      'SQL Editor実行互換性を改善',
    ],
  },
  {
    version: '1.9.38',
    date: '2026-04-26',
    items: [
      '家族招待参加時に旧ファミリーの孤立を防止',
      'owner 不整合時の自動移管処理を追加',
      '既存孤立 families 修復用 SQL を追加',
    ],
  },
  {
    version: '1.9.37',
    date: '2026-04-26',
    items: [
      'ログイン失敗英語メッセージを翻訳キー化',
      'invalid credentials を日中翻訳で表示',
      'ログイン画面のエラーローカライズを改善',
    ],
  },
  {
    version: '1.9.36',
    date: '2026-04-26',
    items: [
      'アカウント削除 RPC を外部キー制約対応へ改良',
      '家族保持時の参照データ再割当を追加',
      '削除失敗時の診断メッセージを強化',
    ],
  },
  {
    version: '1.9.35',
    date: '2026-04-26',
    items: [
      '設定画面にアカウント削除機能を追加',
      '本人削除用 RPC delete_my_account を追加',
      '削除確認ダイアログと多言語文言を実装',
    ],
  },
  {
    version: '1.9.34',
    date: '2026-04-26',
    items: [
      'LINE連携に ID トークン優先フォールバックを追加',
      'LIFF 取得成功時は OAuth 経路を迂回',
      'server_error 発生経路の回避手段を実装',
    ],
  },
  {
    version: '1.9.33',
    date: '2026-04-26',
    items: [
      'LINE連携失敗時に診断コード表示を追加',
      'callback と server action で原因ヒント抽出',
      '同一文言時の切り分け速度を改善',
    ],
  },
  {
    version: '1.9.32',
    date: '2026-04-26',
    items: [
      'LINE連携の未知エラーを詳細案内にフォールバック',
      'callback の error_code も判定対象に追加',
      'settings 汎用失敗表示をさらに削減',
    ],
  },
  {
    version: '1.9.31',
    date: '2026-04-26',
    items: [
      'LINE連携エラーを原因別に詳細化',
      'settings 連携失敗の汎用表示を削減',
      'LINE設定不整合の案内文を追加',
    ],
  },
  {
    version: '1.9.30',
    date: '2026-04-26',
    items: [
      'LINE失敗理由を開始時に詳細分類',
      'LINE設定不一致時の案内文を追加',
      'ログイン画面で原因別エラー表示を拡張',
    ],
  },
  {
    version: '1.9.29',
    date: '2026-04-26',
    items: [
      '連携失敗メッセージを Provider 別に改善',
      'Google 未有効と LINE 設定不備を明示',
      'callback エラー判定を Provider 別コードへ統一',
    ],
  },
  {
    version: '1.9.28',
    date: '2026-04-26',
    items: [
      '連携失敗時の原因コード返却を追加',
      'callback 後に連携済み再判定して成功扱い補正',
      '設定画面で結果トーストとURLクエリ自動クリア',
    ],
  },
  {
    version: '1.9.27',
    date: '2026-04-26',
    items: [
      '連携完了の結果トースト表示を追加',
      '連携済み再判定をクライアント側で即時反映',
      '連携済み時の再認証遷移を抑止',
    ],
  },
  {
    version: '1.9.26',
    date: '2026-04-26',
    items: [
      '連携済み判定ロジックを強化',
      'user identities と metadata providers を併用',
      '未連携時の解除注意文表示を調整',
    ],
  },
  {
    version: '1.9.25',
    date: '2026-04-26',
    items: [
      '設定画面に Google/LINE 連携状態を追加',
      '連携開始と解除操作を実装',
      '連携解除エラーの多言語メッセージ追加',
    ],
  },
  {
    version: '1.9.24',
    date: '2026-04-26',
    items: [
      'Supabase 到達チェックのタイムアウト撤廃',
      '復帰直後の誤判定抑止',
      'LINE連携エラー再発防止',
    ],
  },
  {
    version: '1.9.23',
    date: '2026-04-26',
    items: [
      'Supabase 到達判定の誤検知を修正',
      '401 応答を到達不可扱いしない',
      'LINE連携再開時の誤ブロック解消',
    ],
  },
  {
    version: '1.9.22',
    date: '2026-04-26',
    items: [
      'LINE連携時の Supabase 到達性チェック追加',
      '壊れた Supabase URL 遷移を防止',
      'ログイン画面で設定エラーを明示表示',
    ],
  },
  {
    version: '1.9.21',
    date: '2026-04-26',
    items: [
      '初回アクセス高速化の middleware 最適化',
      'LIFF state を Edge 即時リダイレクト',
      'ルート認証ユーザーの Supabase 照会削減',
    ],
  },
  {
    version: '1.9.20',
    date: '2026-04-26',
    items: [
      'LIFF 自動再ログイン抑止',
      'LINE OAuth フォールバック1回ガード',
      'LINE無限ループ対策',
    ],
  },
  {
    version: '1.9.19',
    date: '2026-04-26',
    items: [
      'LINEログインループ修正',
      'LINE IDトークン成功時の遷移安定化',
      'auto LIFF 失敗誤判定の解消',
    ],
  },
  {
    version: '1.9.18',
    date: '2026-04-26',
    items: [
      'LINEログイン後の自動プロフィール整備',
      'LINE名のニックネーム同期',
      '設定画面でメール後追加対応',
    ],
  },
  {
    version: '1.9.17',
    date: '2026-04-26',
    items: [
      'LIFF認証状態をセッションへ橋渡しする処理を追加',
      'LINE認証後の状態引き継ぎを安定化',
      'callback復帰時の判定ブレを低減',
    ],
  },
  {
    version: '1.9.16',
    date: '2026-04-26',
    items: [
      'LINEログイン開始時のクリック応答性を改善',
      'ログイン開始直後の体感待ち時間を短縮',
      'ログインボタン押下時のフィードバックを強化',
    ],
  },
  {
    version: '1.9.15',
    date: '2026-04-26',
    items: [
      'ランディングヘッダーナビゲーション不具合を修正',
      '未ログイン時の導線切り替えを安定化',
      'ヘッダー遷移の一貫性を改善',
    ],
  },
  {
    version: '1.9.14',
    date: '2026-04-26',
    items: [
      'ルートアクセス時のレイテンシを最適化',
      '認証済みユーザーの初回遷移時間を短縮',
      '不要な認証照会を削減',
    ],
  },
  {
    version: '1.9.13',
    date: '2026-04-26',
    items: [
      'サインアップ重複メッセージの表示内容を改善',
      'Google登録ボタンUIを調整',
      '登録導線の視認性を改善',
    ],
  },
  {
    version: '1.9.12',
    date: '2026-04-26',
    items: [
      '認証・サインアップ時のフィードバック表示を改善',
      'Googleログイン/登録ボタンのスタイルを統一',
      '認証画面の操作一貫性を向上',
    ],
  },
  {
    version: '1.9.11',
    date: '2026-04-26',
    items: [
      'LINEログインと導線不具合を修正',
    ],
  },
  {
    version: '1.9.0',
    date: '2026-04-16',
    items: [
      '♻️ デフォルト項目の自動再生成を停止し、テンプレート再適用（優先度フィルタ付き）を追加',
      '🧹 手動追加タスクの一括削除を追加（ステージ単位 / 全ステージ）',
      '🌐 中国語画面で未翻訳詳細文の日本語混在を抑制し、中国語補完メッセージを表示',
    ],
  },
  {
    version: '1.8.0',
    date: '2026-04-16',
    items: [
      '🛠️ タスク削除後にまれに発生するエラーを修正（リンク表示処理の安全化）',
      '👤 各アカウント向けの性別設定を追加（あなたの性別）',
      '⚡ タスク取得クエリ最適化とDBインデックス追加で表示速度を改善',
    ],
  },
  {
    version: '1.7.0',
    date: '2026-04-16',
    items: [
      '🔗 招待リンクから未登録ユーザーがそのまま新規登録して参加できる導線を追加',
      '🎯 タスクに優先度（高・中・低）を追加し、優先順で表示',
      '🧩 各家庭で不要タスクを削除してDIY運用できるよう改善',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-04-16',
    items: [
      '🏥 「近くの病院を探す」ボタンを家族画面に追加',
      '🗺️ 地図アプリで「付近の小児科 / 小児科 / 産婦人科」をワンタップ検索',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-04-16',
    items: [
      '👶 赤ちゃんの性別設定を追加',
      '🔑 パスワード変更機能を追加',
      '👨‍👩‍👧 プロフィール・スケジュール設定を「家族」画面に統合',
      '🔗 招待リンクのURL生成を修正（localhost問題を解消）',
      '🛡️ ログイン後のエラーハンドリングを強化',
    ],
  },
  {
    version: '1.4.1',
    date: '2026-04-16',
    items: [
      '📘 Web画面で閲覧できる利用マニュアルページを追加',
      '⚙️ 設定画面からマニュアルへの導線を追加',
      '🌐 マニュアル関連文言の日中翻訳を追加',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-04-14',
    items: [
      '🏠 ランディングページを追加',
      '🏃 生活習慣テンプレート11項目追加（体重管理・睡眠・栄養）',
      '📖 各ステージに期間の詳細説明を追加',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-04-13',
    items: [
      '🍼 出産予定日の設定に対応',
      '📅 予定日からタスクの期限を自動スケジュール',
      '⏰ タスクに「あと○日」の残り日数を表示',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-04-13',
    items: [
      '🌱 ホーム画面に追加できるPWA対応',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-04-13',
    items: [
      '🎨 ピンクテーマ追加（設定 > 外観）',
      '✅ 完了タスクをタップで復活可能に',
      '📱 モバイルUIの改善',
      '📝 チェック項目を90件に拡充',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-04-12',
    items: [
      '🌱 Sprout 初回リリース',
      '📋 妊活・妊娠・産後・育児の4ステージ対応',
      '👨‍👩‍👧 家族共有＆招待機能',
      '📊 ダッシュボードで進捗管理',
    ],
  },
];
