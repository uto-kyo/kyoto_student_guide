import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["spring-fushimi-inari", "foodarea-fukakusa", "カフェ・スプリング", "軽食", 34.97003010397644, 135.77123107426272, "京都市東山区本町22丁目516 カントリーベア1F", "https://cafe.spring-doremi.com/", "https://cafe.spring-doremi.com/menu.html", "10:30〜16:30。火曜・日曜休。日曜は団体予約のみ、祝日のある週は火曜振替の場合あり。", "九条ねぎ＆厚揚げのおむすびサンド（店内単品）", 660, "keihanMain", "伏見稲荷", 5, "公式の店内600円税抜に10%を加算。持ち帰り用のデリカップ760円と別商品。ランチセットは別料金。JR奈良線の稲荷駅からも店舗案内で徒歩5分。", "https://tabelog.com/kyoto/A2601/A260601/26040444/dtlmap/", "店舗公式の税抜価格と店内税率から計算・税込"],
["shogetsu-fukakusa", "foodarea-fukakusa", "将月 深草店", "お好み焼き", 34.9593282, 135.7684308, "京都市伏見区深草野田町18-1", "https://syogetuhukakusaten.owst.jp/map", "https://syogetuhukakusaten.owst.jp/foods", "平日17:00〜翌0:00、土日祝11:30〜翌0:00（料理L.O.23:30）。", "焼そば 並（通常単品）", 800, "keihanMain", "藤森", 9, "単品・並の税込価格。昼営業は土日祝のみ。藤森駅西出口。食べ放題券やコース価格は含めない。", "https://syogetuhukakusaten.owst.jp/map", "店舗別公式料理一覧・税込"],
["fukuyoshi-fujinomori", "foodarea-fukakusa", "餃子専門店 福吉", "中華", 34.959517987901066, 135.76813735989714, "京都市伏見区深草西浦町5-10", "https://r.gnavi.co.jp/jjedxdhu0000/", "https://masa-tabearuki.com/?p=124046", "ランチ11:30〜15:00（取材時）。夜の営業時間は店舗情報を確認。", "福吉餃子定食 5個（昼）", 950, "keihanMain", "藤森", 7, "2026年10月の現地ランチメニューで確認した当時の値段。10個は1,050円、15個は1,200円。旧案内の590円は値上がり前で不採用。", "https://tabelog.com/kyoto/A2601/A260601/26026600/dtlmap/", "2026年秋の実店舗メニュー取材・税込支払価格", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 690, "closes": 900}]]
];
export const shops73=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices73=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit73=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
