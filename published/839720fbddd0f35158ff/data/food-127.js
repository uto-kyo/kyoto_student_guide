import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["kiwami-saredo-kyoto", "kyoto", "きわみ saredoかふぇ", "洋食", 34.989351637877874, 135.75479139020786, "京都市下京区大黒町234 2F", "https://kiwamisaredofrenchtoast.owst.jp/map", "https://kiwamisaredofrenchtoast.owst.jp/lunches", "ランチ11:00〜14:59の掲載。営業変更は店舗案内確認。1オーダー制。", "きわみのナポリタン（昼）", 790, "jr", "京都", 10, "店内の通常昼食。デザートや飲み物単品ではない。", "https://tabelog.com/kyoto/A2601/A260101/26037635/dtlmap/", "店舗公式の税込通常昼食", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 660, "closes": 899}]],
["uopichi-senbonmaruta", "nijo", "魚ぴち 千本丸太町店", "弁当", 35.017769027572, 135.74244484305, "京都市中京区聚楽廻東町8-2 興亜ビル1F", "https://uopichi-senbonmarutamachi.owst.jp/", "https://uopichi-senbonmarutamachi.owst.jp/takeouts", "テイクアウト。火〜金の昼は11:30〜14:00、月休。受取可能時間は店に確認。", "鶏からあげ弁当（持ち帰り）", 680, "tozai", "二条", 7, "位置はぐるなびの店別地図。店舗公式では弁当欄の鶏からあげ定食。夜の席料金と区別。", "https://r.gnavi.co.jp/9wx2s04h0000/map/", "店舗公式の税込持ち帰り"],
["gokyo-nishijin", "foodarea-horikawa", "京都焼肉 牛京 西陣本店", "弁当", 35.038194637040434, 135.75149987954177, "京都市北区紫野宮西町3-3", "https://gokyo-nisijinhonten.owst.jp/", "https://gokyo-nisijinhonten.owst.jp/takeouts", "通常金〜日・祝日等17:00〜23:00。持ち帰りの受取と臨休は店に確認。", "和牛炭火焼丼（持ち帰り）", 500, "karasuma", "鞍馬口", 13, "カルビ・塩タン・白ホルモンのうち1種。三種盛りや店内焼肉の料金とは別。", "https://tabelog.com/kyoto/A2601/A260503/26022937/dtlmap/", "店舗公式の税込持ち帰り", [{"days": [0, 5, 6], "opens": 1020, "closes": 1380}]]
];
export const shops127=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices127=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit127=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
