import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["rindo-sanjo", "castle", "洋食 りんどう", "定食", 35.0081119978641, 135.74894595040146, "京都市中京区三条大宮町267", "https://tabelog.com/kyoto/A2601/A260203/26039642/", "https://tabelog.com/kyoto/A2601/A260203/26039642/dtlrvwlst/B529258976/", "昼の日替わり。店頭看板と当日の営業を確認。", "日替わりランチ（チキンカツの日の実注文例）", 980, "tozai", "二条城前", 6, "2026年の実食掲載。主菜は日替わり。夜や同額の保証はしない。徒歩約6分は公開地図案内、喫煙区分の最新表示は未確認。", "https://tabelog.com/kyoto/A2601/A260203/26039642/dtlmap/", "2026年の実注文表示額（本文に税込の語なし）"],
["takamatsu-bivi-nijo", "nijo", "麺匠たか松 BiVi二条店", "ラーメン", 35.01051796786012, 135.74125807043114, "京都市中京区西ノ京栂尾町107 BiVi二条1F", "https://www.e-bivi.com/nijyo/shop/index.jsp?bf=1&fmt=1&shopid=2044", "https://kyotopi.jp/articles/takamatshu-nijo.amp", "10:30〜22:00（L.O.21:30）。施設の休館・年末年始を確認。", "つけ麺（並盛・店内）", 950, "tozai", "二条", null, "2026年夏のBiVi二条店メニュー確認。大盛1,100円・限定・他支店は別。地下鉄東西線二条駅のJR連絡通路から施設内1階。", "https://tabelog.com/kyoto/A2601/A260203/26043111/dtlmap/", "2026年の個店公開取材表示額（本文に税込の語なし）"],
["kairikiya-nishinokyo", "nishioji-oike", "ラーメン魁力屋 西大路西ノ京店", "ラーメン", 35.014516797854476, 135.73152160047837, "京都市中京区西ノ京南上合町41", "https://shop.kairikiya.co.jp/stores/58", "https://www.kairikiya.co.jp/menu/2", "通常10:30〜24:00（L.O.23:45）。特別時間は個店公式。", "京都背脂醤油ラーメン（並・店内）", 869, 202, "太子道", null, "公式A区分の税込。西大路西ノ京店は公式B区分一覧に含まれない。キャンペーン、持ち帰り、他支店とは別。市バス202号の太子道。", "https://tabelog.com/kyoto/A2601/A260203/26033998/dtlmap/", "店舗別区分を確認した公式税込"]
];
export const shops101=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices101=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit101=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
