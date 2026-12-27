import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["hunaudieres-shimogamo", "ipponmatsu-bus", "ユノディエール", "パン", 35.04087416784977, 135.7693101907181, "京都市左京区下鴨松ノ木町20", "https://tabelog.com/kyoto/A2601/A260503/26003430/", "https://tabelog.com/kyoto/A2601/A260503/26003430/dtlrvwlst/B539838579/", "07:30〜19:00。火・水曜休。臨時休は店頭確認。", "フレンチトースト", 950, 4, "一本松", null, "2026年5月の店内実食額。飲み物は別。地図上で近い市バス4号の一本松。徒歩分数未確認。", "https://tabelog.com/kyoto/A2601/A260503/26003430/dtlmap/", "2026年5月の税込実食額"],
["osando-tokiwa", "foodarea-uzumasa-west", "ときわ・OSANDO", "弁当", 35.02111374, 135.70437256, "京都市右京区常盤草木町3-4", "https://osando.jp/%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B9/", "https://osando.jp/news/12-21%EF%BC%88%E6%9C%88%EF%BC%89%EF%BD%9E26%EF%BC%88%E5%9C%9F%EF%BC%89%E3%81%BE%E3%81%A7%E3%81%AE%E3%83%A9%E3%83%B3%E3%83%81%E3%82%BF%E3%82%A4%E3%83%A0%E9%99%90%E5%AE%9A%E6%97%A5%E6%9B%BF%E3%82%8F-2/", "11:00〜14:00、16:00〜19:00。日祝休。", "日替わり弁当（昼・持ち帰り）", 594, "randen", "常盤", null, "公式2026年12月の税込掲載額。料理は日替わりで、掲載週の献立を翌週へ流用しない。祝日休、年末年始は公式で確認。嵐電北野線、嵯峨野高校北側。", "https://www.mapion.co.jp/phonebook/M01018/26108/22633034537/", "店舗別公式メニュー・税込", [{"days": [1, 2, 3, 4, 5, 6], "opens": 660, "closes": 840}]],
["sasazushi-goto", "foodarea-umekoji", "笹寿し 伍十（西七条）", "弁当", 34.9894069, 135.73199893, "京都市下京区西七条北衣田町37", "https://sasazushigotou.com/about", "https://sasazushigotou.com/menu/1062085", "09:00〜18:00、水曜定休。一般商品の注文締切は14:30、夕方分は電話予約。", "日替わり弁当（店頭持ち帰り）", 750, 205, "西大路七条", null, "店頭販売だけの税込額。押し寿司・巻寿司・ちらしなど内容は日替わり、売切の場合あり。公式の案内は西大路七条バス停下車すぐ。", "https://www.mapion.co.jp/phonebook/M01004/26106/22633017527/"]
];
export const shops69=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices69=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit69=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
