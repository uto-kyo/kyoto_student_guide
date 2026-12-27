import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["saikiya-daitokuji", "kita", "大徳寺さいき家 京都本店", "パン", 35.045438, 135.748451, "京都市北区紫野上門前町73", "https://www.saikiya.com/access.html", "https://www.saikiya.com/", "10:00〜16:00、火曜定休（祝日の場合は翌水曜休）。年末年始・売切は公式案内を確認。", "だし巻サンド（持ち帰り）", 648, 9, "下鳥田町", 3, "店の税込販売額。店頭持ち帰りの一食。2階で食べる場合のみ事前予約・1日1組（別条件）。", "https://www.navitime.co.jp/poi?spot=00011-060060357"],
["yojiya-shijo-kawaramachi", "kawara", "よーじや 四条河原町店", "洋食", 35.0039594, 135.76809, "京都市下京区御旅町30", "https://yojiyacafe.com/shop/kawara/", "https://www.yojiya.co.jp/archives/3998", "10:00〜22:00（L.O.21:00）。平日ランチは11:30〜14:30。", "ナポリタンのランチセット（平日・祝日除く）", 980, "hankyu", "京都河原町", null, "阪急6番出口の真上。税込980円は祝日を除く平日11:30〜14:30のみ。土日等は別で、公式12月案内（https://yojiyacafe.com/topics/yojiyasandwich/）のスモークサーモンサンドが税込1330円。", "https://map.yahoo.co.jp/v3/place/6s2gWEHlrTY", "店舗別公式メニュー・税込", [{"days": [1, 2, 3, 4, 5], "opens": 690, "closes": 870}]]
];
export const shops67=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:key==='yojiya-shijo-kawaramachi'?[genre,'パン']:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:key==='yojiya-shijo-kawaramachi'?'阪急京都河原町駅6番出口の真上（店舗公式）。':stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices67=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined],...(key==='yojiya-shijo-kawaramachi'?[['smoked-salmon','スモークサーモンのサンドイッチ（柚子胡椒マヨ）',1330,'パン']]:[])],checked),...(basis?{basis}:{})}]));
export const transit67=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source,key==='yojiya-shijo-kawaramachi'?'6番出口の真上':'']);
