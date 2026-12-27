import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const closure={'tensoba-tetemachi':{from:'2027-01-01',through:'2027-01-04',label:'公式年始休業',source:'https://www.10soba-kyoto.com/shop.php'},'tensoba-cocon':{from:'2027-01-01',through:'2027-01-02',label:'公式年始休業',source:'https://www.10soba-kyoto.com/shop.php'}};
const rows=[
["tensoba-tetemachi", "city", "十割蕎麦専門店 10そば 京都市役所ててまち店", "そば", 35.01200894553405, 135.76739469283976, "京都市中京区上本能寺前町488 市役所ててまち（10そば）", "https://www.10soba-kyoto.com/shop.php", "https://www.10soba-kyoto.com/menu.php", "11:00〜20:00（L.O.19:45）。12/31は17:00まで、1/1〜4は休業。1/5に26食堂と同時営業で再開。", "十割かけそば（通常）", 550, "tozai", "京都市役所前", 3, "通常の税込額。12/31までの50円引きは期間限定で通常価格に含めない。御幸町旧店および26ダイニングとは別扱い。", "https://tabelog.com/kyoto/A2601/A260201/26044948/dtlmap/", "対象支店の公式通常メニュー・税込"],
["tensoba-cocon", "shijo", "十割蕎麦専門店 10そば COCON KARASUMA店", "そば", 35.00321307787055, 135.75942233034462, "京都市下京区水銀屋町620 COCON KARASUMA地下1階", "https://www.10soba-kyoto.com/shop.php", "https://www.10soba-kyoto.com/menu.php", "11:00〜15:00（L.O.14:30）。1/1〜2は休業。", "十割かけそば（通常）", 550, "karasuma", "四条", null, "公式の通常税込額。四条駅2番出口から施設へ直結。12/31までの50円引きは期間限定。京都市役所店と営業時間が異なる。", "https://tabelog.com/kyoto/A2601/A260201/26044053/dtlmap/", "対象支店の公式通常メニュー・税込"],
["maruki-tetemachi", "city", "まるき製パン所 京都市役所店", "パン", 35.01160606263205, 135.76739078436472, "京都市中京区上本能寺前町488 市役所ててまち（まるき製パン所）", "https://www.city.kyoto.lg.jp/gyozai/page/0000348789.html", "https://www.kyoto-shiyakusho-lunch.net/?p=7374", "8:00〜18:00、日月休。売切終了や臨時休は店頭案内を優先。", "かつロール＋焼きそばロール（持帰り2本）", 570, "tozai", "京都市役所前", 3, "取材時の税込280円＋290円。2本を一食に組み合わせた合計で、店舗のセット商品ではない。松原の本店価格は転用しない。", "https://tabelog.com/kyoto/A2601/A260201/26044946/dtlmap/", "2026年4月に当該店で確認した店頭税込額"],
["meat-hiro-tetemachi", "city", "京のお肉処 弘 ててまち店", "弁当", 35.011631879048956, 135.767444372138, "京都市中京区上本能寺前町488 京都市役所市庁舎5区画", "https://www.meatshop-hiro.com/shop/tetemachi.php", "https://www.kyoto-shiyakusho-lunch.net/archives/7517", "10:00〜19:00。施設都合の休業・年末年始は公式確認。", "弘の焼肉弁当（持ち帰り）", 1167, "tozai", "京都市役所前", 2, "2026年の当該支店で確認した税込店頭額。惣菜一品の値段、配達および優待率は含まない。", "https://www.meatshop-hiro.com/shop/tetemachi.php", "2026年の店舗取材・税込"]
];
export const shops71=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:key==='tensoba-cocon'?'地下鉄四条駅2番出口直結（COCON地下1階）。':stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices71=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{}),...(closure[key]?{closure:closure[key]}:{})}]));
export const transit71=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source,key==='tensoba-cocon'?'2番出口直結':'']);
