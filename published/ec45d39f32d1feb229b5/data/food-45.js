import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["rokka-higashiyama","east","喫茶 六花","軽食",35.00737411787383,135.77803982037358,"京都市東山区稲荷町南組577-4 アメニティ白川101","https://www.kissa-rokka.com/","https://www.kissa-rokka.com/menu.html","11:00〜18:00、火・水曜休。12/29〜1/6冬休み、1/24も臨時休業。ランチ提供時間と売切は店に確認。","キッシュランチ",950,"tozai","東山",null,"公式の店内ランチ掲載額。ドリンクセットとは別。","https://tabelog.com/kyoto/A2601/A260301/26000343/dtlmap/","公式メニューの表示額・税込要確認"],
["shinshindo-kyoto-art","chayama","進々堂 京都芸術大学店","軽食",35.03678160785959,135.79198057066088,"京都市左京区北白川上終町17 京都芸術大学 瓜生館1F","https://www.shinshindo.jp/branches/kyoto-art.html","https://tabelog.com/kyoto/A2601/A260302/26040959/dtlmenu/","朝の提供。年末年始休は公式案内を確認","スープモーニングセット（ミネストローネ）",980,5,"上終町・瓜生山学園 京都芸術大学前",null,"同支店の店舗掲載税込。ミネストローネ・トースト・サラダ・ドリンクの一食。","https://tabelog.com/kyoto/A2601/A260302/26040959/dtlmap/"],
["cafe-jingumichi","east","カフェ 神宮道","洋食",35.00914923787414,135.78254822038838,"京都市東山区三条通白川橋東入二丁目西町147-1","https://cafe-jingu-michi.com/","https://cafe-jingu-michi.com/","ランチの提供。休店・提供内容は公式案内を確認","日替わりパスタ",1380,"tozai","東山",5,"公式メニューの現行表示額。日替わり内容は店頭で確認。","https://tabelog.com/kyoto/A2601/A260301/26036557/dtlmap/"]
];
export const shops45=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='rokka-higashiyama'?{closure:{from:'2026-12-29',through:'2027-01-06',label:'年末年始休業',source}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices45=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit45=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
