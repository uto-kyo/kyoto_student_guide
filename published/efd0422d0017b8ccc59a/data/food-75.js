import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const closure={'ikkei-iwakura':{from:'2027-01-01',through:'2027-01-06',label:'公式年始営業予定',source:'https://www.kyoto-ikkei.com/media/'}};
const rows=[
["tota-kiyamachi", "sanjo", "食堂TOTA", "定食", 35.007962437870965, 135.770236280385, "京都市中京区大黒町70 2階", "https://tabelog.com/kyoto/A2601/A260301/26045637/", "https://www.kyoto-shiyakusho-lunch.net/archives/10444", "営業日の11:30〜13:30。平日週2〜3日の不定期昼営業。", "カツとじ定食（昼営業日）", 1000, "keihan", "三条", 4, "2026年秋の実食時の税込。当日の営業は公式Instagram shokudo_tota を見てから。夜営業のときわ亭とは別。クーポン前の通常額。", "https://tabelog.com/kyoto/A2601/A260301/26045637/dtlmap/", "2026年秋・店舗実食記事の税込額"],
["marushin-shogoin", "east", "食堂マルシン", "定食", 35.01801180786725, 135.77859378048066, "京都市左京区聖護院山王町11-1", "https://tabelog.com/kyoto/A2601/A260302/26031945/", "https://map.yahoo.co.jp/v3/place/w4wXDsQ20oA/review/TZO9D3MaRhC-wcx1dAQAWQ", "11:30〜14:00／18:00〜20:00、日曜休。", "豚のしょうが焼き定食", 1300, 206, "熊野神社前", null, "2026年9〜10月の昼夜の注文額を照合。ご飯増量は別料金。東山三条のマルシン飯店とは別。京阪神宮丸太町駅4番出口から徒歩約9分の案内あり。", "https://tabelog.com/kyoto/A2601/A260302/26031945/dtlmap/", "2026年秋の同店実食・税込支払額"],
["ikkei-iwakura", "iwakura", "逸京デリ 京都岩倉 本店", "弁当", 35.0736973, 135.7881382, "京都市左京区岩倉中町398", "https://www.kyoto-ikkei.com/media/", "https://osumituki.com/foodie/225266.html", "11:00〜17:00、水曜と第2・第4火曜休。年始は1/7再開予定（公式）。", "からだ喜ぶセレクト弁当（持ち帰り）", 850, "eizanKurama", "岩倉", 5, "2026年3月の同名商品の購入額。公式で同商品と月替わり主菜の継続案内を確認、店頭価格は変更の場合あり。木野駅側の旧北店は閉店済み。京都バス岩倉駅前も利用可能。", "https://osumituki.com/foodie/225266.html", "2026年現地購入の税込額・公式継続照合"]
];
export const shops75=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices75=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{}),...(closure[key]?{closure:closure[key]}:{})}]));
export const transit75=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
