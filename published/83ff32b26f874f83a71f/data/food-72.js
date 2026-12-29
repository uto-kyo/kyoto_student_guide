import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["piccata-chayama", "chayama", "ピカタ（PICCATA）", "洋食", 35.036910927858074, 135.78747022066534, "京都市左京区田中東高原町34 1F", "https://tabelog.com/kyoto/A2601/A260302/26019213/", "https://kyotopi.jp/articles/restaurant-piccata", "11:30〜14:30／17:30〜20:00（夜L.O.）。木曜、祝日休。", "サービスランチ（昼・内容日替わり）", 990, 204, "伊織町", 1, "2026年8月の店舗取材で確認した通常価格。チキンカツ等の内容は日替わり。叡山電鉄茶山・京都芸術大学駅からは徒歩約5分。", "https://tabelog.com/kyoto/A2601/A260302/26019213/dtlmap/", "2026年8月の店舗メニュー取材・税込", [{"days": [0, 1, 2, 3, 5, 6], "opens": 690, "closes": 870}]],
["kyoukatei-tower", "kyoto", "中華ダイニング きょうか亭 京都タワー店", "中華", 34.9875514, 135.7592807, "京都市下京区東塩小路町721-1 京都タワービル北新館1階", "https://kyoukatei.owst.jp/", "https://kyoukatei.owst.jp/foods", "平日・祝日11:00〜15:00／17:00〜23:00、土日11:00〜23:00。料理L.O.昼14:00・夜22:00。", "炒飯（通常一皿）", 715, "karasuma", "京都", 1, "現行公式料理一覧の税込715円を採用。古いトップ紹介の650円は使わない。地下鉄2番出口。昼限定メニューと同じ提供とは保証しない。", "https://kyoukatei.owst.jp/map", "店舗別公式料理一覧・税込"]
];
export const shops72=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices72=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit72=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
