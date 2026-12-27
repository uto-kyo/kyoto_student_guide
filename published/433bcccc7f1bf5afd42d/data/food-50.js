import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["kafuu-yoshida","foodarea-okazaki-hill","天麩羅 かふう","丼",35.02507544786376,135.7817416905498,"京都市左京区吉田二本松町54-7","https://tabelog.com/kyoto/A2601/A260301/26010759/","https://tabelog.com/kyoto/A2601/A260301/26010759/dtlmenu/","2026/12/30〜2027/1/3休業。1/4以降は昼11:00〜15:00、土日祝休・売切終了。","海老天丼",1200,206,"京大正門前",5,"店舗公開2026年9月版の税込。みそ汁・香の物・一品付き。旧価格や別メニューと区別。","https://tabelog.com/kyoto/A2601/A260301/26010759/dtlmap/"],
["masutani-umekoji","foodarea-umekoji","中華そば ますたに 梅小路店","ラーメン",34.98899566836732,135.74210498210627,"京都市下京区朱雀内畑町7-3 COJICCO 1F","https://tabelog.com/kyoto/A2601/A260203/26043954/","https://tabelog.com/kyoto/A2601/A260203/26043954/dtlrvwlst/B535348060/","昼・夜営業。火曜休、年末年始は公式案内優先。","ミニ中華そば・ミニチャーシュー丼セット",950,"jrSagano","梅小路京都西",null,"2026年9月の梅小路店の券売機購入。北白川本店や単品とは別。","https://tabelog.com/kyoto/A2601/A260203/26043954/dtlmap/","同店舗の2026年実注文額（税込）"],
["teppan-hiroshi-toji","foodarea-toji","鉄板酒場ひろし","定食",34.98096105788153,135.7495347401268,"京都市南区東寺東門前町22","https://tabelog.com/kyoto/A2601/A260604/26038710/","https://tabelog.com/kyoto/A2601/A260604/26038710/dtlmenu/lunch/","昼12:00〜14:30（L.O.14:00）、不定休・売切終了。昼は現金のみ。","ハンバーグ定食（昼）",1200,"kintetsuKyoto","東寺",5,"店舗公開ランチ税込。夜は一人1ドリンク制なので昼価格を転用しない。","https://tabelog.com/kyoto/A2601/A260604/26038710/dtlmap/",null,[{"days":[0,1,2,3,4,5,6],"opens":720,"closes":840}]],
["machigatta-kyoto","kyoto","まちがった。 人生","軽食",34.98347912788137,135.75405064014905,"京都市南区西九条鳥居口町5-5","https://machigatta.owst.jp/map","https://machigatta.owst.jp/foods","昼11:30〜16:00。不定休・ごはん完売で早じまい。","味噌たくあんのおにぎり＋豚汁のセット",650,"karasuma","京都",6,"公式の具指定セット。味噌たくあん350円＋豚汁350円−セット50円。京都駅八条口側。","https://tabelog.com/kyoto/A2601/A260101/26044736/dtlmap/",null,[{"days":[0,1,2,3,4,5,6],"opens":690,"closes":960}]],
["wakuwaku-toji","foodarea-toji","居食屋 わくわく","定食",34.97922003707842,135.75318417894488,"京都市南区西九条島町52","https://tabelog.com/kyoto/A2601/A260604/26014619/","https://tabelog.com/kyoto/A2601/A260604/26014619/dtlrvwlst/B533583491/","昼11:00〜15:00、夜は最新店舗案内を確認。","牛カルビ丼とチキン南蛮の御膳",1188,"kintetsuKyoto","東寺",null,"2026年8月の同店での注文額。単品や税別の価格帯を一律換算しない。","https://tabelog.com/kyoto/A2601/A260604/26014619/dtlmap/","同店舗の2026年実注文額（税込）"],
["funagata-nishigamo","foodarea-kamigamo","洋食 舟形","定食",35.06111640782975,135.74680643093834,"京都市北区西賀茂大栗町71-2","https://tabelog.com/kyoto/A2601/A260503/26011210/","https://tabelog.com/kyoto/A2601/A260503/26011210/dtlrvwlst/B536944899/","昼・夜営業。水曜休の案内。営業時間は最新の店舗資料を確認。","海老フライ・クリームコロッケ Cセット",1300,9,"神光院前",null,"2026年9月の同店舗の実注文額。古いオムライス価格・別商品とは区別。","https://tabelog.com/kyoto/A2601/A260503/26011210/dtlmap/","同店舗の2026年実注文額（税込）"]
];
export const shops50=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices50=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit50=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
