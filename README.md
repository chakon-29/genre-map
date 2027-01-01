# ジャンルマップ

飲食店のジャンル(ラーメン、焼肉、寿司など)が、地図を見ただけで分かるWebアプリ。

- `index.html`: アプリ本体
- `genres.js`: ジャンルの分類、アイコン、色
- `guide.html`: 使い方ページ
- `firestore.rules`: 写真の枚数制限(33枚/日、余りは繰り越し、月990枚まで)のルール。Firebase に貼る
- `config.js`: Google Maps の APIキーと、写真の枚数を数える Firebase の設定。空ならサンプル(架空のお店)を表示する

キーは公開されるので、`config.js` に書いた制限をかけてから貼ること。
