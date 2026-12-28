import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['dashichazuke-en-porta','kyonomura-porta','saikiya-porta']);
const rows=[
["dashichazuke-en-porta","kyoto","だし茶漬け えん 京都ポルタ店","定食",34.986815,135.758582,"京都市下京区東塩小路町902 京都ポルタ地下街","https://www.porta.co.jp/index.php/shopguide/detail/92","https://www.porta.co.jp/shopnews/detail/34019","施設・店舗の通常時刻と年末年始営業は公式で確認。","釜揚げしらすと南高梅のだし茶漬け（小鉢2品・漬物付き、店内）",830,"karasuma","京都",null,"2026年7月に京都ポルタの店舗欄に掲示された同支店の写真メニューで税込830円。通常の食事セット、季節メニューや持ち帰りとは別。","https://tabelog.com/kyoto/A2601/A260101/26023449/dtlmap/","店舗公式の通常店内セット税込",null],
["kyonomura-porta","kyoto","京のむら 京都ポルタ店","弁当",34.984974,135.758172,"京都市下京区東塩小路町902 京都ポルタ2F 京名菓・名菜処 亰","https://www.porta.co.jp/shopguide/detail/43","https://www.porta.co.jp/index.php/shopnews/detail/37234","公式8:30〜21:00。商品売切・年末年始は施設案内を確認。","さけ西京焼き山椒ゆばごはん（持ち帰り）",1296,"jr","京都",null,"2026年12月22日の施設公式の当該売場案内で税込。西京焼きとごはんの一折。山椒ゆばごはんのみの810円、土産・配送は混ぜない。","https://tabelog.com/kyoto/A2601/A260101/26042778/dtlmap/","店舗発信の通常持ち帰り税込",null],
["saikiya-porta","kyoto","大徳寺さいき家 京都ポルタ店","弁当",34.98671,135.759748,"京都市下京区東塩小路町902 京都ポルタ2F 京名菓・名菜処 亰","https://www.porta.co.jp/shopguide/detail/312","https://tabelog.com/kyoto/A2601/A260101/26044531/dtlrvwlst/B539827229/","公式8:30〜21:00。年末年始や売切れは施設案内を確認。","さば・いなり寿司・だし巻きセット（持ち帰り）",1188,"jr","京都",null,"2026年の当該支店の税込購入記録。本店と別の常設売場で、百貨店催事や別商品の本店価格は流用しない。","https://tabelog.com/kyoto/A2601/A260101/26044531/dtlmap/","2026年の当該支店の税込購入記録",null]
];
export const shops168=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices168=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit168=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
