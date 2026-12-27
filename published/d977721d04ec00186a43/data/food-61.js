import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["nakau-jr-nijo","nijo","なか卯 JR二条駅前店","丼",35.0117298273228,135.740393808438,"京都市中京区西ノ京星池町39-1","https://maps.nakau.co.jp/jp/detail/2295.html","https://www.nakau.co.jp/jp/menu/category/1.html","3:00〜4:00休。掲載額の対象は5:00〜22:00。","親子丼 並盛",480,"tozai","二条",null,"公式標準税込額。22時〜翌5時の注文は通常7%加算（モバイル注文は公式の規定参照）。徒歩2分はJR出口側。","https://maps.nakau.co.jp/jp/detail/2295.html",null,[{"days":[0,1,2,3,4,5,6],"opens":300,"closes":1320}]],
["nakau-nijojo","castle","なか卯 二条城店","丼",35.0096669069998,135.751406322183,"京都市中京区姉小路通堀川西入ル樽屋町472-1 グレース吉田1F","https://maps.nakau.co.jp/jp/detail/2143.html","https://www.nakau.co.jp/jp/menu/category/1.html","3:00〜4:00休。掲載額の対象は5:00〜22:00。","親子丼 並盛",480,"tozai","二条城前",3,"公式標準税込額。22時〜翌5時の注文は通常7%加算（モバイル注文は公式の規定参照）。JR二条駅前店と別。","https://maps.nakau.co.jp/jp/detail/2143.html",null,[{"days":[0,1,2,3,4,5,6],"opens":300,"closes":1320}]],
["yayoi-nijo","nijo","やよい軒 京都二条店","定食",35.011359687859866,135.74213769043905,"京都市中京区西ノ京東栂尾町3 JR二条駅NKビル1F","https://store.yayoiken.com/b/yayoiken/info/1796/","https://www.yayoiken.com/menu_list/index/26","通常・年末年始営業時間は店舗公式を参照。","しょうが焼定食",890,"tozai","二条",null,"店舗案内からリンクされた京都府店内メニューの税込表示。極み・W定食とは別。","https://tabelog.com/kyoto/A2601/A260203/26019267/dtlmap/"],
["sizuya-nijo","nijo","志津屋 JR二条駅店","弁当",35.01078336786007,135.74163038043355,"京都市中京区西ノ京東栂尾町 JR二条駅構内（改札外）","https://www.sizuya.co.jp/shop/nijo.html","https://www.sizuya.co.jp/menu/sandwich-1.html","7:30〜21:00。1月1日休。","元祖ビーフカツサンド（1包装・持ち帰り）",680,"tozai","二条",null,"公式メニューの一包装税込額。JR改札外のため入場券不要。店舗のイートインセットとは別。","https://tabelog.com/kyoto/A2601/A260203/26026796/dtlmap/"],
["tyrol-nijojo","castle","喫茶チロル","洋食",35.01112262786171,135.7474623904329,"京都市中京区御池通大宮西入ル門前町539-3","https://tabelog.com/kyoto/A2601/A260203/26002251/","https://tyrol.favy.jp/menus","月〜土8:00〜16:00。日・祝休。","やきめし",700,"tozai","二条城前",4,"店舗管理メニューの税込700円を2026年12月の価格照合で確認。玉子のせ800円・飲み物は別。店内全席禁煙。","https://tabelog.com/kyoto/A2601/A260203/26002251/dtlmap/"],
["munashi-oike","castle","宮本むなし 御池店","定食",35.01072269786411,135.75421034042412,"京都市中京区御池通西洞院西入石橋町422","https://store.srsholdings.com/m-munashi/detail/5047/","https://m-munashi.com/pages/teisyoku?view=teisyoku_menu","11:00〜22:00。年末年始は公式店舗案内。","鶏もも唐揚げ定食（4個）",950,"tozai","二条城前",5,"公式メニューの税込950円。5個・豚汁変更などの追加は別。二条城前2番出口、店内全席禁煙。","https://tabelog.com/kyoto/A2601/A260203/26005433/dtlmap/"]
];
export const shops61=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices61=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit61=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
