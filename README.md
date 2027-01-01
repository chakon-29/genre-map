# ジャンルマップ

飲食店のジャンル(ラーメン、焼肉、寿司など)が、地図を見ただけで分かるWebアプリ。

- `index.html`: アプリ本体
- `genres.js`: ジャンルの分類、アイコン、色
- `chains.js`: チェーン店の名前の一覧と、店名での見分け方
- `guide.html`: 使い方ページ
- `firestore.rules`: 写真と検索の、月ごとの回数制限のルール。Firebase に貼る
- `config.js`: Google Maps の APIキーと、回数を数える Firebase の設定。空ならサンプル(架空のお店)を表示する

キーは公開されるので、`config.js` に書いた制限をかけてから貼ること。
