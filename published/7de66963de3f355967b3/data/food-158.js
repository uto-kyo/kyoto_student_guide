import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['yakinikushin-katsura','azuma-kashihara','rosen-kashihara']);
const rows=[
["yakinikushin-katsura","foodarea-katsura","焼肉処 真 桂店","焼肉",34.978019817865615,135.6937074501362,"京都市西京区御陵南荒木町7-12","https://yakinikushin-katsura.owst.jp/","https://yakinikushin-katsura.owst.jp/lunches","店は通常11:30開店、木曜休。年末年始とランチの提供時間は店へ確認。","中落ちカルビランチ（90g）",980,"hankyu","桂",15,"サラダ、一品、スープ、ごはん付き。ごはんとスープはおかわり無料。ランチの提供日時は未確認。阪急桂駅から徒歩15分は店公式。","https://tabelog.com/kyoto/A2601/A260401/26029446/dtlmap/","店舗公式通常税込",null],
["azuma-kashihara","foodarea-katsura","生そばあずま 樫原店","そば",34.96928140787121,135.69383442004786,"京都市西京区樫原里ノ垣外町20-1","https://www.shop-west.jp/store/114.html","https://www.shop-west.jp/data/seasonal/281/6b0fd9e04910a.pdf#page=7","通常11:00〜21:30（LO21:00）、水曜休を基本に12月第5週は29日休。臨時例外は店公式。","かけ蕎麦（店内）",715,69,"樫原",null,"支店公式から直接リンクした2026年10月のグランドメニュー。数量追加やセット、季節価格と区別。市バス69樫原は https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu380.htm 、徒歩分は未確認。","https://tabelog.com/kyoto/A2601/A260401/26032612/dtlmap/","支店公式通常税込",null],
["rosen-kashihara","foodarea-katsura","瀘川（ロセン）","中華",34.973274977868506,135.69332747008855,"京都市西京区樫原平田町14-30","https://tabelog.com/kyoto/A2601/A260401/26002466/","https://map.yahoo.co.jp/v3/place/ZVzvBmcUBpg","昼営業日・年末年始は店へ確認。","唐揚げランチ（2026年7月実食参考）",840,69,"平田町",null,"同じ店の2026年7月実食。税込表記と現在額が未確認のため予算に入れない。市バス69は https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu683.htm 。","https://tabelog.com/kyoto/A2601/A260401/26002466/dtlmap/","実食参考・現在税込未確認",null]
];
export const shops158=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],key==='yakinikushin-katsura'?'2026-12-29':checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices158=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit158=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
