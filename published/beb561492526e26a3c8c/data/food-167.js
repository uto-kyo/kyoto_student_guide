import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['koji-happy-porta','tagoto-porta']);
const rows=[
["koji-happy-porta","kyoto","糀・幸福飯店 京都ポルタ店","中華",34.986966,135.757842,"京都市下京区東塩小路町902 京都ポルタ地下街 西エリア","https://happyfoodsystem.jp/shop/hh-kyoto/","https://www.porta.co.jp/index.php/shopnews/detail/37304","施設案内の朝8:00〜10:30。臨時変更は公式確認。","中華粥（朝・店内）",500,"karasuma","京都",null,"2026年12月27日のポルタの同店公式案内に税込500円。朝食のみ。昼の得早ランチ、餃子追加や他の幸福飯店の価格とは別。","https://tabelog.com/kyoto/A2601/A260101/26038125/dtlmap/","当該店舗の通常朝食税込",null],
["tagoto-porta","kyoto","田ごと 京都ポルタ店","そば",34.986965,135.758354,"京都市下京区東塩小路町902 京都ポルタ地下街","https://www.porta.co.jp/shopnews/detail/35722","https://www.porta.co.jp/shopnews/detail/35722","店舗11:00〜22:00（L.O.21:15）の案内。該当品は平日の昼。時刻詳細は店頭確認。","そば膳 花（平日昼・店内）",1100,"karasuma","京都",null,"2026年の京都ポルタの当該店舗案内に平日昼1,100円税込。休祝日や他の田ごと店舗の価格と別。クーポンを要求しない表示価格。","https://tabelog.com/kyoto/A2601/A260101/26007277/dtlmap/","店舗提供の通常平日昼税込",null]
];
export const shops167=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices167=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit167=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
