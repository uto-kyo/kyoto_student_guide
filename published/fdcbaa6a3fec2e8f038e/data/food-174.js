import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set([]);
const rows=[
["boku-stand-karasuma","shijo","ボクのスタンド酒場 四条烏丸店","定食",35.00445665787011,135.7605422203564,"京都市中京区阪東屋町664-29","https://www.hotpepper.jp/strJ004639000/","https://www.hotpepper.jp/strJ004639000/lunch/","平日昼11:30〜14:30（L.O.14:00の案内）。土日祝・年末年始は昼定食の対象から除く／変更確認。","ボクのとり天定食（平日昼・1階）",1000,"hankyu","烏丸",3,"店が公開する税込。1階の昼定食価格。2階を使う場合は別途お通し330円の案内があり、店で要確認。夜・土日祝の通常営業とは別。","https://tabelog.com/kyoto/A2601/A260201/26045045/dtlmap/","店舗提供の平日ランチ・税込",[{"days":[1,2,3,4,5],"opens":690,"closes":840}]]
];
export const shops174=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('ラクセーヌ専門店')||address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29c'||service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices174=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit174=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
