import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["imamiyado-murasakino","kita","今宮堂","定食",35.04091487784152,135.74348845073663,"京都市北区紫野東野町9","https://tabelog.com/kyoto/A2601/A260503/26011170/","https://tabelog.com/kyoto/A2601/A260503/26011170/","日替わりは昼。営業時刻は店舗掲載を確認","日替わり定食B（親子丼小・ちく天うどんの例）",750,204,"建勲神社前",null,"現地でその組合せを注文した表示額。内容は日替わりで同じ料理を保証しない。","https://tabelog.com/kyoto/A2601/A260503/26011170/dtlmap/"],
["itou-murasakino","kura","手造りごはんや いとう","定食",35.03752511784446,135.74593212070067,"京都市北区紫野西藤ノ森町4-29","https://tabelog.com/kyoto/A2601/A260503/26017050/","https://tabelog.com/kyoto/A2601/A260503/26017050/dtlrvwlst/B499680645/","営業時刻は店舗掲載を確認","エビフライ定食",1100,"karasuma","鞍馬口",null,"同店の現地注文で確認した額。旧1050円とサイド追加品は区別。","https://tabelog.com/kyoto/A2601/A260503/26017050/dtlmap/"],
["oranje-shimogamo","kitayama","おらんじゅ","定食",35.04517826784654,135.76773625076268,"京都市左京区下鴨東半木町12-9","https://tabelog.com/kyoto/A2601/A260503/26011980/","https://tabelog.com/kyoto/A2601/A260503/26011980/","食事の提供時刻は店舗掲載を確認","サービス定食（チキンカツ・ハンバーグ）",1000,"karasuma","北山",null,"現地注文のサービス定食の額。大盛りや別の安価な日替わりは含めない。","https://tabelog.com/kyoto/A2601/A260503/26011980/dtlmap/"],
["ambitious-hana-shimogamo","kitayama","あんびしゃす花","ラーメン",35.04383259784794,135.7694456807479,"京都市左京区下鴨西本町44","https://tabelog.com/kyoto/A2601/A260503/26017374/","https://tabelog.com/kyoto/A2601/A260503/26017374/","営業時刻は店舗案内を確認","辛醤つけめん",1050,4,"洛北高校前",null,"店舗の券売機で実際に購入した額。旧価格・別味とは区別。","https://tabelog.com/kyoto/A2601/A260503/26017374/dtlmap/"],
["tanpopo-bukkyo","kita","タンポポ","ラーメン",35.045801117836895,135.73869924078932,"京都市北区紫野西蓮台野町57 UKハイム1F","https://tabelog.com/kyoto/A2601/A260501/26001890/","https://tabelog.com/kyoto/A2601/A260501/26001890/dtlrvwlst/B534382253/","曜日別営業時刻は店舗掲載を確認","ラーメン（並）",950,1,"佛教大学前",null,"現地で注文された通常額。未確認の学生割引は計上しない。","https://tabelog.com/kyoto/A2601/A260501/26001890/dtlmap/"],
["taiho-bukkyo","kita","大豊ラーメン 佛大前店","ラーメン",35.04323736783849,135.7386055107635,"京都市北区紫野大徳寺町26-20","https://tabelog.com/kyoto/A2601/A260503/26014023/","https://tabelog.com/kyoto/A2601/A260503/26014023/","営業時間は店舗掲載を確認","特製チャーシュー麺",1200,1,"佛教大学前",null,"当支店の現地注文額。別支店や旧い並料金を適用しない。","https://tabelog.com/kyoto/A2601/A260503/26014023/dtlmap/"]
];
export const shops41=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices41=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit41=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
