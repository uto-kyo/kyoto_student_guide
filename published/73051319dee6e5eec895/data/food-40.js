import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["yumin-hyakumanben","demachi","あぶらそば 油珉","ラーメン",35.03001008837225,135.77941164439972,"京都市左京区田中門前町66","https://tabelog.com/kyoto/A2601/A260302/26043824/","https://gcjapan-kyoto.com/yu-min/","営業時刻と売切れは店舗案内を確認","あぶらそば（並）",750,203,"百万遍",null,"同店の券売機の現地取材額。別ブランドのびし屋、小鉢、温玉追加とは別。","https://tabelog.com/kyoto/A2601/A260302/26043824/dtlmap/"],
["rikka-hyakumanben","demachi","總本家 媽媽菜館 六花","丼",35.02909578786002,135.77800883059305,"京都市左京区吉田泉殿町4-9","https://ricca-kyoto.com/store-information/","https://tabelog.com/kyoto/A2601/A260302/26034608/dtlmenu/","営業時間は公式の店舗情報を確認","魯肉飯（スープ付き）",649,203,"百万遍",null,"同店が掲載する税込。ライス追加や他店の献立とは別。","https://tabelog.com/kyoto/A2601/A260302/26034608/dtlmap/"],
["nabura-mototanaka","mototanaka","なぶら 元田中店","ラーメン",35.03333489785805,135.78024726063427,"京都市左京区田中里ノ前町10","https://tabelog.com/kyoto/A2601/A260302/26041205/","https://tabelog.com/kyoto/A2601/A260302/26041205/","営業時間は店舗案内を確認","鯖だしのつけ麺（並）",980,"eizan","元田中",null,"来店者が店内で注文した税込額。本店や別のラーメンと区別。","https://tabelog.com/kyoto/A2601/A260302/26041205/dtlmap/"],
["rakuda-kitashirakawa","chayama","四川料理 駱駝","中華",35.03654293705402,135.79088967949744,"京都市左京区北白川瀬ノ内町27-4","https://tabelog.com/kyoto/A2601/A260302/26001104/","https://kyoto-rakuda.com/lunch.html","ランチを提供。定休日・営業時間は店舗案内を確認","麻婆豆腐サービスランチ",1300,"eizan","茶山・京都芸術大学",null,"公式の昼メニュー。ライス、スープ、ザーサイ込み。現地注文額も照合。","https://tabelog.com/kyoto/A2601/A260302/26001104/dtlmap/"],
["ikazuchi-jodoji","chayama","イカヅチうどん","うどん",35.028149337058984,135.7897333794135,"京都市左京区浄土寺西田町82-6","https://tabelog.com/kyoto/A2601/A260302/26031531/","https://www.fujingaho.jp/gourmet/japanese-cuisine/a69815942/kyoto-ajiisan-udonsoba-20260123/","店の掲載で営業曜日と時刻を確認","肉きつねうどん",1400,5,"銀閣寺道",null,"2026年の店舗取材額。古いかけうどんの価格は採らない。","https://tabelog.com/kyoto/A2601/A260302/26031531/dtlmap/"],
["union-demachi-morning","demachi","喫茶ゆにおん","軽食",35.02951369785942,135.77695414059798,"京都市左京区田中大堰町92","https://tabelog.com/kyoto/A2601/A260302/26009794/","https://kyotopi.jp/articles/JhhMw","朝サービス。最新の注文時間は店舗掲載を確認","モーニングセット（トースト・卵・コーヒー）",550,"keihan","出町柳",null,"現地取材の税込表示例。朝の一食で学割やコーヒー単品ではない。","https://tabelog.com/kyoto/A2601/A260302/26009794/dtlmap/"],
["nagata-kitashirakawa","chayama","ラーメンながた","ラーメン",35.03789893785786,135.78876604067443,"京都市左京区北白川西伊織町13-5","https://tabelog.com/kyoto/A2601/A260303/26036605/","https://tabelog.com/kyoto/A2601/A260303/26036605/","店の掲載で営業曜日と時刻を確認","ハーフ＆ハーフ",950,"eizan","茶山・京都芸術大学",5,"現地注文の税込・一杯。旧い単品「かけ」やトッピングは含まない。","https://tabelog.com/kyoto/A2601/A260303/26036605/dtlmap/"]
];
export const shops40=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices40=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit40=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
