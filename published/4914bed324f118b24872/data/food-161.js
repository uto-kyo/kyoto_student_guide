import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['haikara-fukakusa']);
const rows=[
["maguro-garage-fushimi","foodarea-momoyama","マグロガレージ","丼",34.93523185791392,135.7600473196575,"京都市伏見区東町205","https://www.maguro-garage.com/access.html","https://www.maguro-garage.com/menu.html","昼11:00〜15:00（L.O.14:30）。火曜・隔週月曜休。臨時・年末年始は店案内を確認。","ネギトロ丼（昼・店内）",1200,"keihanMain","伏見桃山",7,"通常税込1,200円。店公式が案内する水曜の税込500円は、営業する水曜だけの別条件。通常の予算価格には含めない。","https://tabelog.com/kyoto/A2601/A260601/26026141/dtlmap/","店舗公式の通常ランチ税込",[{"days":[0,1,3,4,5,6],"opens":660,"closes":870}]],
["haikara-fukakusa","foodarea-fukakusa","はいから亭（深草）","弁当",34.961089,135.7710968,"京都市伏見区深草直違橋7-269-1","https://haikara-bento.com/access/","https://haikara-bento.com/wp-content/uploads/2026/12/04f3afe35f4706c5adf2ae37847ab5a5-e1798338804353.png","店頭受け取りは事前に注文・時間を確認。日替わりを提供しない日・売切あり。","日替弁当（持ち帰り・普通盛）",600,"keihanMain","龍谷大前深草",null,"2026年12月27日更新の店公式週間表の税込価格。大盛・追加ソース・配送料・配達アプリ価格は別。12月29日は日替わりなし。","https://haikara-bento.com/access/","店舗の週次掲示による通常持ち帰り税込",null]
];
export const shops161=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='maguro-garage-fushimi'?{uncertainDays:[1]}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices161=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit161=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
