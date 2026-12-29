import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['kurashima-rakusai','cafe-canvas-fushimi']);
const rows=[
["tsujikawa-east-kujo","foodarea-kujo-east","RESTAURANT TSUJIKAWA 東店","定食",34.97902336788642,135.76102426009916,"京都市南区東九条西御霊町28-2","https://hankei500.com/article/article-11207/","https://tabelog.com/kyoto/A2601/A260604/26004844/dtlrvwlst/B541146097/","11:00〜15:00（L.O.14:30）、17:00〜21:00。火曜休。日替りは平日昼のみ。","日替りランチ（平日昼・現金払い・飲み物付き）",950,"karasuma","九条",2,"2026年12月の当店実食で現金の支払額が税込950円。現金条件を外した額は掲載しない。定食の主菜は日替り、休祝日・年末年始は要確認。","https://tabelog.com/kyoto/A2601/A260604/26004844/dtlmap/","2026年12月の当該店の現金税込実食額",[{"days":[1,3,4,5],"opens":660,"closes":870}]],
["kurashima-rakusai","foodarea-rakusai-kutsukake","旬菜魚 くらしま 洛西店","丼",34.96327302786945,135.67633491999942,"京都市西京区大原野東境谷町2-5-8 ラクセーヌ専門店1F A-26","https://rakuseinu.com/free/kurashima","https://www.fumiya-kurashima.com/images/material/shop20250424_img002.jpg","店公式10:00〜19:00。施設休館・売切れは要確認。","生姜焼き丼（フードコート・店頭メニュー）",800,"kyotoBusWest3","境谷大橋",3,"洛西店専用の店頭メニュー画像の表示額。税込・更新時点の明記なしのため参考、予算検索外。配送商品や長岡京の本店価格とは別。","https://totteoki.kyoto.travel/39918/","店別掲示の参考額・税込未確認",null],
["cafe-canvas-fushimi","foodarea-tambabashi","caféきゃんばす","定食",34.936996,135.764664,"京都市伏見区京町6丁目61","https://ameblo.jp/fureai-fukushikai/entry-12961103272.html","https://ameblo.jp/fureai-fukushikai/entry-12980026289.html","一般利用可。ランチの開始時刻は告知間で異なるため最新献立を確認、提供終了13:30。2026年12月26日〜2027年1月4日休み。","日替わりランチ（移転後の店内メニュー）",1000,"keihanMain","丹波橋",5,"2026年4月に区役所内から移転。運営者が現店舗の通常一食として掲示した価格。税込明記なしのため参考、予算検索外。飲み物付き1,200円とは別。","https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E4%BA%AC%E9%83%BD%E5%B8%82%E4%BC%8F%E8%A6%8B%E5%8C%BA%E4%BA%AC%E7%94%BA%E5%85%AD%E4%B8%81%E7%9B%AE61","移転後店舗の参考表示・税込未確認",null]
];
export const shops169=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  ...(key==='cafe-canvas-fushimi'?{closure:{from:'2026-12-26',through:'2027-01-04',label:'年末年始休業',source:'https://ameblo.jp/fureai-fukushikai/entry-12986270390.html'}}:{}),
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('ラクセーヌ専門店')||address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices169=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit169=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
