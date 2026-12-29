import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['ajitomi-kaikonoyashiro','asahi-senbon-marutamachi','fumiya-ogura-nijo']);
const rows=[
["ajitomi-kaikonoyashiro","uzumasa-tenjingawa","味十味（あじとみ）","中華",35.01218082785032,135.71379881046715,"京都市右京区太秦上刑部町19-32","https://tabelog.com/kyoto/A2601/A260402/26042923/","https://tabelog.com/kyoto/A2601/A260402/26042923/dtlrvwlst/","昼の提供例。臨時営業は店の案内参照。","中華点心セット",1000,"tozai","太秦天神川",3,"2026年1月の同店実食の税込支払額と4月9日の訪問取材の同じセットの価格 https://kyotopi.jp/articles/CMBh3 が一致。点心・スープ雲吞・小鉢・茶。嵐電なら蚕ノ社徒歩2分（店舗掲載）。","https://tabelog.com/kyoto/A2601/A260402/26042923/dtlmap/","同店実食の税込支払額を取材掲載と照合",null],
["asahi-senbon-marutamachi","nijo","阿さひ（千本丸太町）","ラーメン",35.01853657785552,135.74281625051103,"京都市上京区千本丸太町上ル東側小山町871","https://tabelog.com/kyoto/A2601/A260202/26019124/","https://tabelog.com/kyoto/A2601/A260202/26019124/dtlrvwlst/B533744307/","昼のメニューと臨時営業は店の公開案内参照。全席禁煙。","中華そば（来店例）",800,206,"千本丸太町",null,"2026年の同店実食の表示額。税込・最新店頭額は未確認で予算検索には含めない。駅は二条も利用可。","https://tabelog.com/kyoto/A2601/A260202/26019124/dtlmap/","現行税込未確認・来店時参考",null],
["fumiya-ogura-nijo","nijo","冨美家（西ノ京小倉町）","丼",35.00859623786092,135.73994858041263,"京都市中京区西ノ京小倉町4-12","https://tabelog.com/kyoto/A2601/A260401/26023347/","https://tabelog.com/kyoto/A2601/A260401/26023347/dtlrvwlst/","食事の提供時間・臨時営業は店頭で確認。全席禁煙。","木の葉丼（来店例）",750,"jrSagano","二条",null,"2026年9月の当該店の実食価格。税込・現在の店頭価格は未確認のため予算検索対象外。錦店・オンライン商品の価格や営業時間は転用していない。","https://tabelog.com/kyoto/A2601/A260401/26023347/dtlmap/","現行税込未確認・来店時参考",null]
];
export const shops153=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices153=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit153=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
