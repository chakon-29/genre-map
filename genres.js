// ジャンル定義。地図(index.html)と使い方ページ(guide.html)の両方で使う。
// 色は大分類(肉・魚・麺…)、ラベルは細かいジャンル
const COLOR = {
  meat: '#b3261e', fish: '#1463a5', noodle: '#9a5b00', japanese: '#4d6b1f',
  chinese: '#a12a5e', western: '#6a3fa0', asian: '#00705f', cafe: '#75513a', other: '#5c636a',
};
const GROUP_NAMES = {
  meat: '肉', fish: '魚', noodle: '麺', japanese: '和食', chinese: '中華',
  western: '洋食', asian: 'アジア・カレー', cafe: 'カフェ・パン・甘いもの', other: 'その他',
};

// ジャンルで探すときの検索語。書いていないものはラベルをそのまま使う
const QUERY = {
  麺: '麺類', かつ: 'とんかつ', 鍋: '鍋料理', '弁当・惣菜': '弁当', 中華: '中華料理', スペイン: 'スペイン料理',
  メキシコ: 'メキシコ料理', 韓国: '韓国料理', タイ: 'タイ料理', ベトナム: 'ベトナム料理', パン: 'パン屋', ファスト: 'ファストフード',
};

// [アイコン, ラベル, 大分類, Google のタイプ名, 店名での判定]
// 店名での判定は、Google の分類がないか「和食」のように大まかなときだけ、上から順に使う
const GENRES = [
  ['🍜', 'ラーメン', 'noodle', ['ramen_restaurant'], /ラーメン|らーめん|らぁ?麺|拉麺|つけ麺|中華そば|油そば|まぜそば/],
  ['🍜', 'そば', 'noodle', [], /(?<!焼き?)そば|蕎麦/],
  ['🍜', 'うどん', 'noodle', [], /うどん|饂飩|つるとんたん|丸亀製麺/],
  ['🍜', '麺', 'noodle', ['noodle_shop', 'chinese_noodle_restaurant']],
  ['🍣', '寿司', 'fish', ['sushi_restaurant'], /寿司|寿し|鮨|すし/],
  ['🐟', 'うなぎ', 'fish', [], /うなぎ|鰻/],
  ['🐟', '魚料理', 'fish', ['seafood_restaurant', 'oyster_bar_restaurant', 'fish_and_chips_restaurant'], /海鮮|鮮魚|魚料理|干物/],
  ['🥩', '焼肉', 'meat', ['yakiniku_restaurant', 'korean_barbecue_restaurant', 'barbecue_restaurant', 'mongolian_barbecue_restaurant'], /焼き?肉|ホルモン|牛たん|牛タン|ジンギスカン/],
  ['🥩', 'ステーキ', 'meat', ['steak_house'], /ステーキ|ハンバーグ|steak/i],
  ['🍗', '焼き鳥', 'meat', ['yakitori_restaurant'], /焼き?鳥|やきとり|鳥貴族/],
  ['🍗', '鶏料理', 'meat', ['chicken_restaurant', 'chicken_wings_restaurant'], /から揚げ|唐揚げ?|からあげ/],
  ['🐷', 'かつ', 'meat', ['tonkatsu_restaurant'], /かつ(?!お)|カツ(?!オ|カレー)|松のや/],
  ['🍔', 'バーガー', 'meat', ['hamburger_restaurant'], /バーガー|burger/i],
  ['🐮', '牛丼', 'meat', [], /牛丼|すき家|吉野家|なか卯|^松屋/],
  ['🍤', '天ぷら', 'japanese', [], /天ぷら|天麩羅|天婦羅|天丼|てんや/],
  ['🍳', 'お好み焼き', 'japanese', [], /お好み焼|もんじゃ|たこ焼/],
  ['🍲', '鍋', 'japanese', ['hot_pot_restaurant'], /しゃぶしゃぶ|すき焼|もつ鍋|ちゃんこ/],
  ['🏮', '居酒屋', 'japanese', ['japanese_izakaya_restaurant'], /居酒屋|酒場/],
  ['🍱', '弁当・惣菜', 'japanese', [], /弁当|惣菜|オリジン|ほっともっと/],
  ['🍱', '定食', 'japanese', [], /定食|食堂|やよい軒|大戸屋/],
  ['🍛', 'カレー', 'asian', ['japanese_curry_restaurant', 'indian_restaurant', 'north_indian_restaurant', 'south_indian_restaurant', 'sri_lankan_restaurant', 'pakistani_restaurant', 'bangladeshi_restaurant'], /カレー|curry|インド料理|ネパール/i],
  ['🥟', '中華', 'chinese', ['chinese_restaurant', 'cantonese_restaurant', 'dumpling_restaurant', 'dim_sum_restaurant', 'taiwanese_restaurant'], /中華|中国料理|餃子|飯店|菜館|麻辣/],
  ['🍕', 'ピザ', 'western', ['pizza_restaurant', 'pizza_delivery'], /ピザ|ピッツァ|ピッツェリア|pizza/i],
  ['🍝', 'イタリアン', 'western', ['italian_restaurant'], /イタリア|トラットリア|パスタ|スパゲ|trattoria/i],
  ['🍷', 'フレンチ', 'western', ['french_restaurant', 'bistro'], /フレンチ|フランス料理|ビストロ|bistro/i],
  ['🥘', 'スペイン', 'western', ['spanish_restaurant', 'tapas_restaurant', 'basque_restaurant'], /スペイン|パエリア/],
  ['🌮', 'メキシコ', 'western', ['mexican_restaurant', 'taco_restaurant', 'burrito_restaurant', 'tex_mex_restaurant'], /メキシコ|メキシカン|タコス/],
  ['🌶', '韓国', 'asian', ['korean_restaurant'], /韓国/],
  ['🍤', 'タイ', 'asian', ['thai_restaurant'], /タイ料理/],
  ['🍜', 'ベトナム', 'asian', ['vietnamese_restaurant'], /ベトナム/],
  ['🥙', 'ケバブ', 'asian', ['kebab_shop', 'turkish_restaurant', 'gyro_restaurant', 'shawarma_restaurant'], /ケバブ/],
  ['☕', 'カフェ', 'cafe', ['cafe', 'coffee_shop', 'coffee_stand', 'coffee_roastery', 'tea_house', 'cat_cafe', 'dog_cafe', 'juice_shop'], /カフェ|珈琲|コーヒー|喫茶|caf[eé]|coffee/i],
  ['🥐', 'パン', 'cafe', ['bakery', 'sandwich_shop', 'bagel_shop'], /ベーカリー|サンドイッチ|bakery/i],
  ['🍰', 'スイーツ', 'cafe', ['pastry_shop', 'cake_shop', 'confectionery', 'dessert_shop', 'dessert_restaurant', 'ice_cream_shop', 'donut_shop', 'chocolate_shop', 'candy_store', 'acai_shop'], /クレープ|スイーツ|甘味/],
  ['🍺', 'バー', 'other', ['bar', 'pub', 'wine_bar', 'cocktail_bar', 'irish_pub', 'gastropub', 'sports_bar', 'lounge_bar', 'beer_garden', 'brewery', 'brewpub', 'bar_and_grill']],
  ['🍟', 'ファスト', 'other', ['fast_food_restaurant']],
  ['🍳', 'ファミレス', 'western', ['family_restaurant']],
  // 大まかな分類。店名でもっと具体的に分かるなら、そちらを優先する
  ['🍴', '洋食', 'western', ['western_restaurant', 'european_restaurant', 'american_restaurant'], /洋食/],
  ['🍚', '和食', 'japanese', ['japanese_restaurant'], /割烹|懐石|和食|日本料理|小料理/],
].map(([icon, label, group, types, name]) => ({
  icon, label, group, color: COLOR[group], types, name, query: QUERY[label] ?? label,
}));

const BROAD = new Set(['western_restaurant', 'european_restaurant', 'american_restaurant', 'japanese_restaurant']);
const GENERIC = new Set(['restaurant', 'food', 'point_of_interest', 'establishment', 'meal_takeaway', 'meal_delivery']);
const OTHER_FOOD = new Set(['cafeteria', 'deli', 'diner', 'food_court', 'salad_shop', 'snack_bar', 'hot_dog_stand', 'winery', 'hookah_bar']);
const UNKNOWN = { icon: '❔', label: 'ジャンル不明', color: COLOR.other };

// 飲食店でない(ホテルや百貨店など)なら null を返す
function genreOf({ primaryType, types = [], typeName = '', name = '' }) {
  const byPrimary = GENRES.find(g => g.types.includes(primaryType));
  if (byPrimary && !BROAD.has(primaryType)) return byPrimary;
  const isGeneric = !primaryType || GENERIC.has(primaryType);
  if (!byPrimary && !isGeneric) {
    const isFood = primaryType.endsWith('_restaurant') || OTHER_FOOD.has(primaryType);
    return isFood ? { icon: '🍽', label: typeName || 'その他', color: COLOR.other } : null;
  }
  return GENRES.find(g => g.name?.test(name))
    || byPrimary
    || GENRES.find(g => g.types.some(t => types.includes(t)))
    || UNKNOWN;
}
