# PORT HERCULE 静的サイト

https://port-hercule.jp （Tumblr版）と並行する、GitHub Pages用の静的サイトです。

元のテーマのHTML・CSS・JS・画像をそのまま取り込み、Tumblrが挿入する
コントロール用iframe・解析タグ・広告・アプリリンク・トラッキングを除去し、
アセットと内部リンクを相対パスに書き換えた構成です。

## 構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | トップページ（スライドショー＋お知らせ10件） |
| `concept/index.html` | コンセプト |
| `item/index.html` | お菓子のご紹介 |
| `store/index.html` | 店舗情報 |
| `assets/css/theme.css` | テーマのカスタムCSS（元はHTML内インライン） |
| `assets/css/main-min.css` | テーマ基盤（Optica）のCSS |
| `assets/js/theme.js` | スライドショー・メニュー等のテーマJS（元はHTML内インライン） |
| `assets/img/` `assets/fonts/` | 画像・フォント一式 |

jQuery / slick / PhotoSwipe も `assets/` 配下に同梱しているため、
外部CDNに依存しません（Googleマップ埋め込みとInstagram・LINEリンクを除く）。

## お知らせの追加

`index.html` 内の `<article …>` ブロックを1つコピーし、日付・本文・写真を
書き換えて先頭に置いてください。写真は `assets/img/` に置き、`src` と
`data-big-photo` をそのパスにします。

## 公開

GitHub Pages（mainブランチのルート）で公開します。
独自ドメインへ切り替える場合は、リポジトリの Settings → Pages で
Custom domain にドメインを設定し、DNS側でGitHub Pagesへ向けます。
