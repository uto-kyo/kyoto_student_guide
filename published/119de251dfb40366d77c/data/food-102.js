import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["konishi-matsugasaki", "matsu", "お食事 こにし", "定食", 35.04828393784958, 135.78347918078302, "京都市左京区松ケ崎小竹藪町28-17", "https://tabelog.com/kyoto/A2601/A260303/26041864/", "https://tabelog.com/kyoto/A2601/A260303/26041864/dtlrvwlst/B533481176/", "平日11:00〜13:00／17:00〜19:00の掲載。土日祝休。", "豚しょうが焼定食（昼の注文例）", 850, "eizan", "一乗寺", null, "2026年8月の注文価格。叡山電車一乗寺駅から店舗掲載579m（歩行距離ではない）。左京区総合庁舎周辺の住宅側。", "https://tabelog.com/kyoto/A2601/A260303/26041864/dtlmap/", "2026年の実注文額（本文に税込の語なし）"],
["jugem-yamabana", "matsu", "ジュゲム", "定食", 35.051732237849365, 135.78966682081352, "京都市左京区山端川岸町48-3", "https://tabelog.com/kyoto/A2601/A260303/26012132/", "https://tabelog.com/kyoto/A2601/A260303/26012132/dtlrvwlst/B540564166/", "月〜土09:00〜20:30の掲載。日曜休。日替わりはランチ。", "日替わりランチ（実注文例）", 1000, "eizan", "修学院", 3, "2026年12月の土曜の注文額。古い900円の口コミは採用しない。日替わりで内容は変動。", "https://tabelog.com/kyoto/A2601/A260303/26012132/dtlmap/", "2026年12月の実注文額（本文に税込の語なし）"],
["tomatobatake-takano", "chayama", "キッチンとまと畑", "弁当", 35.0402779378543, 135.78232202070296, "京都市左京区高野東開町9", "https://tabelog.com/kyoto/A2601/A260302/26014276/", "https://kyoto-taketo.com/2026/09/11/cuisine-376/", "2026年9月の店頭取材では11:00〜21:00。曜日は他掲載と不一致のため店頭確認。", "出町柳弁当（持ち帰り）", 1150, "eizan", "茶山・京都芸術大学", 10, "2026年9月の店頭税込購入例。別売のみそ汁や宅配価格を含まない。より安い定番価格・営業時間の最新変更は未確認。", "https://tabelog.com/kyoto/A2601/A260302/26014276/dtlmap/", "2026年の店頭購入で税込と明記"]
];
export const shops102=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices102=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit102=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
