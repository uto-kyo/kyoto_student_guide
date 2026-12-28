import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['ichimugi-kangetsukyo','chikyukibo-sun']);
const rows=[
["ichimugi-kangetsukyo","foodarea-momoyama","中華料理 一麦（向島）","中華",34.925286,135.769858,"京都市伏見区向島善阿弥町47-6","https://www.hotpepper.jp/strJ004698435/map/","https://www.hotpepper.jp/strJ004698435/food/","月〜土17:00〜23:00、日祝休。提供時間・臨時営業は店舗案内を確認。","一麦の魯肉飯（夜・掲載のお通し代込み）",1280,"keihanUji","観月橋",6,"店別の料理表で税込980円。店の食べログ掲載のお通し代300円を加え1,280円で表示。昼営業やクーポンは前提にしない。料金案内：https://tabelog.com/kyoto/A2601/A260601/26045564/dtlmenu/drink/","https://tabelog.com/kyoto/A2601/A260601/26045564/dtlmap/","店提供の税込単品＋掲載のお通し代",null],
["chikyukibo-sun","kawara","ラーメン荘 地球規模で考えろ サン","ラーメン",35.006946,135.769818,"京都市中京区北車屋町262","https://page.line.me/551nrvof","https://www.kyoto-shiyakusho-lunch.net/archives/11062","通常の営業・臨時休業は店のSNS案内を確認。","小ラーメン（麺200g・通常店内）",1100,"hankyu","京都河原町",5,"2026年10月の当該店の現地取材税込。麺200gの一食。伏見店・ソラとの合算、オープン時のクーポンは使わない。","https://tabelog.com/kyoto/A2601/A260201/26045758/dtlmap/","2026年10月の同店店頭実食（税込）",null]
];
export const shops164=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices164=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit164=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
