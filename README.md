# 三幸学園写真部

写真部の活動紹介サイトです。活動概要・活動日時・受賞作品・ギャラリー・入部フォームを掲載しています。

## GitHub Pages

このリポジトリはGitHub Pagesの公開元に `main` ブランチのルートを選ぶ構成です。リポジトリの **Settings → Pages → Build and deployment** で、Sourceを **Deploy from a branch**、Branchを **main**、フォルダーを **/(root)** に設定してください。`index.html` が公開ページとして読み込まれます。

## ファイル構成

- `index.html` — GitHub Pagesのトップページ
- `src/styles.css` — レイアウトとデザイン
- `src/app.js` — ナビゲーション、写真表示、フォーム処理
- `.nojekyll` — PagesでのJekyll処理を無効化

写真とWebフォントの表示にはインターネット接続が必要です。

## 入部フォーム

現在はフォーム入力内容をメールアプリに渡す構成です。公開前に `src/app.js` の `photoclub@example.com` を実際の連絡先に置き換えてください。サーバーでフォームを受け付ける場合は、送信処理の接続が別途必要です。
