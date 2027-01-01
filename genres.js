// ジャンル定義。地図(index.html)と使い方ページ(guide.html)の両方で使う。
// ここを変えると分類や見た目が変わる
// 色は大分類(肉・魚・麺…)、ラベルは細かいジャンル
const COLOR = {
  meat: '#b3261e', fish: '#1463a5', noodle: '#9a5b00', japanese: '#4d6b1f',
  chinese: '#a12a5e', western: '#6a3fa0', asian: '#00705f', cafe: '#75513a', other: '#5c636a',
};
const GROUP_NAMES = {
  meat: '肉', fish: '魚', noodle: '麺', japanese: '和食', chinese: '中華',
  western: '洋食', asian: 'アジア・カレー', cafe: 'カフェ・パン', other: 'その他',
};
const GENRES = [
  // [アイコン, ラベル, 大分類, Google のタイプ名]
  ['🥩', '焼肉', 'meat', ['yakiniku_restaurant', 'korean_barbecue_restaurant', 'barbecue_restaurant']],
  ['🥩', 'ステーキ', 'meat', ['steak_house']],
  ['🍗', '焼き鳥', 'meat', ['yakitori_restaurant']],
  ['🍗', '鶏料理', 'meat', ['chicken_restaurant', 'chicken_wings_restaurant']],
  ['🐷', 'とんかつ', 'meat', ['tonkatsu_restaurant']],
  ['🍔', 'バーガー', 'meat', ['hamburger_restaurant']],
  ['🍣', '寿司', 'fish', ['sushi_restaurant']],
  ['🐟', '魚料理', 'fish', ['seafood_restaurant', 'oyster_bar_restaurant']],
  ['🍜', 'ラーメン', 'noodle', ['ramen_restaurant']],
  ['🍜', '麺', 'noodle', ['noodle_shop', 'chinese_noodle_restaurant']],
  ['🍛', 'カレー', 'asian', ['japanese_curry_restaurant', 'indian_restaurant', 'north_indian_restaurant', 'south_indian_restaurant']],
  ['🏮', '居酒屋', 'japanese', ['japanese_izakaya_restaurant']],
  ['🍲', '鍋', 'japanese', ['hot_pot_restaurant']],
  ['🥟', '中華', 'chinese', ['chinese_restaurant', 'cantonese_restaurant', 'dumpling_restaurant', 'dim_sum_restaurant', 'taiwanese_restaurant']],
  ['🍕', 'ピザ', 'western', ['pizza_restaurant']],
  ['🍝', 'イタリアン', 'western', ['italian_restaurant']],
  ['🍷', 'フレンチ', 'western', ['french_restaurant', 'bistro']],
  ['🥘', 'スペイン', 'western', ['spanish_restaurant', 'tapas_restaurant']],
  ['🌶', '韓国', 'asian', ['korean_restaurant']],
  ['🍤', 'タイ', 'asian', ['thai_restaurant']],
  ['🍜', 'ベトナム', 'asian', ['vietnamese_restaurant']],
  ['☕', 'カフェ', 'cafe', ['cafe', 'coffee_shop', 'tea_house']],
  ['🥐', 'パン', 'cafe', ['bakery', 'sandwich_shop', 'bagel_shop']],
  ['🍺', 'バー', 'other', ['bar', 'pub', 'wine_bar', 'cocktail_bar']],
  ['🍟', 'ファスト', 'other', ['fast_food_restaurant']],
  ['🍳', 'ファミレス', 'western', ['family_restaurant']],
  // 大まかなタイプは最後に置き、具体的なものを優先する
  ['🍴', '洋食', 'western', ['western_restaurant']],
  ['🍚', '和食', 'japanese', ['japanese_restaurant']],
].map(([icon, label, group, types]) => ({ icon, label, group, color: COLOR[group], types }));
