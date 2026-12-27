import {confirmed} from './food-04.js';
const checked='2026-12-28';
const rows=[
["kinzan-shichijo", "foodarea-umekoji", "京都ラーメン きんざん 七条本店", "ラーメン", 34.98903457672645, 135.73019777374014, "京都市下京区西七条南月読町92 山住ビル1F", "https://tabelog.com/kyoto/A2601/A260401/26022336/", "https://tabelog.com/kyoto/A2601/A260401/26022336/dtlrvwlst/B533670282/", "昼・夜営業の案内。例外は個店案内。", "きんざんラーメン（並・店内）", 900, 202, "西大路七条", null, "2026年8月の実注文の券売機額。2020年の700円や別メニューとは区別。京都市交通局の202号系統停留所を案内。", "https://tabelog.com/kyoto/A2601/A260401/26022336/dtlmap/", "2026年8月の実注文表示額（本文に税込の語なし）"],
["marui-shijo-omiya", "foodarea-omiya-south", "まるい食堂", "定食", 35.00098135420396, 135.7489610305144, "京都市下京区大宮通仏光寺下る五坊大宮町78-1", "https://tabelog.com/kyoto/A2601/A260203/26014109/", "https://retty.me/area/PRE26/ARE659/SUB10902/100001067062/62624418/", "昼営業。日替わりの品目・曜日・売切は店頭掲示を確認。", "日替わり定食（とんかつの日の実注文例）", 680, "hankyu", "大宮", 4, "2026年8月に注文された日替わりの額。毎日同じ主菜・額とは扱わない。2023年のラーメン450円と別。徒歩はRetty掲載、全席禁煙掲載。", "https://tabelog.com/kyoto/A2601/A260203/26014109/dtlmap/", "2026年8月の実注文表示額（本文に税込の語なし）"],
["kairikiya-tambaguchi", "foodarea-umekoji", "ラーメン魁力屋 丹波口店", "ラーメン", 34.99642978786912, 135.74141139028873, "京都市下京区中堂寺北町15-1", "https://shop.kairikiya.co.jp/stores/73", "https://www.kairikiya.co.jp/menu/2", "通常10:30〜24:00（L.O.23:45）。12/31は15:00閉店。1/1は12:00〜21:00。", "京都背脂醤油ラーメン（並・店内）", 869, "jrSagano", "丹波口", null, "公式A価格、丹波口店はBの対象一覧によらない。烏丸七条店や大宮東口店の価格、キャンペーン、生麺持ち帰りは別。", "https://tabelog.com/kyoto/A2601/A260203/26025143/dtlmap/", "店舗別区分を照合した公式税込"],
["matsuya-shijo-omiya", "foodarea-omiya-south", "松屋 四条大宮駅前店", "丼", 35.00344080786737, 135.74992945035356, "京都市下京区四条通大宮東入立中町492", "https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000001864", "https://www.matsuyafoods.co.jp/matsuya/menu/gyumeshi/gyumeshi_hp_261013.html", "通常24時間。22時〜翌5時は深夜加算あり。", "牛めし（並・店内・通常）", 480, "hankyu", "大宮", null, "公式税込の通常額。店内みそ汁付き。2026/12/31 15時〜2027/1/4 8時は公式年末年始案内で510円。深夜・店舗別特例・配達は別。", "https://tabelog.com/kyoto/A2601/A260203/26022692/dtlmap/", "公式通常税込（年末年始は一時変更）"],
["sushi-ichiba-suzaku", "foodarea-umekoji", "京・朱雀 すし市場", "軽食", 34.989617117873486, 135.74153562021985, "京都市下京区朱雀分木町80 京都市中央卸売市場内", "https://sushi-ichiba.or.jp/about.html", "https://news.sushi-ichiba.or.jp/?p=167", "昼数量限定。年末年始12/31・1/1休の公式案内。", "助六 京うどんセット（昼・数量限定）", 990, "jrSagano", "梅小路京都西", 3, "税込の公式告知。2026年9月と12月の両方に掲載される昼限定セット。予約コースや通常の握りセット、売切後の品は別。駅徒歩は店舗公式。", "https://tabelog.com/kyoto/A2601/A260203/26020712/dtlmap/", "店舗公式昼数量限定・税込"]
];
export const shops99=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices99=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit99=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
