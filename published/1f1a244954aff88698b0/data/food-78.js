import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["daisangen-uchidacho", "foodarea-matsuo", "中国料理 大三元", "中華", 35.00521031784521, 135.68386574041776, "京都市西京区嵐山内田町6-9", "https://www.ekiten.jp/shop_11323353/access/", "https://kyotopi.jp/articles/arashiyama-daisangen", "通常11:00〜15:00／17:00〜20:00、月曜休（祝日は営業の場合あり）。", "皿うどん（並）", 800, 28, "内田町", 2, "2026年10月の現地の一食価格。旧記事の650円やミニ炒飯は使わない。", "https://tabelog.com/kyoto/A2601/A260403/26018692/dtlmap/", "店内の支払額表示（2026年10月の実食取材、税込表記自体は未確認）"],
["gattsu-momoyama", "foodarea-momoyama", "中華屋がっつ", "中華", 34.931510307917534, 135.76396911961717, "京都市伏見区魚屋町573", "https://tabelog.com/kyoto/A2601/A260601/26007842/", "https://kyotopi.jp/articles/chukaya-gattsu", "11:30〜14:00／17:00〜21:30。水曜定休。", "酢豚ランチセット（昼のみ）", 1000, "keihanMain", "伏見桃山", 5, "2026年9月の現地メニュー。ごはんとスープ、杏仁豆腐またはコーヒーが付く昼限定税込額。", "https://tabelog.com/kyoto/A2601/A260601/26007842/dtlmap/", "2026年9月の現地メニュー・税込", [{"days": [0, 1, 2, 4, 5, 6], "opens": 690, "closes": 840}]],
["kuretake-momoyama-chinese", "foodarea-momoyama", "中国料理 くれたけ", "中華", 34.933071757916785, 135.7647516396324, "京都市伏見区京町4-170 中国料理側", "https://tabelog.com/kyoto/A2601/A260601/26009230/", "https://kyotopi.jp/articles/chinese-kuretake", "11:00〜21:00、不定休。セットの夜提供は未確認。", "担々麺・炒飯（小）ランチセット", 1250, "keihanMain", "伏見桃山", 1, "2026年10月の取材時の税込注文。併設の喫茶クレタケとは入口・メニューの異なる中華料理店。", "https://tabelog.com/kyoto/A2601/A260601/26009230/dtlmap/", "2026年10月の現地注文・税込"],
["kamadoya-fujinomori", "foodarea-fukakusa", "本家かまどや 藤ノ森店", "弁当", 34.95932461790116, 135.76803370989526, "京都市伏見区深草西浦町5丁目12 スクエア藤の森", "https://www.honkekamadoya.co.jp/shop/%E8%97%A4%E3%83%8E%E6%A3%AE%E5%BA%97/", "https://www.honkekamadoya.co.jp/menu/%E3%81%AE%E3%82%8A%E5%BC%81%E5%BD%93/", "営業時間は公式店舗案内を確認。", "のり弁当（持ち帰り）", 460, "keihanMain", "藤森", 5, "店舗サイトから案内される本部公式の持帰り通常税込価格。店舗差・配達料金は別。", "https://tabelog.com/kyoto/A2601/A260601/26020709/dtlmap/", "公式店舗と公式商品・税込"],
["kinta-akaike", "foodarea-akaike", "きん太 赤池店", "お好み焼き", 34.945643187902704, 135.7455889797728, "京都市伏見区中島外山町22-2", "https://kinta.co.jp/shop/kyoto-city/akaike/", "https://kinta.co.jp/news/%E3%83%A9%E3%83%B3%E3%83%81%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85%EF%BC%88%E5%B9%B3%E6%97%A5%E3%83%BB%E5%9C%9F%E6%9B%9C-1100%E3%80%9C1500%EF%BC%89/", "店舗11:00〜翌0:00。ランチ平日・土曜11:00〜15:00（祝日除く）。", "焼そば・ハーフ豚玉・ごはん・味噌汁ランチ", 1188, 19, "国道赤池", null, "本部公式の昼セット税込価格。店舗公式と2026年12月の現地営業を照合。喫煙スペースは食事席と別。", "https://tabelog.com/kyoto/A2601/A260601/26014019/dtlmap/", "公式ランチメニュー・税込"]
];
export const shops78=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices78=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit78=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
