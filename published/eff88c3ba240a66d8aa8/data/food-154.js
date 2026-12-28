import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['ohsho-hanazono','daizen-senbon-demizu','newdelhi-chumu']);
const rows=[
["ohsho-hanazono","nijo","餃子の王将 花園店","中華",35.01975042784718,135.71903313053997,"京都市右京区花園伊町32-8","https://map.ohsho.co.jp/b/ohsho/info/1043/","https://www.ohsho.co.jp/menu/west/post_395.html","支店公式で当日の営業時間を確認。","炒飯（店内）",638,"jrSagano","花園",2,"関西の通常店内税込。持ち帰りは商品額と容器代が異なる。太秦店や白梅町店とは別。","https://tabelog.com/kyoto/A2601/A260402/26009275/dtlmap/","京都を含む関西公式の通常店内税込",null],
["daizen-senbon-demizu","nijo","そば処 大膳（千本出水）","丼",35.02075662785398,135.74237574053376,"京都市上京区千本通出水下ル十四軒町403","https://kyoto-daizen.com/info/","https://tabelog.com/kyoto/A2601/A260203/26003831/dtlrvwlst/B534410874/","火曜休。店舗公式で臨時営業を確認。","親子養老丼（来店例）",880,206,"千本出水",null,"店公式の https://kyoto-daizen.com/meal/ に掲載の品。価格は2026年8月の当該店実食例。古い700円不採用。税込明記なしのため予算から除外。バス https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu153.htm 。","https://tabelog.com/kyoto/A2601/A260203/26003831/dtlmap/","現行税込未確認・来店時参考",null],
["newdelhi-chumu","nijo","インドレストラン ニューデリー（二条・中務町）","カレー",35.018074637855925,135.7431694405061,"京都市上京区中務町491 寿苑ビル1F","https://tabelog.com/kyoto/A2601/A260203/26030014/","https://tabelog.com/kyoto/A2601/A260203/26030014/dtlmenu/lunch/","昼メニュー。臨休は店舗案内参照。","ワンカレーセット（店掲載例）",790,206,"千本丸太町",null,"店舗別のワンカレー・ナンまたはライスなどのセット。税込か不明の注記があり予算外。同名の別店舗、子供向けや特売500円と混同しない。バス https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu152.htm 。","https://tabelog.com/kyoto/A2601/A260203/26030014/dtlmap/","税込未確認・店掲載参考",null]
];
export const shops154=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices154=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit154=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
