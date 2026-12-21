# 記事（Articles）の追加手順

記事区は `src/lib/articles.ts` のデータだけで増やせます。ルート
（`src/app/[lang]/articles/` 一覧・詳細・OG 画像）、サイトマップ、ホームの
記事セクション、テーマページの「関連記事」はすべて `ARTICLES` から自動生成
されるので、新規記事で触るファイルは原則 `src/lib/articles.ts` だけです。

## 1. `ARTICLES` に 1 件追加する

```ts
{
  slug: 'example-slug',              // URL: /{ja,zh,en}/articles/example-slug（英小文字とハイフン、公開後は変更しない）
  publishedAt: '2026-12-21',         // ISO 日付 YYYY-MM-DD
  updatedAt: '2026-12-21',           // 内容を直したらここを更新（JSON-LD dateModified）
  relatedTopics: ['procedures-money'], // 関連テーマ slug（下記）
  locales: {
    ja: { /* … */ },
    zh: { /* … */ },
    en: { /* … */ },
  },
}
```

一覧・ホーム・「ほかの記事」は `publishedAt` の新しい順に並びます
（同日は slug 順）。ホームには最新 6 本が出ます。

## 2. 三言語すべて必須

`locales.ja / zh / en` の各言語に以下をすべて書きます（型で必須。
1 言語でも欠けると `npx tsc --noEmit` が落ちます）。

| フィールド | 内容 |
|---|---|
| `title` | 記事タイトル（h1・meta title・OG 画像・JSON-LD headline に使用） |
| `description` | 1〜2 文の要約（一覧・meta description・リード文に使用） |
| `keywords` | 検索キーワード配列（meta keywords） |
| `sections` | 本文。`{ heading, paragraphs: string[], bullets?: string[] }` の配列。見出しは h2、段落はそのまま段落、bullets は箇条書き |
| `sources` | 出典の配列。機関名などの文字列、または `https://…` の URL（URL はリンク化される） |

金額・期限・制度は自治体・施設で変わるため、本文では出典を確認した数字だけを
書き、断定を避けてください。免責注記（医療上の助言ではない旨）は詳細ページに
自動で付きます。

## 3. `relatedTopics` でテーマと双方向リンク

`relatedTopics` には `src/lib/content-defs.ts` の `TopicSlug`
（例: `danger-signs` / `procedures-money` / `maternal-health-handbook` /
`postpartum-deadlines` / `foreign-residents-japan` など全 18 種）から
関係の深いものを 2〜3 件入れます。

- 記事詳細ページの下部に「関連するテーマ別ガイド」として出ます。
- 逆に、そのテーマページの下部に「関連記事」としてこの記事が出ます
  （`articlesForTopic()` 経由。関連記事が無いテーマでは何も出ません）。

## 4. 確認と発版

```bash
npx tsc --noEmit          # 三言語の必須フィールド・TopicSlug の型チェック
npm run lint
npm run build             # /{ja,zh,en}/articles/<slug> が SSG されること
npm run test:e2e -- e2e/articles.spec.ts
```

サイトマップの件数が増えるので、`e2e/topics-this-week.spec.ts` の
サイトマップ総数（現在 138 = 記事 21 ページ込み）を
`+ 3`（1 本 × 3 言語）して更新してください。

発版は通常フローで:

```bash
npm run release:auto -- --type minor --notes "記事追加: <タイトル>"
```
