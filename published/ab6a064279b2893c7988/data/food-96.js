import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["koetsuchaya-takagamine", "foodarea-kamigamo", "光悦茶家", "そば", 35.054131327828586, 135.7292000508801, "京都市北区鷹峯光悦町46", "https://www.kyoto-kankou.or.jp/info_search/1123", "https://www.kyoto-kankou.or.jp/info_search/1123", "昼11:00〜16:00の掲載。火曜休（祝日営業、11月の扱いは観光連盟案内）。年末ほか例外は来店前に確認。", "そば（掲載範囲の下限・店内）", 800, "kyotoBusNorth1", "鷹峯源光庵前", 3, "京都府観光連盟のそば800〜1,100円の下限。ざる・辛味・鴨の個別額は断定しない。古い650円表示・甘味600円とは別。", "https://tabelog.com/kyoto/A2601/A260503/26001702/dtlmap/", "京都府観光連盟の食事表示額（本文に税込の語なし）"],
["koka-omiyahonten", "foodarea-kamigamo", "中華料理 紅華 京都大宮本店", "中華", 35.05550312783384, 135.74847189088047, "京都市北区大宮南椿原町21-3", "https://page.line.me/758kqdpo", "https://www.life-info.co.jp/ko__ka/", "火曜・第3水曜休。店舗掲載11:00〜22:30（L.O.22:00）。", "紅華丼（並・店内、掲載例）", 770, 9, "上賀茂御薗橋", null, "2025年取材時の通常盛770円。ハーフ500円は集計外。2026年秋以降の営業は別資料で確認したが、同品の最新改定は未確認。西京区にある旧同名系列と別。", "https://tabelog.com/kyoto/A2601/A260503/26007500/dtlmap/", "個店の2025年現地取材価格（本文に税込の語なし）"]
];
export const shops96=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices96=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit96=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
