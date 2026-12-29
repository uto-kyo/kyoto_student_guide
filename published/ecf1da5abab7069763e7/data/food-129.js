import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["tsubaki-nishino", "misasagi", "TSUBAKI（香東園やましな）", "カレー", 34.986285900441075, 135.80505140593004, "京都市山科区西野野色町15-87 香東園やましな", "https://neversolvethemagic.wixsite.com/tsubaki", "https://neversolvethemagic.wixsite.com/tsubaki/menu", "公式は火〜日11:30〜18:00（L.O.17:30）。月祝の振替休・貸切は公式で確認。", "シェフの気まぐれカレー", 850, "tozai", "御陵", 15, "公式表示の通常食。旧日替わり額を流用せず、税込の明記なし。施設・店舗の代表点。", "https://tabelog.com/kyoto/A2601/A260603/26024244/dtlmap/", "店舗公式の通常表示額（税込明記なし）"],
["fukka-higashino", "higashino", "福咖（フッカ）", "洋食", 34.983559907901366, 135.81700569010573, "京都市山科区音羽野田町15-4", "https://www.4spicekitchen.com/", "https://www.4spicekitchen.com/", "昼の店内メニュー。曜日別の営業は公式SNS案内を確認。", "ランチプレート（小バーガー・カレー・サラダ）", 1350, "tozai", "東野", 2, "出前の価格・容器料金や肉追加と別。税込1,350円は公式で確認した店内通常ランチの一例。", "https://tabelog.com/kyoto/A2601/A260603/26042543/dtlmap/", "公式の店内税込"],
["marugame-kyoto-family", "sai", "丸亀製麺 京都ファミリー店", "うどん", 35.0044459, 135.7209849, "京都市右京区山ノ内池尻町1-1 京都ファミリー3F", "https://stores.marugame.com/110038", "https://stores.marugame.com/110038", "フードコート。12/31は20:30閉店、1/1休業。施設の臨時営業を要確認。", "かけうどん（並、店内）", 390, "hankyu", "西院", 10, "支店の「うどんメニュー」で並390円。クーポンや期間限定の値引きではない。京都ファミリー公式の徒歩案内。", "https://kyotofamily.com/access/", "支店公式うどんメニュー・店内税込"],
["hanamaru-aeon-rakunan", "foodarea-kisshoin", "はなまるうどん イオン京都洛南店", "うどん", 34.97585873, 135.7367819, "京都市南区吉祥院御池町31 イオン京都洛南2Fフードコート", "https://stores.hanamaruudon.com/hanamaru/spot/detail?code=350&lang=ja", "https://www.hanamaruudon.com/menu/02_6.html", "通常10:00〜21:30（LO21:00）。年末年始は公式別表確認。", "かけうどん（中、店内）", 550, "jr", "西大路", 10, "小360円とは別。公式標準の税込店内価格、持ち帰り容器代や支店差は別。", "https://www.aeon.jp/sc/rakunan/access/", "運営会社の通常税込（中）"]
];
export const shops129=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='marugame-kyoto-family'?{closure:{from:'2027-01-01',through:'2027-01-01',label:'年末年始休業',source:'https://stores.marugame.com/110038'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices129=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit129=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
