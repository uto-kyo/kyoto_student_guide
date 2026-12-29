import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set([]);
const rows=[
["kyomachichaya-daichan","foodarea-momoyama","京町茶屋 大ちゃん（伏水酒蔵小路）","定食",34.932509,135.760564,"京都市伏見区平野町82-2 伏水酒蔵小路内","https://sakedokoro-kyomachichaya.owst.jp/","https://sakedokoro-kyomachichaya.owst.jp/","公式おすすめ欄は11:30〜15:00。平日昼の案内、火曜定休。年末年始は予約制限・日程変更あり。","焼き魚定食（平日昼・店内）",850,"keihanMain","伏見桃山",7,"店舗公式の税込おすすめ定食。煮魚定食も850円。酒類・夜メニューとは別。個別ランチ提供は店頭確認。","https://tabelog.com/kyoto/A2601/A260601/26027660/dtlmap/","店公式・通常の店内昼メニュー税込",[{"days":[1,3,4,5],"opens":690,"closes":900}]],
["katsuhiro-momoyama","foodarea-momoyama","とんかつ専門店&カレーのお店 かつ廣","定食",34.93178,135.763706,"京都市伏見区魚屋町574","https://tabelog.com/kyoto/A2601/A260601/26011707/","https://tabelog.com/kyoto/A2601/A260601/26011707/dtlmenu/","昼のメニュー11:00〜14:30 L.O.、月曜定休。年末年始は店頭確認。","白身フライ定食（昼・店内）",1150,"keihanMain","伏見桃山",3,"店舗提供の2026年12月更新の税込料理表。ビーフコロッケ定食も1,150円。ライス大盛・おかわり別。","https://tabelog.com/kyoto/A2601/A260601/26011707/dtlmap/","店提供・通常の店内昼メニュー税込",[{"days":[0,2,3,4,5,6],"opens":660,"closes":870}]]
];
export const shops163=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices163=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit163=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
