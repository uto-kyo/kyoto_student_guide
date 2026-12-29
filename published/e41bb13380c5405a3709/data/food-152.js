import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['cocoichi-enmachi','mansei-enmachi','menrui-tamani-yakisoba','warawa-kitano']);
const rows=[
["itadaki-enmachi","nijo","洋食の店 ITADAKI 円町店","洋食",35.01846869785219,135.7322303405178,"京都市中京区西ノ京円町31-4","https://tabelog.com/kyoto/A2601/A260203/26031614/","https://tabelog.com/kyoto/A2601/A260203/26031614/dtlmenu/lunch/","昼メニュー。定休日・臨時営業は店の案内を確認。","日替わりお肉ランチ",1000,"jrSagano","円町",3,"店舗の昼メニューで税込。ご飯・みそ汁など付き。子供向け価格を通常食に含めない。駅：https://eki.jr-odekake.net/top?id=0610707","https://tabelog.com/kyoto/A2601/A260203/26031614/dtlmap/","当該店の通常昼メニュー税込",null],
["cocoichi-enmachi","nijo","カレーハウスCoCo壱番屋 円町店","カレー",35.0190237,135.7322155,"京都市中京区西ノ京円町24","https://tenpo.ichibanya.co.jp/map/1106/","https://www.ichibanya.co.jp/menu/detail.html?id=1293","通常営業・年末年始の営業時間は店舗公式を確認。","ポークカレー（店内・ライス300g）",646,"jrSagano","円町",null,"2024年8月に地域別価格を廃止。店内の通常税込。深夜料金、追加具材、持ち帰り・配達は別。駅：https://eki.jr-odekake.net/top?id=0610707","https://map.yahoo.co.jp/v3/place/B1wuVdL5t2c","運営公式の全国統一価格（税込）・例外店一覧照合",null],
["mansei-enmachi","nijo","萬盛（円町）","洋食",35.01510393785315,135.7285233804864,"京都市中京区西ノ京北壺井町62","https://tabelog.com/kyoto/A2601/A260203/26033464/","https://tabelog.com/kyoto/A2601/A260203/26033464/dtlrvwlst/","日曜日休の店舗掲載。臨時営業を要確認。","オムライス（来店例）",850,"jrSagano","円町",null,"2026年の実食と、850円と明記の2025年11月の実食を照合。現行税込の正式店頭価格は未確認のため予算検索対象外。駅：https://eki.jr-odekake.net/top?id=0610707","https://tabelog.com/kyoto/A2601/A260203/26033464/dtlmap/","現行税込未確認・来店時参考",null],
["menrui-tamani-yakisoba","nijo","麺類たまに焼きそば","お好み焼き",35.02257413784797,135.7271626805628,"京都市北区大将軍西鷹司町23-16","https://tabelog.com/kyoto/A2601/A260203/26046267/","https://osumituki.com/foodie/227698.html","臨時営業と麺の売切れに注意。","ソース焼きそば（開業価格の例）",550,"jrSagano","円町",null,"2026年12月の訪問時の開業税込価格。終了日も通常額も未定のため予算検索対象外。最寄りの市バスは府立体育館前。駅：https://eki.jr-odekake.net/top?id=0610707","https://tabelog.com/kyoto/A2601/A260203/26046267/dtlmap/","開業時参考・通常価格未確認",null],
["warawa-kitano","kita","笑和（わらわ）","定食",35.03248150784528,135.73846869065494,"京都市上京区老松町103-139","https://www.mk-group.co.jp/tacpo/list/warawa","https://tabelog.com/kyoto/A2601/A260501/26043386/dtlrvwlst/B511118378/","昼11:00–15:00、夜別、日曜休と案内。臨時営業は確認。","サバ塩焼定食（昼の来店例）",1000,203,"上七軒",null,"近隣のランチ利用者が支払った当時の参考額。現行税込は未確認で予算検索対象外。","https://tabelog.com/kyoto/A2601/A260501/26043386/dtlmap/","現行税込未確認・来店時参考",null]
];
export const shops152=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices152=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit152=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
