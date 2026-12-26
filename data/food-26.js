import {confirmed} from './food-04.js';
const checked='2026-12-27';
const rows=[
["hayashi-higashiyama","east","食堂はやし","定食",35.00876201,135.77820941,"京都市東山区北木之元町523","https://shokudo-hayashi.com/","https://tabelog.com/kyoto/A2601/A260301/26010925/dtlrvwlst/B535842682/","昼は15:00まで、夜営業あり。日曜休。","とんかつ定食（ごま）",1050,"tozai","東山",null,"2026年9月の店頭実食記録の税込額。飲料を含まない。","https://map.yahoo.co.jp/v3/place/7F84sce4n4s","2026年9月の店頭実食記録・税込表示"],
["nishimura-furukawa","east","京ごはん にしむら","定食",35.0083801,135.77868965,"京都市東山区古川町545","https://nishimuragohan.com/","https://nishimuragohan.com/","昼・夜営業。最新の休業日は公式を確認。","昼ごはん（日替わり定食）",880,"tozai","東山",null,"公式ページの店内表示額。主菜・おばんざい・ごはん・みそ汁。追加コーヒーは別。","https://map.yahoo.co.jp/v3/place/PMvRSqSuKDM","公式の店内メニュー表示総額（税込相当）"],
["shichifuku-shogoin","east","七福家","中華",35.017168,135.779415,"京都市左京区聖護院山王町25-11","https://www.hotpepper.jp/strJ000631348/","https://www.hotpepper.jp/strJ000631348/lunch/","昼11:30〜14:30。夜営業あり、水曜休。","黒酢の酢豚セット（昼）",980,206,"熊野神社前",null,"2026年4月更新の店舗掲載税込額。ごはん・香物・スープ付き。","https://map.yahoo.co.jp/v3/place/hsz4pfU9RSU"],
["kodakara-okazaki","east","グリル小宝","洋食",35.01585704,135.78477715,"京都市左京区岡崎北御所町46","https://tabelog.com/kyoto/A2601/A260301/26000009/","https://www.naralunch.com/western/kodakara.html","昼から営業。火曜・水曜休。","オムライス（小）",1120,32,"岡崎公園 動物園前",null,"2026年7月現地で注文した税込額。サイズ違い・ソース追加は別。","https://tabelog.com/kyoto/A2601/A260301/26000009/dtlmap/","2026年7月の店頭実食記録・税込表示"],
["gen-kawaramaru","maru","かつ丼 玄 河原町店","丼",35.01723155,135.76931307,"京都市上京区伊勢屋町396-1","https://motohiro.co.jp/gen.html","https://kyotopi.jp/articles/katsudon-gen","昼メニューは土日祝を含み17:00まで。","ソースかつ丼（昼）",780,"keihan","神宮丸太町",null,"2026年12月22日の店内掲示取材。別のかつとじ丼820円と区別。","https://tabelog.com/kyoto/A2601/A260202/26005324/dtlmap/","2026年12月の店内掲示取材に掲載の税込相当額"],
["chizuru-ichijoji","ichijoji","ごはん屋 千鶴","定食",35.04364613,135.78767748,"京都市左京区一乗寺里ノ前町8","https://tabelog.com/kyoto/A2601/A260303/26045257/","https://osumituki.com/foodie/225795.html","昼11:00〜14:00と夜営業。休業日は店舗案内を確認。","自家製ハンバーグ定食（昼）",990,"eizan","一乗寺",null,"2026年の店頭メニュー取材に掲載の税込額。エビフライ等追加なし。","https://map.yahoo.co.jp/v3/place/4aLB3Tcuox2","2026年の店頭メニュー取材・税込表示"],
["minoru-chayama","chayama","豚骨魚介ラーメン 穣","ラーメン",35.03822058,135.78572128,"京都市左京区一乗寺西水干町32-2 コーポバイロン107","https://tabelog.com/kyoto/A2601/A260302/26045079/","https://gcjapan-kyoto.com/ramen-minoru/","休業・売り切れは店舗案内を確認。","豚骨魚介ラーメン（標準）",1100,"eizan","茶山・京都芸術大学",null,"2026年の店頭メニュー取材の表示額。特製・つけ麺とは別。","https://tabelog.com/kyoto/A2601/A260302/26045079/dtlmap/","2026年の店頭メニュー取材・税込相当額"],
["aburu-okazaki","east","GRILL TERRACE ABURU","うどん",35.01324415,135.78054961,"京都市左京区岡崎成勝寺町9-1 みやこめっせ1F","https://aburu.jp/","https://tabelog.com/kyoto/A2601/A260301/26036164/dtlmenu/","カフェ営業日・時間はみやこめっせの休館に準ずる。","季節野菜ぶっかけうどん",900,5,"岡崎公園 美術館・平安神宮前",null,"2026年11月更新の店内税込メニュー。BBQプラン・追加注文は別。","https://tabelog.com/kyoto/A2601/A260301/26036164/dtlmap/"],
["coto-teramachi","demachi","寺町通 cafe coto","カレー",35.03122795,135.76796519,"京都市上京区表町14 メルヴェーユ寺町通1F","https://tabelog.com/kyoto/A2601/A260302/26039806/","https://tabelog.com/kyoto/A2601/A260302/26039806/dtlmenu/","朝・昼・午後営業。木曜休など、店舗案内を確認。","十六穀米カレー（昼）",1150,"keihan","出町柳",null,"店舗公開のランチセット価格。揚げ物追加・大盛りは別。","https://tabelog.com/kyoto/A2601/A260302/26039806/dtlmap/"]
];
export const shops26=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices26=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows]],checked),...(basis?{basis}:{})}]));
export const transit26=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
