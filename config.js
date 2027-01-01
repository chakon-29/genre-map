// Google Maps の APIキーを '' の間に貼る。空ならサンプル表示になる。
// このファイルは誰でも見られるので、キーに次の制限をかけてから貼ること:
//   - 使えるサイト: https://chakon-29.github.io/*
//   - 使える API: Maps JavaScript API, Places API (New), Places UI Kit
//   - 1日あたりの利用上限
window.GOOGLE_MAPS_API_KEY = 'AIzaSyAjwR4vltpwK-FYuJ0U8y3l6HJe2KL-nHs';

// 写真と検索の回数を数えて止める Firebase の設定。enabled が false のうちは制限なし
window.USAGE_COUNTER = {
  enabled: false,
  projectId: 'genre-map-counter',
  apiKey: 'AIzaSyCo9XSNAbPS4OxjooF6F0yG78_QNREvmF4',
};
