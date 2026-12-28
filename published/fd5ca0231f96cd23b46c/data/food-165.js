import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['su-casa-kangetsukyo','tobariya-kyotoeki']);
const rows=[
["su-casa-kangetsukyo","foodarea-momoyama","あなたの居場所 SU CASA（ス カサ）","定食",34.9299425,135.7682808,"京都市伏見区桃山町泰長老175-1 シャルム世光104","https://www.gotchachiiroba.com/cont3/4.html","https://fukushi.kyoto-np.co.jp/news-topics/29753/","運営団体の営業案内を確認。取材時は平日12時から昼食を提供、年末・臨時変更あり。","健康ランチ（日替わり・取材時価格）",700,"keihanUji","観月橋",10,"一般利用できる地域のコミュニティーカフェ。2026年8月の京都新聞社会福祉事業団の取材額。最新税込は未確認のため予算外。隣のデイサービスの食費とは別。徒歩約10分は京都市のサロン案内、ピンは同住所の建物中心。","https://lifullhomes-satei.jp/mansion/b-32017397/map/","2026年8月の取材価格（現行税込未確認）",null],
["tobariya-kyotoeki","kyoto","戸張屋 京都駅前店","定食",34.987262,135.755098,"京都市下京区北不動堂町570-7","https://mgfoods.co.jp/tobariya/","https://tabelog.com/kyoto/A2601/A260101/26015295/dtlmenu/lunch/","平日のランチのみ。土日祝は昼定食なし。年末年始や時刻は個店案内を確認。","鶏の唐あげ定食（平日昼・掲載チャージを含む予算額）",1200,"jr","京都",5,"2026年11月更新の店別定食900円税込。店舗に掲載のチャージ300円税込を加えた保守的な表示。昼のチャージ免除は確認できない。追加のドリンク・ご飯増量は別。","https://tabelog.com/kyoto/A2601/A260101/26015295/dtlmap/","店別ランチ税込900円＋公開チャージ300円",null]
];
export const shops165=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices165=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit165=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
