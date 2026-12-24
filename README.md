# PORT HERCULE（GitHub Pages版）

port-hercule.jp（Tumblr版）と並行する静的サイトです。Eleventyでビルドし、GitHub ActionsからGitHub Pagesへデプロイします。外部サービスは使いません。

公開URL: https://hal9000-muse.github.io/port-hercule/

## 構成

- `src/_includes/base.njk` — 共通部分（head、ヘッダ、ナビ、フッタ、ローディング画面）。ここを直すと全ページに反映されます。
- `src/index.njk` — トップページ（お知らせ一覧の枠）
- `src/notices/` — お知らせ1件につき1フォルダ（本文 `index.html` と写真を同じフォルダに置く）
- `src/concept.njk` / `src/item.njk` / `src/store.njk` — 静的3ページの本文
- `src/_data/sweets.json` — お菓子の商品データ（英名・和名・写真・説明）。並び順はファイル内の順序です。商品の追加・削除・並び替えはこのファイルの編集だけでできます。写真は `src/item-images/` に入れて、ファイル名を `image` に書いてください
- `src/_includes/sweets.njk` — 商品1件分の表示テンプレート
- `src/404.html` — 404ページ
- `assets/` — CSS・JS・画像・フォント（そのままコピーされます）
- `.github/workflows/deploy.yml` — push時にビルドしてPagesへデプロイ

## お知らせの追加・削除

追加は `src/notices/` に新しいフォルダを作り、その中に `index.html` を置きます。既存フォルダをコピーして名前を変えるのが簡単です。写真も同じフォルダに入れてください。削除はフォルダごと消すだけです。

フォルダ名: `2027-01-10-タイトル`（日付-タイトル）

中身:

```
---
date: 2027-01-10
updated: 2027-01-10
title: "1月 休業日のお知らせ"
---
<p>本文の段落です。</p>
<p><b>太字</b>も使えます。</p>
```

- 表示順は `updated`（更新日）の新しい順です。新しいお知らせは `updated` に今日の日付を入れてください。既存のお知らせを直して一番上に出したいときも、`updated` を今日の日付に変えます。
- `date` は表示される日付です。
- 本文は `<p>...</p>` で段落を分けます。空行を入れたいときは `<p><br></p>` です。
- 写真を入れる場合は、画像をそのお知らせのフォルダへアップロードし、既存お知らせの写真部分（`<div class="npf_row">...`）をコピーして、パスを `notices/フォルダ名/画像ファイル名` に差し替えてください。

GitHubのWeb画面からでも追加・編集・削除できます。保存（コミット）すると自動でビルド・公開されます（1〜2分程度）。

## ローカルでの確認（任意）

```
npm ci
npm run serve
```

## 履歴

- `v1-static-clone` タグ: Eleventy化前の静的HTML版（Tumblrテーマのクロール＋挿入タグ除去）。
