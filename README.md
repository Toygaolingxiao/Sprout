# Sprout

**Version:** 1.35.1

妊活から育児までの280項目チェックリスト。登録不要で公開し、チェック進捗と出産予定日は端末のブラウザにのみ保存されます。

Sprout 是免注册的备孕、怀孕、产后与育儿清单：280 条按阶段与怀孕月份公开，勾选进度与预产期仅保存在本机。页面链接可发给伴侣打开同一页；勾选进度需用清单页的进度快照链接分享。

Sprout is a no-sign-up checklist site for trying to conceive, pregnancy, postpartum and childcare: 280 items organized by stage and month of pregnancy, with progress stored only on your device. Page links open the same page; checklist progress is shared with a snapshot link from the checklists hub.

线上应用：https://sprout.sommeatlas.com

## 能做什么

- 四个阶段（妊活、妊娠、产后、育儿）+ 逐月指南（妊娠1〜2〜10个月、产后1个月）+ 21 个专题（危险信号、手续与金钱、购物时间线、入院包、产后期限、在日外国人、东京尿布定期便等）
- 文章区 8 篇三语长文
- 免登录勾选，进度存 localStorage；预产期存本地并自动算每条的参考日期、高亮当前月份
- 硬期限 8 件可从预产期计算并导出 .ics
- 每页/每条可分享页面链接；清单页可生成进度快照链接给伴侣
- 进度导出/导入 JSON（换设备兜底）
- 日语、简体中文、英语界面切换；主题与字号切换；系统深色模式
- 可安装的 PWA，访问过的清单页可离线阅读
- 广告（AdSense）与购物意图页的联盟链接

> 2026-12-18 起放弃账号/家庭共享模式（见 `docs/content-first-plan.md`）。

## 技术

| 层 | 选择 |
|---|---|
| 应用 | Next.js 16、React 19、TypeScript（内容页 SSG 静态生成） |
| 界面 | Tailwind CSS v4、shadcn/ui |
| 数据 | 模板在代码内（`src/data/seed/templates.ts`，280 条三语）；进度 localStorage，无后端数据库 |
| 托管 | Vercel |

## 页面

```
/                      内容首页（阶段入口 + 逐月轨 + 危险信号）
/checklists            阶段列表（进度快照 + 硬期限日历）
/checklists/:stageId   阶段清单（条目锚点 #item-<id>）
/checklists/for-her    丈夫要做的事（为她做的事）
/months                逐月指南索引
/months/:month         逐月页（pregnancy-1=妊娠1〜2ヶ月 … pregnancy-10、postpartum-1）
/topics/:topic         21 个专题页
/articles              文章列表
/articles/:slug        文章详情
/settings              语言、预产期、导出/导入、重置
/manual                使用手册
/terms /privacy /tokusho 法律页
```

旧路径 `/login` `/signup` `/dashboard` `/family` `/invite/*` 等由 proxy 重定向到内容页。

## 文章（Articles）

三语长文在 `/articles`（列表）与 `/articles/<slug>`（详情），数据在 `src/lib/articles.ts`，与专题页双向内链。新增文章只需往 `ARTICLES` 加一条三语记录，流程见 [docs/articles.md](docs/articles.md)。

## 文档

- [文章新增流程](docs/articles.md)
- [愿景和赚钱路线](docs/vision-and-monetization.md)
- [SEO 计划](docs/seo-plan.md)
- [改造计划](docs/content-first-plan.md)
- [利用手册](docs/user-manual.md)
- [日中文对照](docs/i18n-reference.md)

## 本地运行

```bash
git clone https://github.com/Toygaolingxiao/Sprout.git
cd Sprout
npm install
npm run dev
```

打开 http://localhost:3000 。无需任何环境变量即可运行内容站；可选变量（广告位、站点 URL 等）见 `.env.local.example`。

内容对账（280 条、逐月归组、危险信号清单）：

```bash
npm run verify:content
npm run lint
npm run build
```

## 部署

把仓库连到 Vercel 即可，push 到 main 自动部署。`NEXT_PUBLIC_SITE_URL` 使用正式域名 `https://sprout.sommeatlas.com`。确认 `https://sprout.sommeatlas.com/ads.txt` 可以访问。

版本发布：

```bash
npm run release:auto -- --type minor --notes "項目1|項目2|項目3"
```

## 目录

```
src/app            页面与 API（内容页 SSG）
src/components     界面（content/ 为内容站组件）
src/lib/content.ts 逐月/专题归组口径
src/lib/local-progress.ts 本地进度 store
src/data/seed      阶段、分类、280 条模板（稳定 id）
scripts/verify-content.mjs 内容对账
public/sw.js       离线缓存
```

## 许可证

[MIT](LICENSE)
