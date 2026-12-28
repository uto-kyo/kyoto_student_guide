import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['katsuya-paseo-daigo','rairaitei-rokujizo']);
const rows=[
["katsuya-paseo-daigo","foodarea-daigo-ishida","手打ちとんかつ かつ屋 パセオ・ダイゴロー店","弁当",34.951374367919755,135.81055513978515,"京都市伏見区醍醐高畑町30-1-2-46 パセオ・ダイゴロー西館3F","https://www.paseo-daigoro.co.jp/facility/","https://www.paseo-daigoro.co.jp/news/shop_005473.html","通常11:00〜21:00（L.O.20:20）。施設の年末年始営業を要確認。","からあげ弁当（持ち帰り）",853,"tozai","醍醐",1,"施設公式の店別持ち帰り表。税込853円。店内と特売の単品ロースかつは別。醍醐駅1番口から約1分。","https://tabelog.com/kyoto/A2601/A260602/26006880/dtlmap/","店舗別の公式持ち帰りメニュー・通常税込",null],
["rairaitei-rokujizo","foodarea-rokujizo","来来亭 六地蔵店","ラーメン",34.93964,135.79544,"京都市伏見区桃山町山ノ下19-13","https://www.rairaitei.co.jp/store/list.php","https://hitosara.com/0004024050/food.html","通常11:00〜23:00。年末年始は事前に確認。","ラーメン（店舗別掲載額・税込未確認）",870,"tozai","六地蔵",12,"通常の店内ラーメン。店舗別掲載額には税込の明記がなく、通常予算には含めない。地下鉄六地蔵駅3番口から約12分（ぐるなび）。","https://r.gnavi.co.jp/6jmfug300000/","店舗別メニュー表示額・税込未確認",null]
];
export const shops171=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('ラクセーヌ専門店')||address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29c'||service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices171=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit171=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
