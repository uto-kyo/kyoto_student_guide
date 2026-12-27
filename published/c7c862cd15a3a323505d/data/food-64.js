import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["yayoi-sushi-ichijoji","ichijoji","やよい寿司","弁当",35.0458463578536,135.79125871075294,"京都市左京区一乗寺清水町16-5","https://www.yayoisushi.jp/","https://www.yayoisushi.jp/delivery.html","10:00〜19:30、火・水曜定休（祝日は営業）。繁忙期は店舗案内を確認。持ち帰り。","チキンカツサラダ巻（1本・持ち帰り）",700,"eizan","一乗寺",7,"店舗公式の税込通常額。1本の巻き寿司。細巻単品・配達の最低注文額・繁忙期限定とは別。","https://tabelog.com/kyoto/A2601/A260303/26004638/dtlmap/"],
["chojiro-takaragaike","hachiman","にぎり長次郎 宝ヶ池店","定食",35.06256978784306,135.79151115092168,"京都市左京区上高野仲町27","https://store.srsholdings.com/chojiro/detail/180183/","https://chojiro.com/pages/lunch","通常平日11:00〜15:00（L.O.14:30）のランチ。祝・年末年始は通常価格での提供を前提にしない。","寿司盛り合わせ 赤だし（平日昼）",980,"eizanKurama","八幡前",6,"公式の税込ランチ価格。寿司7貫と巻物、赤だし。全席禁煙は個店公式を優先。","https://tabelog.com/kyoto/A2601/A260502/26020702/dtlmap/","通常平日ランチの公式税込額"],
["miyako-shokudo-kurama","kura","みや古食堂","うどん",35.03474041785044,135.75919570066324,"京都市上京区烏丸通寺之内上ル相国寺門前町647","https://tabelog.com/kyoto/A2601/A260503/26023849/","https://ameblo.jp/juttagurume/entry-12963467816.html","通常11:00〜19:00。臨時休業は来店前に確認。","あんかけうどん",550,"karasuma","鞍馬口",5,"2026年訪問時の支払額。烏丸通沿いの京の大衆食堂。追加のいなりやカツカレーは別料金。","https://tabelog.com/kyoto/A2601/A260503/26023849/dtlmap/","2026年の税込実食額"]
];
export const shops64=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices64=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit64=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
