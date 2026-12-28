import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['menou-kuze']);
const rows=[
["liberte-ikenouchi","kyoto","Liberté cafe&bar（金星ビル）","定食",34.98428735788044,135.75276516015813,"京都市南区西九条池ノ内町34-2 金星ビル1F","https://kinsei-bldg.jp/liberte","https://kinsei-bldg.jp/wp-content/uploads/menu3-scaled.jpg","土日祝休。公式の案内本文は昼11:30〜14:30（曜日などで変動）。画像の開始11:00とは異なるため早い時間は要確認。","日替わりランチ（店内・表示額）",1000,"jr","京都",5,"店公式画像と2026年5月同店の実食が1,000円で一致。旧900円は使わない。税込明記が取れていないため通常の予算には含めない。京都駅八条口から徒歩約5分。","https://tabelog.com/kyoto/A2601/A260101/26043921/dtlmap/","店舗公式表示額・税込未確認",[{"days":[1,2,3,4,5],"opens":690,"closes":870}]],
["menou-kuze","foodarea-kuze-south","徳島ラーメン 麺王 京都久世店","ラーメン",34.957017447886386,135.7170366899077,"京都市南区久世殿城町448","https://7-men.com/shop_area/kansai/?id=area-title","https://tabelog.com/kyoto/A2607/A260702/26022768/dtlrvwlst/B524105272/?type=0","公式は10:00〜22:00（L.O.21:45）、通常無休。年末年始は要確認。","徳島ラーメン（同店の実食表示額）",880,13,"久世殿城町",null,"2026年の注文記録とYahoo!同店の口コミが880円で一致。税込明記なし。古い630円や、肉増し・アプリ特典は通常価格に含めない。","https://tabelog.com/kyoto/A2607/A260702/26022768/dtlmap/","同店の実食表示額・税込未確認",null],
];
export const shops173=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('ラクセーヌ専門店')||address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29c'||service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices173=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit173=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
