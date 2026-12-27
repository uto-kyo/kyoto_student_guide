import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const closure={'koeto-soeto-sanjo':{from:'2026-12-30',through:'2027-01-06',label:'公式年末年始休業',source:'https://koetosoeto.jp/'}};
const rows=[
["little-seoul-gosho", "maru", "Little SEOUL KYOTO", "軽食", 35.014379637865304, 135.76523938045332, "京都市中京区鍛冶屋町384 フレグランスビル1階", "https://tabelog.com/kyoto/A2601/A260202/26045598/", "https://www.kyoto-shiyakusho-lunch.net/archives/10239", "10:00〜18:00、月曜休（2026年11月の案内）。", "キンパ（通常単品）", 800, "karasuma", "丸太町", 10, "2026年8月実食時の税込。11〜12月の現地紹介でも同料理継続。軽めの一食で、飲み物など別。", "https://tabelog.com/kyoto/A2601/A260202/26045598/dtlmap/", "2026年の同店実食・税込額"],
["koeto-soeto-sanjo", "sanjo", "KOETO SOETO（こえとそえと）", "軽食", 35.00920427412584, 135.77482210493497, "京都市東山区二町目60", "https://koetosoeto.jp/", "https://koetosoeto.jp/wp-content/themes/koetosoeto/files/food.pdf", "9:30〜17:30、不定休。12/30〜1/6は公式休業。", "おせんべい出汁茶漬け", 800, "keihanMain", "三条", 3, "2026年12月時点の店舗公式メニュー。漬物・煎餅付き。京阪三条駅5番出口。", "https://tabelog.com/kyoto/A2601/A260301/26044002/dtlmap/", "現行店舗公式メニュー・税込"],
["anne-ebisugawa", "city", "Anne（あん）", "ラーメン", 35.01457976786627, 135.76868126045295, "京都市中京区西革堂町205-1", "https://anne-kyoto.com/", "https://www.kyoto-shiyakusho-lunch.net/archives/7632", "通常ランチ12:00〜14:00 L.O.、夜17:30〜21:00 L.O.。日・月曜休（臨時営業日は公式確認）。", "和風中華蕎麦（昼）", 950, "tozai", "京都市役所前", 8, "公式昼メニューと同店実食で照合。夜のイタリアンとは別。神宮丸太町駅から徒歩約7分の案内もあり。", "https://tabelog.com/kyoto/A2601/A260202/26045023/dtlmap/", "公式ランチと実食税込額を照合", [{"days": [2, 3, 4, 5, 6], "opens": 720, "closes": 840}]],
["vito-kyoto-sanjo", "city", "ViTO 京都店", "軽食", 35.009441677099076, 135.7657907390081, "京都市中京区下白山町296 soyo-ne kyoto sanjo 1F", "https://soyo-ne-kyoto-sanjo.com/cafe/", "https://tabelog.com/kyoto/A2601/A260202/26044025/dtlmenu/", "施設公式7:00〜21:00。商品の提供時間は当日確認。", "B.L.T.オープンサンド（単品）", 680, "tozai", "京都市役所前", 5, "店舗公開料理メニューの税込単品。現行のホテル公式にもオープンサンドの提供がある。朝食セットやジェラートとは別。", "https://tabelog.com/kyoto/A2601/A260202/26044025/dtlmap/", "同店公開メニュー・税込"]
];
export const shops76=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices76=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{}),...(closure[key]?{closure:closure[key]}:{})}]));
export const transit76=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
