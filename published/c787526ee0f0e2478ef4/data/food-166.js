import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['asau-don-nishiki','mimikou-porta']);
const rows=[
["asau-don-nishiki","shijo","京うどん 錦 朝うどん","うどん",35.004446,135.760867,"京都市中京区阪東屋町664-7 1F","https://bigoli.jp/pages/breakfast-udon","https://bigoli.jp/pages/breakfast-udon","公式の朝営業7:00〜10:00、年末年始や臨時休は公式案内を確認。","朝うどん Ver.2（温玉・天かす・ねぎ、朝・店内）",600,"hankyu","烏丸",2,"公式600円。朝のみの別運営の間借り店で、昼のパスタ店とは別。2026年11月の訪問でも朝営業を照合。税込表記未確認のため予算外。あいさつ割引は通常に混ぜない。","https://tabelog.com/kyoto/A2601/A260201/26039621/dtlmap/","運営公式の表示額（税込明記未確認）",null],
["mimikou-porta","kyoto","京のカレーうどん 味味香 京都ポルタ店","うどん",34.986462,135.759399,"京都市下京区烏丸通塩小路下る東塩小路町902 京都ポルタ地下街","https://www.porta.co.jp/shopguide/detail/158","https://tabelog.com/kyoto/A2601/A260101/26030405/dtlmenu/","地下街の飲食店。営業時間・年末年始の変更は施設案内を確認。","京あげきつねのうどん（だし・店内）",930,"karasuma","京都",null,"京都ポルタ店が公開した2026年3月更新表の税込。きつねカレーうどんや別支店、2021年の旧表、店頭の市販持ち帰りうどんは採用しない。","https://tabelog.com/kyoto/A2601/A260101/26030405/dtlmap/","当該店舗の通常の店内税込メニュー",null]
];
export const shops166=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices166=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit166=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
