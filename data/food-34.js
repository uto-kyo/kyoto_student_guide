import {confirmed} from './food-04.js';
const checked='2026-12-27';
const rows=[
["gansodaiei-jingu","maru","元祖らーめん大栄 本店","ラーメン",35.0188311678637,135.7690844604956,"京都市上京区出水町275 1F","https://www.gansodaiei.com/","https://www.gansodaiei.com/","営業時間は公式案内を確認","醤油らーめん（並）",1000,"keihan","神宮丸太町",null,"河原町丸太町本店の公式価格。旧い900円の記録は不採用。","https://tabelog.com/kyoto/A2601/A260302/26006518/dtlmap/"],
["bridge-nijojo","castle","立ち呑みブリッジ","定食",35.01688114968577,135.7522263288306,"京都市中京区東堀川丸太町7-4","https://tabelog.com/kyoto/A2601/A260203/26036711/","https://tabelog.com/kyoto/A2601/A260203/26036711/dtlmenu/lunch/","ランチ営業の時刻は店舗掲載で確認","チキン南蛮定食（昼）",980,"tozai","二条城前",null,"店舗が公開する昼の税込額。夜の立ち飲みとは別。","https://tabelog.com/kyoto/A2601/A260203/26036711/dtlmap/"],
["dairiki-takano-shimizu","chayama","大力餅（高野清水町）","洋食",35.037482597854805,135.7783388206775,"京都市左京区高野清水町53-2","https://tabelog.com/kyoto/A2601/A260302/26011280/","https://tabelog.com/kyoto/A2601/A260302/26011280/dtlrvwlst/","営業時刻は店舗掲載で確認","オムライス",800,"eizan","元田中",null,"2026年10月の現地注文額。百万遍の大力餅とは別住所・別店舗。","https://tabelog.com/kyoto/A2601/A260302/26011280/dtlmap/"],
["kiyo-ichijoji","ichijoji","麺屋 聖 ～kiyo～ 一乗寺","ラーメン",35.043285507852815,135.78368062073238,"京都市左京区一乗寺払殿町48 コーポ吉沢","https://tabelog.com/kyoto/A2601/A260303/26031309/","https://genjitsutouhi.com/menya-kiyo-ichijoji-kyoto/","営業時刻は店舗掲載で確認","淡竹（並）",950,"eizan","一乗寺",null,"2026年9月取材の一乗寺店の店頭価格。京都駅前・学生証の値引きは混ぜない。","https://tabelog.com/kyoto/A2601/A260303/26031309/dtlmap/"],
["aito-imadegawa","ima","京都拉麺 麺屋 愛都 今出川店","ラーメン",35.029919077853506,135.75921026061454,"京都市上京区御所八幡町115-13","https://tabelog.com/kyoto/A2601/A260202/26030015/","https://noke5866.livedoor.blog/archives/30585507.html","営業時刻は最新の店舗掲載で確認","愛都ラーメン",850,"karasuma","今出川",null,"同店の来店記録にある食券額。別支店のメニューは不使用。","https://tabelog.com/kyoto/A2601/A260202/26030015/dtlmap/"],
["grill-takara-iwakura","kokusaikaikan","グリル宝","洋食",35.06633581783936,135.78739146096262,"京都市左京区岩倉大鷺町525","https://tabelog.com/kyoto/A2601/A260503/26003614/","https://tabelog.com/kyoto/A2601/A260503/26003614/dtlrvwlst/B524180245/","昼の提供確認。営業日は最新案内を確認","ハンバーグのランチセット",1200,"karasuma","国際会館",null,"2026年3月の現地注文額。店は建物2階。","https://tabelog.com/kyoto/A2601/A260503/26003614/dtlmap/"],
["inakatei-shokokuji","ima","相国寺東門 田舎亭","そば",35.032026877854044,135.7650953106317,"京都市上京区毘沙門町436","https://www.inakatei1919.com/","https://www.inakatei1919.com/lunch","昼の提供、営業時間は公式案内を確認","ざるそば（昼）",900,"karasuma","今出川",null,"相国寺東門の個店公式税込。二条エリアの同名店と取り違えない。","https://tabelog.com/kyoto/A2601/A260302/26040838/dtlmap/"],
["fushimiya-nijo","nijo","ハイ・どうぞ ふしみや食堂","丼",35.009810677860266,135.74028865042467,"京都市中京区西ノ京小倉町22-10","https://tabelog.com/kyoto/A2601/A260203/26014436/","https://tabelog.com/kyoto/A2601/A260203/26014436/?cid=faq_business_hours","定休日・子ども食堂開催日は店舗案内を確認","日々丼（並・みそ汁・ミニサラダ付き）",600,"tozai","二条",null,"みそ汁とサラダ付きの税込。単品や子ども食堂料金は別。","https://tabelog.com/kyoto/A2601/A260203/26014436/dtlmap/"],
["marugame-aeon-gojo","sai","丸亀製麺 イオンモール京都五条店","うどん",34.99753,135.72697,"京都市右京区西院追分町25-1 イオンモール京都五条3F","https://stores.marugame.com/110966","https://jp.marugame.com/menu/udon/kake/","通常10:00〜21:00","かけうどん（並）",390,"hankyu","西院",null,"公式の通常並・税込。限定券や期間価格ではない。位置はモール建物で店舗は3F。","https://mapcarta.com/W192625337"]
];
export const shops34=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices34=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit34=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
