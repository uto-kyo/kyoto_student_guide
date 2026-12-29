import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['issenten-nishikyogoku']);
const rows=[
["yakiniku-ten-kisshoin","foodarea-kisshoin","焼肉 天（吉祥院）","定食",34.98350727787056,135.72017779017307,"京都市南区吉祥院大河原町17-1 葛野ハイツ1階","https://yakiniku-ten.owst.jp/map","https://yakiniku-ten.owst.jp/lunches","通常月火水金11:30〜14:00、不定休。祝日・土日は昼休み。年末年始は店案内を確認。","せせり定食（昼・店内）",780,"hankyu","西京極",18,"店の税込ランチ表。焼き鳥丼も780円。持ち帰り・夕食・追加注文は別。店掲載の阪急西京極駅から徒歩約18分。","https://tabelog.com/kyoto/A2601/A260604/26038725/dtlmap/","店公式・通常の店内昼メニュー税込",[{"days":[1,2,3,5],"opens":690,"closes":840}]],
["issenten-nishikyogoku","foodarea-nishikyogoku","いっせん亭","カレー",34.99259863706052,135.72365137910072,"京都市右京区西京極豆田町5","https://tabelog.com/kyoto/A2601/A260401/26010680/","https://tabelog.com/kyoto/A2601/A260401/26010680/dtlrvwlst/","店掲載の昼営業日を要確認。夜の焼鳥・居酒屋営業と別。","野菜カレー（2025年1月の店内実食額）",800,"hankyu","西京極",7,"店の現在の案内はカレー800円から。野菜カレー単品の現在額は未確認のため予算検索には含めない。","https://tabelog.com/kyoto/A2601/A260401/26010680/dtlmap/","実食の参考・品目の現行価格未確認",null]
];
export const shops160=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices160=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit160=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
