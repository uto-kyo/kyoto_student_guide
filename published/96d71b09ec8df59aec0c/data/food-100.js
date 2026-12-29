import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["tacotiger-goshominami", "maru", "タコタイガー 御所南店", "軽食", 35.01488926835252, 135.7584243197943, "京都市中京区夷川通室町東入巴町77 フィル・パーク御所南2F", "https://taco-tiger.com/", "https://taco-tiger.com/", "11:30〜19:00（L.O.18:30）、水曜休。", "タコス御膳（店内）", 1100, "karasuma", "丸太町", 2, "御所南店の公式税込・終日。三国店の平日950円や単品タコスは別。徒歩約2分は開店時の現地取材。", "https://tabelog.com/kyoto/A2601/A260202/26045635/dtlmap/", "個店公式・税込"],
["kungfu-ebisugawa", "maru", "カンフー餃子", "中華", 35.0149684478643, 135.76325331046067, "京都市中京区絹屋町128-3", "https://tabelog.com/kyoto/A2601/A260202/26045881/", "https://www.kyoto-shiyakusho-lunch.net/archives/10897", "昼営業日と臨時休業は店舗案内参照。", "カレー麻婆豆腐＋ごはん（店内・注文例）", 1200, "karasuma", "丸太町", 6, "2026年10月、堺町夷川の実店舗で確認。税込1,000円の麻婆豆腐＋税込200円のごはんを合算。おかず単品600円、旧間借り営業、セット販売とは区別。", "https://tabelog.com/kyoto/A2601/A260202/26045881/dtlmap/", "個店の2026年実食掲載税込の合算"],
["cafean-goshominami", "maru", "cafe an.（カフェ アン）", "軽食", 35.01730666271868, 135.7652865188092, "京都市中京区丸太町富小路東入338", "https://tabelog.com/kyoto/A2601/A260202/26044800/", "https://www.kyoto-shiyakusho-lunch.net/archives/7194", "開店記事では平日9:00〜17:00、土日9:00〜18:00。不定休。", "トーストプレート＋ハンドドリップコーヒー（店内）", 1600, "karasuma", "丸太町", 6, "1人1ドリンク制。トーストプレート1,200円とセットのコーヒー400円の注文例。セット価格からの重複値引きなし。記事の駅徒歩約6分は出口指定なし。", "https://tabelog.com/kyoto/A2601/A260202/26044800/dtlmap/", "2026年4月の店頭メニューと注文例・税込"],
["knode-goshominami", "maru", "Knode（ノード）", "軽食", 35.015492677864096, 135.7636659004657, "京都市中京区柳馬場通丸太町下る五丁目232", "https://tabelog.com/kyoto/A2601/A260202/26044307/", "https://www.kyoto-shiyakusho-lunch.net/archives/6272", "9:00〜18:00の掲載。水曜・臨休は個店案内参照。", "スクランブルエッグオープンサンドイッチ（店内）", 1280, "karasuma", "丸太町", 6, "2026年実食税込と夏の同額掲載を照合。地元製パンを使う食事。出口5から約6分（公開地図と市交通局出口案内）。ドリンクは別。", "https://map.yahoo.co.jp/v3/place/1v328Am65Gw", "2026年の実食掲載税込"]
];
export const shops100=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices100=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],key==='cafean-goshominami'?'2026-12-29':checked),...(basis?{basis}:{})}]));
export const transit100=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
