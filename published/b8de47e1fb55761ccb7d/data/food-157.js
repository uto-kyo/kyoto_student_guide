import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['rairai-yamashina-shinjujo','jube-katsurazaka']);
const rows=[
["kanokawa-kamihanayama","higashino","香の川製麺 山科店","うどん",34.982653217895376,135.79636872011105,"京都市山科区上花山坂尻町1","https://kanokawa.joyfull.co.jp/shop","https://kanokawa.joyfull.co.jp/menu","通常10:00～21:30（LO21:15）。年末年始は公式案内確認。","釜揚げうどん（通常・店内）",450,"keihanYamashina29","上花山久保町",null,"公式通常税込、セールや肉うどん限定価格は別。支店住所を店舗一覧と地図で照合。京阪バス29Cの系統・日付は https://www.keihanbus.jp/assets/pdf/local/fare_yamashina20260329.pdf#page=4 と停留所別案内で確認。","https://tabelog.com/kyoto/A2601/A260603/26032820/dtlmap/","公式の通常税込",null],
["rairai-yamashina-shinjujo","nagitsuji","来来亭 山科新十条店","ラーメン",34.97112538790379,135.7998226899922,"京都市山科区西野山中鳥井町60-1","https://rairaitei.co.jp/store/pref.php?area_name=kinki&pref_code=26","https://tabelog.com/kyoto/A2601/A260603/26001854/dtlrvwlst/","年末12/31～1/2は https://www.rairaitei.co.jp/information/r08_12/ の公式営業表を確認。","冷麺（夏季の実食例）",900,"keihanYamashina29","大石神社",2,"2026年の夏季における店舗別実食例。冬は提供を保証せず、現行の通常価格未確認につき予算外。定番ラーメンとの混同なし。停留所から徒歩2分は公共求人の支店情報。","https://tabelog.com/kyoto/A2601/A260603/26001854/dtlmap/","夏季実食の参考・通常販売未確認",null],
["jube-katsurazaka","foodarea-rakusai-kutsukake","十兵衛（桂坂）","うどん",34.982747437048346,135.66578217904174,"京都市西京区御陵大枝山町5-26-6","https://totteoki.kyoto.travel/9576/","https://map.yahoo.co.jp/v3/place/8qxNg2pYUYo/review/qwoffu1USCKDdiY7wE29HQ","年末年始と臨時営業は店舗に確認。","明太子バターちゃんどん（来店例）",1150,"kyotoBusWest6","桂坂センター前",null,"桂坂住所を京都市観光の当該店案内とも照合。2026年実食価格の参考、現行税込未確認で予算外。沓掛町に残る同名の旧掲載や、古い750円を使わない。市バス https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu843.htm 。","https://tabelog.com/kyoto/A2601/A260401/26002426/dtlmap/","現行税込未確認・来店時参考",null]
];
export const shops157=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices157=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit157=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
