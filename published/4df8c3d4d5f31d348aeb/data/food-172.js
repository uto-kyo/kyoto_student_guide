import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['kotobuki-karahashi','ajikun-toji','nikuya-masuichi-takahata']);
const rows=[
["kotobuki-karahashi","foodarea-kisshoin","ことぶき（唐橋）","定食",34.97483663707704,135.74009887890975,"京都市南区唐橋南琵琶町30-2","https://itp.ne.jp/zenkoku/kyoto/kyotoshi-minamiku/karahashiminamibiwachiyo/gohan-shokuji-inshokuten/washoku-nihonryori/soba-udon/inshokuten/267534096300000899","https://itp.ne.jp/zenkoku/kyoto/kyotoshi-minamiku/karahashiminamibiwachiyo/gohan-shokuji-inshokuten/washoku-nihonryori/soba-udon/inshokuten/267534096300000899","日・祝休。店案内では水曜14:30まで。他の曜日も閉店時刻は店の案内を確認。","日替わり定食（店内）",750,"jr","西大路",16,"店の案内ページの通常税込。提供時間の明示なし。2026年1月に同じ日替わりの提供実績あり、内容は変動。","https://tabelog.com/kyoto/A2601/A260604/26010795/dtlmap/","店舗案内の通常税込",null],
["ajikun-toji","foodarea-toji","ラーメンあじくん（東寺）","ラーメン",34.97953788989172,135.7504040328572,"京都市南区西九条川原城町4","https://tabelog.com/kyoto/A2601/A260604/26035862/","https://tabelog.com/kyoto/A2601/A260604/26035862/dtlrvwlst/","通常11:00〜21:00（料理L.O.20:30）、火休の掲載。","しょうゆラーメン並（店内）",930,"kintetsuKyoto","東寺",2,"2026年2月の同店税込実食。2026年12月の来店報告もあり。ミニ・大盛・セットや移転前の旧店とは別。","https://tabelog.com/kyoto/A2601/A260604/26035862/dtlmap/","同店の2026年税込実食額",null],
["nikuya-masuichi-takahata","foodarea-kisshoin","肉工房 肉家 益市","弁当",34.97061624788344,135.73491834003255,"京都市南区吉祥院高畑町107-4","https://masuichi.jp/company/","https://www.masuichi.jp/assets/pdf/masuichi-bento.pdf#page=1","公式弁当案内は10:00〜19:00、水曜休。大量注文時だけ事前予約案内。","デミグラスハンバーグ弁当（持ち帰り）",750,42,"吉祥院高畑町",null,"運営公式の税込弁当メニュー。精肉店の店頭販売で、焼肉店の益市本店・惣菜単品・配達とは別。","https://tabelog.com/kyoto/A2601/A260604/26035578/dtlmap/","運営公式の普通の持ち帰り弁当・税込",null]
];
export const shops172=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('ラクセーヌ専門店')||address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29c'||service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices172=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit172=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
