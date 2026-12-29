import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["shimogamo-tantan-ipponmatsu","ipponmatsu-bus","しもがも担々麺","ラーメン",35.04064186785038,135.77075457071473,"京都市左京区下鴨松ノ木町32-2 下鴨AYビル1F","https://ichioshi.kyoto-shinkin.co.jp/coupon/26475/","https://tabelog.com/kyoto/A2601/A260503/26002333/dtlrvwlst/B275316453/","11:30〜15:00（L.O.14:45）、水〜日は18:00〜21:30も営業。火曜休・売切早終いあり。","担々麺",1100,4,"一本松",1,"2026年5月の通常一杯の支払額。旧表示の900円、夏の冷やし、クーポンのトッピングは別。","https://tabelog.com/kyoto/A2601/A260503/26002333/dtlmap/","2026年5月の税込実食額"],
["toyanonki-kinugasa","foodarea-kinugasa","鳥舎 のんき","定食",35.034652877840294,135.72714546068482,"京都市北区平野上柳町10-21 なみえビル1F","https://toyanonki.owst.jp/","https://toyanonki.owst.jp/","昼11:30〜14:30（L.O.14:00）。臨時休は店舗案内を優先。","コロッケ定食（昼）",800,12,"立命館大学前",null,"食事だけで使える通常の昼定食。コロッケ2個と唐揚げ、ご飯と味噌汁付き。夜の宴会やお酒は別。公式案内では停留所からすぐ。","https://tabelog.com/kyoto/A2601/A260402/26038952/dtlmap/"],
["benkei-kinugasa","foodarea-kinugasa","弁慶食堂（べんけい）","定食",35.03216164784189,135.72718076065965,"京都市北区小松原北町63-5","https://tabelog.com/kyoto/A2601/A260402/26021805/","https://tabelog.com/kyoto/A2601/A260402/26021805/dtlrvwlst/B24284868/","11:00〜21:00の現行掲載、休業日は店頭案内を優先。","ちきんかつ定食",900,"randen","等持院・立命館大学衣笠キャンパス前",9,"2026年3月に注文された一食の額。ご飯、味噌汁付き。旧価格・カツ単品とは別。","https://tabelog.com/kyoto/A2601/A260402/26021805/dtlmap/","2026年3月の税込実食額"],
["terakoya-umekoji","foodarea-umekoji","寺子屋（梅小路）","うどん",34.98428213787513,135.73605203016976,"京都市下京区梅小路西中町107","https://tabelog.com/kyoto/A2601/A260101/26007395/","https://tabelog.com/kyoto/A2601/A260101/26007395/dtlmenu/","水〜金11:00〜15:00／17:00〜19:30、土日11:00〜19:30、月火休。","かけうどん",550,"jr","西大路",5,"2026年5月更新の店掲載税込額。夏限定のざるや、うどんに丼を付ける場合は別。","https://tabelog.com/kyoto/A2601/A260101/26007395/dtlmap/"]
];
export const shops66=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices66=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit66=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
