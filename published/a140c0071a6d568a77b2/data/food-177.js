import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set([]);
const rows=[
["zen-kyoto-eminence","foodarea-rakusai-kutsukake","ホテル京都エミナース レストラン「膳」","そば",34.9644395,135.6757373,"京都市西京区大原野東境谷町2-4 ホテル京都エミナース","https://k-eminence.com/dining/","https://k-eminence.com/lunchmenu/","ランチ11:30〜15:00、注文14:30まで。宿泊せず昼食利用可。年末年始は特別メニューあり。","万葉せいろそば（通常ランチ、年末年始の特別期間を除く）",790,"kyotoBusWest3","境谷大橋",null,"通常の店内税込。ホテル公式通常メニュー画像と店舗公式税込表示で照合。ざるうどんも同額。2026年12月31日〜2027年1月5日の正月特別期間はこの価格での提供を保証しません。ディナーバイキングや入浴料とは別。","https://hotelkyoto-eminence.owst.jp/","ホテル公式の通常ランチ画像・店舗公式の税込表示",[{"days":[0,1,2,3,4,5,6],"opens":690,"closes":870}]],
["currystand956-nayamachi","foodarea-momoyama","CURRY STAND 956（伏見桃山）","カレー",34.932188402045924,135.76012762759262,"京都市伏見区納屋町118 伏見納屋町小路 参号","https://currystand956.com/","https://tabelog.com/kyoto/A2601/A260601/26043456/dtlmenu/","昼11:00〜14:00、売切れ次第終了。火曜定休。臨時休業は公式告知を確認。","ポークカレー（小・ご飯200g）",1200,"keihanMain","伏見桃山",null,"店舗掲載の通常税込。ご飯200gで通常一食の量、別の中盛りは1,300円。旧比良店は閉店、伏見の納屋町小路参号のみ。近隣のメドカレー舎や他の同施設店舗と別。","https://tabelog.com/kyoto/A2601/A260601/26043456/dtlmap/","店舗提供の税込通常メニュー",[{"days":[0,1,3,4,5,6],"opens":660,"closes":840}]]
];
export const shops177=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='zen-kyoto-eminence'?'ホテル施設の代表点。館内のレストラン位置はホテル案内を参照。':'移転先の施設・区画を住所と照合した概略位置。',
  access:key==='zen-kyoto-eminence'?'境谷大橋（京都市バス西3号系統）。停留所からの徒歩分数は未確認。':'京阪伏見桃山駅。徒歩分数は未確認。',walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  if(key==='zen-kyoto-eminence') record.items[0].serviceException={
    from:'2026-12-31',through:'2027-01-05',reason:'年末年始の特別メニュー期間（通常価格の提供未確認）'
  };
  return record;
}

export const prices177=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit177=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
