// © OpenStreetMap contributors (ODbL)　代表点。入口・徒歩経路は未確認。
const checked='2026-12-26';
export const shops08=[], prices08={};
function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key;
  shops08.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  prices08[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}
const ohshoWest={genre:'中華',amount:638,source:'https://www.ohsho.co.jp/menu/west/'};
const sukiyaRef={genre:'丼',amount:480,source:'https://www.sukiya.jp/menu/in/gyudon/100100/index.html'};
const yoshinoyaRef={genre:'丼',amount:498,source:'https://www.yoshinoya.com/menu/gyudon/gyu-don/'};

// Batch 1: 松ヶ崎・一乗寺・修学院・北白川
add('sukiya-kitashirakawa','demachi','すき家 北白川店',['n1715351781',35.036458,135.7914844],
  '京都市左京区北白川上終町7','白川通沿い、市バス「上終町・瓜生山学園京都芸術大学前」付近','4:00〜翌3:00',
  'https://www.sukiya.jp/menu/in/gyudon/100100/index.html',['丼'],
  '牛丼 並盛','店内の公式共通税込額。22時〜翌5時は深夜料金7％加算。北白川店の店頭実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:sukiyaRef});

add('daigin','demachi','お食事処 白川大銀',['n5012404222',35.0321851,135.7920687],
  '京都市左京区北白川上別当町4','北白川小学校前（白川通東入、住宅街）','11:00〜15:00、17:00〜21:00。日曜休',
  'https://yasumesi.com/archives/restaurant/restaurant-32143/',['うどん','丼','定食'],
  'きつねうどん','過去掲載時の税込額。玉子丼・焼めし各550円、親子丼630円の記録あり。現行価格は店頭確認が必要。',
  {basis:'地域掲載・過去の価格',historical:{amount:550,asOf:'2023-01-18',source:'https://yasumesi.com/archives/restaurant/restaurant-32143/'}});

add('wanpu','matsu','王府',['n13990209561',35.0502144,135.7916721],
  '京都市左京区山端壱町田町8-77','松ヶ崎駅から東へ1km以上。叡電修学院駅から徒歩約2分。叡電利用時の運賃は別途。',null,
  'https://kyotopi.jp/articles/3qZEL',['中華','定食','ラーメン'],
  'ラーメンセットB（ラーメン・唐揚げ・ライス）','取材記事掲載の税込額。学生証提示で定食150円引きの記載あり（通常価格と区別、現行条件は店頭確認が必要）。',
  {basis:'地域取材・税込',evidence:{kind:'article',source:'https://kyotopi.jp/articles/3qZEL',asOf:'2026-04-13',amount:1000,genre:'中華'}});

add('ohsho-kitashirakawa','matsu','餃子の王将 北白川店',['w377407633',35.0389859,135.7914197],
  '京都市左京区一乗寺築田町98-1','白川通沿い（松ヶ崎駅から南東へ1km以上）','11:00〜23:30（L.O.23:00、2026-12-31改定）',
  'https://map.ohsho.co.jp/b/ohsho/info/1075/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('ohsho-takaragaike','matsu','餃子の王将 宝ヶ池店',['n1309883544',35.0652114,135.782618],
  '京都市左京区岩倉南桑原町51-2','地下鉄国際会館駅から徒歩3分（松ヶ崎の北側）','10:30〜23:00（L.O.22:30）',
  'https://map.ohsho.co.jp/b/ohsho/info/1091/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('yoshinoya-rakuhoku','kitayama','吉野家 京都洛北店',['n1717929126',35.0442512,135.7711289],
  '京都市左京区下鴨本町12-3 洛北ビル','北大路通・下鴨本通交差点付近（松ヶ崎・北山南側）',null,
  'https://stores.yoshinoya.com/yoshinoya/spot/detail?code=ysn_042548',['丼'],
  '牛丼 並盛','店内の公式共通税込額。京都洛北店の店頭実価格・深夜加算は要確認。',
  {basis:'公式共通メニュー・税込',reference:yoshinoyaRef});
