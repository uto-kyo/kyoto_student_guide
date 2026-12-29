import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['mammalouis-shogoin','suehiro-shogoin','fukusuke-asny']);
const rows=[
["mammalouis-shogoin","east","粉もん居酒屋 まんまるい","お好み焼き",35.01790875786673,135.77672765048095,"京都市左京区聖護院川原町25-17","https://www.mammalouis.com/about-us","https://www.mammalouis.com/take-out","持ち帰り受付は11:00〜13:30／17:30〜22:00の掲載。曜日・年末年始の受付は事前に確認。","豚のお好み焼き（単品・持ち帰り）",930,206,"熊野神社前",null,"公式持ち帰り単品税込。店内価格・配達の加算・2品セットの按分とは別。神宮丸太町駅4番出口からも店案内で約7分。市バス206の停留所は京都市交通局 https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu455.htm 。","https://tabelog.com/kyoto/A2601/A260302/26007280/dtlmap/","当該店公式・持ち帰り通常税込",null],
["suehiro-shogoin","east","末広食堂（聖護院）","定食",35.020385137061595,135.78244197934018,"京都市左京区聖護院東町2","https://tabelog.com/kyoto/A2601/A260302/26026590/","https://note.com/legit_rail3737/n/n812607b29d2b","昼営業は確認。定休日は資料に差があるため、年末年始を含め来店前に店舗確認。","焼魚定食（2026年10月実食、普通盛り）",640,"keihan","神宮丸太町",12,"2026年10月の同住所での支払い例、大盛りは当時30円追加。魚種は日替わり・現行税込未確認のため予算外。12月訪問記録でも営業、神宮丸太町から徒歩約12分の掲載は https://www.ekiten.jp/shop_43806957/access/ 。","https://tabelog.com/kyoto/A2601/A260302/26026590/dtlmap/","来店例の現在税込未確認",null],
["fukusuke-asny","maru-seven","福助 西陣店（京都アスニー）","丼",35.018899447853975,135.73867129051763,"京都市中京区聚楽廻松下町9-2 京都アスニー1階","https://page.line.me/245xmjdo","https://map.yahoo.co.jp/v3/place/zizpLNtnyb2/review/l1sxnFFQTHqg9YV8yng","京都アスニー1階。開館日・年末年始は店公式のお知らせを確認。","親子丼（2026年7月来店情報）",800,204,"丸太町七本松",null,"同店舗の実食掲載例。税込明記と現行価格は未確認のため予算外。そばの組み合わせ・大盛りと別。京都市バス204 https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu251.htm 。","https://tabelog.com/kyoto/A2601/A260203/26015465/dtlmap/","2026年実食参考・現在税込未確認",null]
];
export const shops159=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices159=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit159=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
