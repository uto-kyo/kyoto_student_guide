import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["konga-kyoto-yodobashi", "kyoto", "おにぎりこんが 京都ヨドバシ店", "軽食", 34.988213437879956, 135.75905848019335, "京都市下京区東塩小路町590-2 京都ヨドバシ1F", "https://www.yodobashi-kyoto.com/cafe2/cafe_onig.html", "https://www.yodobashi-kyoto.com/cafe2/cafe_onig.html", "8:00〜22:00（L.O.21:30）。売切れや施設の特別営業は公式を確認。", "おにぎり2個：うめ＋ツナマヨネーズ（店内）", 891, "jr", "京都", null, "施設公式に税抜390円＋420円と明記、店内税10%で計算。汁物とセットの値段、持ち帰りの税率とは分ける。", "https://tabelog.com/kyoto/A2601/A260101/26046136/dtlmap/", "当該施設公式税抜の単品2点から店内税込計算"],
["bikaen-momo", "foodarea-rokujizo", "美香園 MOMOテラス店", "弁当", 34.93658283792385, 135.79394047964738, "京都市伏見区桃山町山ノ下32 MOMOテラス1F", "https://www.momo-t.jp/shop/post_295", "https://tabelog.com/kyoto/A2601/A260602/26045960/?cid=faq_kuchikomi", "10:00〜20:00。持ち帰り、日替わりの内容・売切れは店頭を確認。", "中華日替わり弁当（持ち帰り、掲載最安の目安）", 431, "tozai", "六地蔵", null, "2026年の店頭表示の税抜399円〜に持ち帰り税8%を加えた、1円未満切り上げの目安。個々の弁当・レジの端数・臨時値引きで変動。公式の駅出口3から施設まで約5分、館内別。", "https://tabelog.com/kyoto/A2601/A260602/26045960/dtlmap/", "2026年の店頭税抜表示から税込換算した通常目安"]
];
export const shops122=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices122=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit122=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
