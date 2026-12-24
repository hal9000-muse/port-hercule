# PORT HERCULE 静的サイト

https://port-hercule.jp （Tumblr版）と並行する、GitHub Pages用の静的サイトです。
Tumblr固有のタグ・スクリプト・コントロール要素を除いた、素のHTML/CSS/JSで構成しています。

## 構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | トップページ（ヒーロースライド＋お知らせ） |
| `concept/index.html` | コンセプト |
| `item/index.html` | お菓子のご紹介 |
| `store/index.html` | 店舗情報 |
| `assets/css/style.css` | スタイル（色は冒頭の `--turquoise` などで一括変更可） |
| `assets/js/main.js` | メニュー開閉とヒーロースライド（ライブラリなし） |

## お知らせの追加

`index.html` の `<article class="news-article">` ブロックを1つコピーし、
日付（`.news-date`）・見出し（`.news-title`）・本文（`.news-body` 内の `<p>`）・
写真（`.news-photos` 内の `<figure>`）を書き換えて、先頭に置いてください。
完売などの斜線は `<s>…</s>` で付けられます。

## 公開

GitHub Pages（mainブランチのルート）で公開します。
独自ドメインへ切り替える場合は、リポジトリの Settings → Pages で
Custom domain にドメインを設定し、DNS側でGitHub Pagesへ向けます。
