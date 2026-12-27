import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["menya-tsuki", "kita", "麺屋 月（下鴨）", "ラーメン", 35.043673637847064, 135.76640368074843, "京都市左京区下鴨西半木町88 フジイビル1F", "https://tabelog.com/kyoto/A2601/A260503/26044577/", "https://tabelog.com/kyoto/A2601/A260503/26044577/dtlrvwlst/", "11:00〜14:30（L.O.14:15）、17:00〜翌1:30（L.O.翌1:00）。不定休。", "素旨辛油そば（特々）", 950, 204, "府立大学前", 3, "2026年8月の通常注文。旧店・めんや龍神とは別の店。4月の並600円は最新額を確認できず不使用。", "https://tabelog.com/kyoto/A2601/A260503/26044577/dtlmap/", "2026年8月の税込実食額"],
["saintmarc-kitayama", "daikoku-bus", "ベーカリーレストラン サンマルク 京都北山通り店", "パン", 35.051560737042934, 135.78604967965256, "京都市左京区松ヶ崎小脇町4-1", "https://www.saint-marc-hd.com/saintmarc/shop/81/", "https://www.saint-marc-hd.com/saintmarc/shop/81/menu/category/morning/", "通常9:00〜23:00（L.O.22:00）。朝食9:00〜11:00、当支店L.O.10:45。年末年始は公式確認。", "フライドエッグプレート（平日朝食）", 1078, "kita8", "松ヶ崎大黒天", 2, "通常平日朝の税込額。卵の主菜・焼きたてパン・飲物。土日祝等、休日価格は税込1298円。マーガリンは追加料金、年末年始特別営業は別。", "https://tabelog.com/kyoto/A2601/A260303/26003742/dtlmap/", "店舗別公式メニュー・税込", [{"days": [1, 2, 3, 4, 5], "opens": 540, "closes": 645}]]
];
export const shops68=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices68=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit68=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
