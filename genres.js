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

// 合う絵文字がないものは、自分で描いた SVG を使う
const svg = body => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const SOBA = svg('<path d="M3.5 14C3.5 7 7 3 12 3s8.5 4 8.5 11z" fill="#9b8b76"/><path d="M6 13c.5-4 2.5-7 6-7.500M9 13c.4-3 2-5 5-5M12.5 13c.3-2 2-3 5-2" fill="none" stroke="#5f5344" stroke-width="1.3" stroke-linecap="round"/><path d="M9.5 4.500l2 2.500M12.5 3.800l.5 3M15 5l-1 2.5" stroke="#1d2b22" stroke-width="1.5" stroke-linecap="round"/><rect x="1.5" y="13" width="21" height="7.5" rx="1.5" fill="#d9a05b"/><path d="M2 16.700h20M6 13v7.500M10 13v7.500M14 13v7.500M18 13v7.5" stroke="#8a5526" stroke-width="1"/>');
const UDON = svg('<path d="M3 11c0-4.5 4-7 9-7s9 2.5 9 7z" fill="#fffaf0"/><path d="M5 11c0-3 2-5 5-5M9 11c0-2 1.5-3.5 4.5-3.500M13.5 11c0-1.5 1.5-2.5 4.5-2" fill="none" stroke="#d3c39c" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="6.5" r="1.4" fill="#3f9b46"/><circle cx="15.5" cy="6" r="1.4" fill="#3f9b46"/><path d="M1.5 11h21c0 6-4 10-10.5 10S1.5 17 1.5 11z" fill="#2f6fc0"/><path d="M3 14.500h18" stroke="#fff" stroke-width="1.3"/>');
const SOUP_CURRY = svg('<path d="M1.5 10c0 7 4 11 10.5 11s10.5-4 10.5-11z" fill="#f3ece0"/><ellipse cx="12" cy="10" rx="10.5" ry="5.5" fill="#fff"/><ellipse cx="12" cy="10" rx="8.8" ry="4.2" fill="#d2691e"/><circle cx="8.5" cy="9" r="2.3" fill="#3f8f3a"/><circle cx="10.3" cy="8" r="1.6" fill="#58ad4f"/><path d="M13 11.500l5-3.5 1 2-4.5 2.500z" fill="#ffb02e"/>');
const UNAGI = svg('<rect x="1.5" y="4" width="21" height="16.5" rx="2" fill="#1f1a1a"/><rect x="3.5" y="6" width="17" height="12.5" rx="1" fill="#fffaf0"/><rect x="4.5" y="7" width="15" height="4.8" rx="1.5" fill="#8a4216"/><rect x="4.5" y="12.7" width="15" height="4.8" rx="1.5" fill="#8a4216"/><path d="M6 9.400h12M6 15.100h12" stroke="#d98a3d" stroke-width="1" stroke-dasharray="2 1.5"/>');

// アイコンの要素を作る
function iconOf({ icon }) {
  const el = document.createElement('span');
  el.className = /^\p{RI}{2}$/u.test(icon) ? 'icon flag' : 'icon';
  if (icon.startsWith('<svg')) el.innerHTML = icon; else el.textContent = icon;
  return el;
}

// ジャンルで探すときの検索語。書いていないものはラベルをそのまま使う
const QUERY = {
  麺: '麺類', かつ: 'とんかつ', 鍋: '鍋料理', 海鮮: '海鮮料理', 焼き魚: '焼き魚定食', 中華: '中華料理', 台湾: '台湾料理',
  スペイン: 'スペイン料理', メキシコ: 'メキシコ料理', 韓国: '韓国料理', タイ: 'タイ料理', ベトナム: 'ベトナム料理',
  インド: 'インド料理', ネパール: 'ネパール料理', トルコ: 'トルコ料理', パン: 'パン屋', ファスト: 'ファストフード',
};

// [アイコン, ラベル, 大分類, Google のタイプ名, 店名での判定]
// 店名での判定は、Google の分類がないか大まかなときだけ、上から順に使う
const GENRES = [
  ['🍜', 'ラーメン', 'noodle', ['ramen_restaurant'], /ラーメン|らーめん|らぁ?麺|拉麺|つけ麺|中華そば|油そば|まぜそば/],
  [SOBA, 'そば', 'noodle', [], /(?<!焼き?)そば|蕎麦/],
  [UDON, 'うどん', 'noodle', [], /うどん|饂飩|つるとんたん|丸亀製麺/],
  ['🍝', 'パスタ', 'noodle', [], /パスタ|スパゲ/],
  ['🥢', '麺', 'noodle', ['noodle_shop', 'chinese_noodle_restaurant']],
  ['🍣', '寿司', 'fish', ['sushi_restaurant'], /寿司|寿し|鮨|すし/],
  ['🦐', '海鮮', 'fish', ['seafood_restaurant', 'oyster_bar_restaurant', 'fish_and_chips_restaurant'], /海鮮|鮮魚|魚料理/],
  ['🐟', '焼き魚', 'fish', [], /焼き?魚|干物/],
  [UNAGI, 'うなぎ', 'fish', [], /うなぎ|鰻/],
  ['🍖', '焼肉', 'meat', ['yakiniku_restaurant', 'korean_barbecue_restaurant', 'barbecue_restaurant', 'mongolian_barbecue_restaurant'], /焼き?肉|ホルモン|牛たん|牛タン|ジンギスカン/],
  ['🥩', 'ステーキ', 'meat', ['steak_house'], /ステーキ|ハンバーグ|steak/i],
  ['🍢', '焼き鳥', 'meat', ['yakitori_restaurant'], /焼き?鳥|やきとり|鳥貴族/],
  ['🍗', '鶏料理', 'meat', ['chicken_restaurant', 'chicken_wings_restaurant'], /から揚げ|唐揚げ?|からあげ/],
  ['🐷', 'かつ', 'meat', ['tonkatsu_restaurant'], /かつ(?!お)|カツ(?!オ|カレー)|松のや/],
  ['🍔', 'バーガー', 'meat', ['hamburger_restaurant'], /バーガー|burger/i],
  ['🐮', '牛丼', 'meat', [], /牛丼|すき家|吉野家|なか卯|^松屋/],
  ['🍤', '天ぷら', 'japanese', [], /天ぷら|天麩羅|天婦羅|天丼|てんや/],
  ['🥞', 'お好み焼き', 'japanese', [], /お好み焼|もんじゃ|たこ焼/],
  ['🍲', '鍋', 'japanese', ['hot_pot_restaurant'], /しゃぶしゃぶ|すき焼|もつ鍋|ちゃんこ/],
  ['🏮', '居酒屋', 'japanese', ['japanese_izakaya_restaurant'], /居酒屋|酒場/],
  ['🍱', '弁当屋', 'japanese', [], /弁当|駅弁|惣菜|オリジン|ほっともっと|ほっかほっか/],
  ['🍚', '定食', 'japanese', [], /定食|食堂|やよい軒|大戸屋/],
  [SOUP_CURRY, 'スープカレー', 'asian', [], /スープカレー/],
  ['🇮🇳', 'インド', 'asian', ['indian_restaurant', 'north_indian_restaurant', 'south_indian_restaurant'], /インド/],
  ['🇳🇵', 'ネパール', 'asian', [], /ネパール/],
  ['🍛', 'カレー', 'asian', ['japanese_curry_restaurant'], /カレー|curry/i],
  ['🇹🇼', '台湾', 'asian', ['taiwanese_restaurant'], /台湾/],
  ['🇨🇳', '中華', 'chinese', ['chinese_restaurant', 'cantonese_restaurant', 'dumpling_restaurant', 'dim_sum_restaurant'], /中華|中国料理|餃子|飯店|菜館|麻辣/],
  ['🍕', 'ピザ', 'western', ['pizza_restaurant', 'pizza_delivery'], /ピザ|ピッツァ|ピッツェリア|pizza/i],
  ['🇮🇹', 'イタリアン', 'western', ['italian_restaurant'], /イタリア|トラットリア|trattoria/i],
  ['🇫🇷', 'フレンチ', 'western', ['french_restaurant', 'bistro'], /フレンチ|フランス料理|ビストロ|bistro/i],
  ['🇪🇸', 'スペイン', 'western', ['spanish_restaurant', 'tapas_restaurant', 'basque_restaurant'], /スペイン|パエリア/],
  ['🇲🇽', 'メキシコ', 'western', ['mexican_restaurant', 'taco_restaurant', 'burrito_restaurant', 'tex_mex_restaurant'], /メキシコ|メキシカン|タコス/],
  ['🇰🇷', '韓国', 'asian', ['korean_restaurant'], /韓国/],
  ['🇹🇭', 'タイ', 'asian', ['thai_restaurant'], /タイ料理/],
  ['🇻🇳', 'ベトナム', 'asian', ['vietnamese_restaurant'], /ベトナム/],
  ['🇹🇷', 'トルコ', 'asian', ['turkish_restaurant'], /トルコ/],
  ['🥙', 'ケバブ', 'asian', ['kebab_shop', 'gyro_restaurant', 'shawarma_restaurant'], /ケバブ/],
  ['☕', 'カフェ', 'cafe', ['cafe', 'coffee_shop', 'coffee_stand', 'coffee_roastery', 'tea_house', 'cat_cafe', 'dog_cafe', 'juice_shop'], /カフェ|珈琲|コーヒー|喫茶|caf[eé]|coffee/i],
  ['🥐', 'パン', 'cafe', ['bakery', 'sandwich_shop', 'bagel_shop'], /ベーカリー|サンドイッチ|bakery/i],
  ['🍰', 'スイーツ', 'cafe', ['pastry_shop', 'cake_shop', 'confectionery', 'dessert_shop', 'dessert_restaurant', 'ice_cream_shop', 'donut_shop', 'chocolate_shop', 'candy_store', 'acai_shop'], /クレープ|スイーツ|甘味/],
  ['🍺', 'バー', 'other', ['bar', 'pub', 'wine_bar', 'cocktail_bar', 'irish_pub', 'gastropub', 'sports_bar', 'lounge_bar', 'beer_garden', 'brewery', 'brewpub', 'bar_and_grill']],
  ['🍟', 'ファスト', 'other', ['fast_food_restaurant']],
  ['🍳', 'ファミレス', 'western', ['family_restaurant']],
  // 大まかな分類。店名でもっと具体的に分かるなら、そちらを優先する
  ['🍴', '洋食', 'western', ['western_restaurant', 'european_restaurant', 'american_restaurant'], /洋食/],
  ['🇯🇵', '和食', 'japanese', ['japanese_restaurant'], /割烹|懐石|和食|日本料理|小料理/],
].map(([icon, label, group, types, name]) => ({
  icon, label, group, color: COLOR[group], types, name, query: QUERY[label] ?? label,
}));

// 一覧には出さないが、地図では国旗で示す国
const FLAGS = {
  greek: '🇬🇷', german: '🇩🇪', bavarian: '🇩🇪', british: '🇬🇧', irish: '🇮🇪', portuguese: '🇵🇹', russian: '🇷🇺', ukrainian: '🇺🇦',
  polish: '🇵🇱', austrian: '🇦🇹', swiss: '🇨🇭', belgian: '🇧🇪', dutch: '🇳🇱', danish: '🇩🇰', hungarian: '🇭🇺', czech: '🇨🇿',
  croatian: '🇭🇷', romanian: '🇷🇴', brazilian: '🇧🇷', peruvian: '🇵🇪', argentinian: '🇦🇷', chilean: '🇨🇱', colombian: '🇨🇴',
  cuban: '🇨🇺', australian: '🇦🇺', indonesian: '🇮🇩', malaysian: '🇲🇾', filipino: '🇵🇭', burmese: '🇲🇲', cambodian: '🇰🇭',
  sri_lankan: '🇱🇰', bangladeshi: '🇧🇩', pakistani: '🇵🇰', afghani: '🇦🇫', persian: '🇮🇷', lebanese: '🇱🇧', israeli: '🇮🇱',
  moroccan: '🇲🇦', ethiopian: '🇪🇹', hawaiian: '🌺',
};

// この分類なら、店名がここに挙げたジャンルに当てはまるときだけ、そちらを優先する
const REFINE = {
  italian_restaurant: ['パスタ', 'ピザ'],
  seafood_restaurant: ['焼き魚', 'うなぎ'],
  noodle_shop: ['ラーメン', 'そば', 'うどん'],
  japanese_curry_restaurant: ['スープカレー'],
  indian_restaurant: ['スープカレー'],
  chinese_restaurant: ['台湾'],
};

const BROAD = new Set(['western_restaurant', 'european_restaurant', 'american_restaurant', 'japanese_restaurant']);
const GENERIC = new Set(['restaurant', 'food', 'point_of_interest', 'establishment', 'meal_takeaway', 'meal_delivery']);
const OTHER_FOOD = new Set(['cafeteria', 'deli', 'diner', 'food_court', 'salad_shop', 'snack_bar', 'hot_dog_stand', 'winery', 'hookah_bar']);
const UNKNOWN = { icon: '❔', label: 'ジャンル不明', color: COLOR.other };

// 飲食店でない(ホテルや百貨店など)なら null を返す
function genreOf({ primaryType, types = [], typeName = '', name = '' }) {
  const byPrimary = GENRES.find(g => g.types.includes(primaryType));
  if (byPrimary && !BROAD.has(primaryType)) {
    return GENRES.find(g => REFINE[primaryType]?.includes(g.label) && g.name.test(name)) || byPrimary;
  }
  const isGeneric = !primaryType || GENERIC.has(primaryType);
  if (!byPrimary && !isGeneric) {
    const isFood = primaryType.endsWith('_restaurant') || OTHER_FOOD.has(primaryType);
    if (!isFood) return null;
    const flag = FLAGS[primaryType.replace(/_restaurant$/, '')];
    return { icon: flag ?? '🍽', label: typeName || 'その他', color: flag ? COLOR.asian : COLOR.other };
  }
  return GENRES.find(g => g.name?.test(name))
    || byPrimary
    || GENRES.find(g => g.types.some(t => types.includes(t)))
    || UNKNOWN;
}
