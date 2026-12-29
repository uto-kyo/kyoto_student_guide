import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["udon-aoi-shimogamo","matsu","うどん あおい","うどん",35.04430999784954,135.77544614074853,"京都市左京区下鴨高木町31-1","https://tabelog.com/kyoto/A2601/A260503/26027766/","https://tabelog.com/kyoto/A2601/A260503/26027766/dtlrvwlst/B535284205/","平日昼の提供。定休日は店の案内を確認","うどん定食（平日昼）",950,"karasuma","松ヶ崎",null,"2026年9月10日の現地注文額。別の単品や夜は対象外。","https://tabelog.com/kyoto/A2601/A260503/26027766/dtlmap/"],
["udon-saito-shimogamo","kitayama","手打ちうどん さいとう","うどん",35.04409923704206,135.76844477958952,"京都市左京区下鴨西本町26-2","https://tabelog.com/kyoto/A2601/A260503/26035428/","https://retty.me/area/PRE26/ARE116/SUB47702/LND11940/PUR57/","最新の営業時刻は店舗案内を確認","ちく玉天ひやしうどん",1000,"karasuma","北山",null,"2026年秋の案内にある現地注文額。別の単品の旧価格とは区別。","https://tabelog.com/kyoto/A2601/A260503/26035428/dtlmap/"],
["nomidokoro-ai","nijo","日替わり定食 呑み処 愛","定食",35.00859047786001,135.73709600041457,"京都市中京区西ノ京西月光町27-8","https://tabelog.com/kyoto/A2601/A260401/26035963/","https://tabelog.com/kyoto/A2601/A260401/26035963/","昼の提供、休業は店舗案内を確認","日替わり定食（昼）",500,"tozai","二条",null,"現地注文記録にある店内額。日替わりの主菜とごはん・みそ汁など。","https://tabelog.com/kyoto/A2601/A260401/26035963/dtlmap/","店内注文例（税込明記なし）"],
["currydiner-indie-nijo","nijo","カレーダイナーインディ","カレー",35.01561908785635,135.7396160404838,"京都市中京区西ノ京内畑町23-5","https://tabelog.com/kyoto/A2601/A260203/26044488/","https://www.life-info.co.jp/20260209_currydinerindie/","昼営業。間借り営業の日程を店舗案内で確認","スパイシービーフカレー",1300,"tozai","二条",null,"2026年2月の現地取材で確認した一食。別店舗のメニュー・追加トッピングとは区別。","https://tabelog.com/kyoto/A2601/A260203/26044488/dtlmap/"]
];
export const shops37=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices37=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit37=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
