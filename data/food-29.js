import {confirmed} from './food-04.js';
const checked='2026-12-27';
const rows=[
["karako-okazaki","east","中華そば からこ","ラーメン",35.01390305,135.77818196,"京都市左京区岡崎徳成町12-3","https://tabelog.com/kyoto/A2601/A260301/26000342/","https://kyotopi.jp/articles/karako","昼・夜営業。定休日・臨休は店舗案内を確認。","唐子定食（麺・唐揚げ・ごはん）",980,32,"東山二条・岡崎公園口",null,"2026年6月の店頭実食、税込額のある定食。単品ラーメンの価格と混同しない。","https://tabelog.com/kyoto/A2601/A260301/26000342/dtlmap/","2026年6月の店頭実食取材・税込表示"],
["yorozu-sanjo","nijo","ヨロズ食堂","定食",35.00847299,135.7448161,"京都市中京区壬生馬場町11-11","https://tabelog.com/kyoto/A2601/A260203/26023929/","https://kyotopi.jp/articles/yorozu-syokudou","11:00〜20:30（日曜〜20:00）、月曜と不定休。","ゆで豚の四川ソース定食",1000,"tozai","二条",null,"2026年10月の実食取材で税込額を確認。副菜・スープ付き。","https://tabelog.com/kyoto/A2601/A260203/26023929/dtlmap/","2026年10月の店頭実食取材・税込表示"],
["rakuraku-enmachi","castle","うどん 楽洛","うどん",35.01826839,135.73921772,"京都市中京区聚楽廻松下町8-11","https://tabelog.com/kyoto/A2601/A260203/26035056/","https://kyotopi.jp/articles/udon-rakuraku","最新の営業日と営業時間は店舗案内を確認。","えびちく温玉うどん",1100,206,"千本丸太町",null,"2026年10月の店頭実食取材の表示額。3玉の追加は別。","https://map.yahoo.co.jp/v3/place/zE-_4Kkidl-","2026年10月の店頭実食取材・税込相当額"],
["yebisu-enmachi","nijo","担担麺 胡 円町店","ラーメン",35.01883214,135.73239888,"京都市中京区西ノ京円町24-3","https://kyoto-yebisu.com/news/news/496/","https://kyoto-yebisu.com/menu/","店内11:00〜22:00（L.O.21:45）。12/30は10:00〜17:00、12/31〜1/4休業。持ち帰り受付は要確認。","担担麺（並・持ち帰り表示）",930,"jrSagano","円町",null,"公式メニューが円町店対応・持ち帰り可を明示。辛さ追加・大盛り・配達料は別。","https://tabelog.com/kyoto/A2601/A260501/26031892/dtlmap/"],
["odu-bivi-nijo","nijo","おづ おむすびかふぇ BiVi二条店","弁当",35.01050126,135.74147566,"京都市中京区西ノ京栂尾町107 BiVi二条1F","https://www.e-bivi.com/nijyo/shop/index.jsp?bf=1&fmt=1&shopid=2050","https://www.odu-cafe.com/menu/","8:00〜19:00。年末年始の変更は公式を確認。","から揚げ弁当（単品）",1000,"tozai","二条",null,"営業時間を2026年9月に改定。公式税込価格。スープを追加すると1,300円。","https://map.yahoo.co.jp/v3/place/y_xZM7C17q6"],
["imai-kamigamo","kitayama","今井食堂","弁当",35.05832317,135.75134459,"京都市北区上賀茂御薗口町2 上賀茂神社横","https://tabelog.com/kyoto/A2601/A260503/26001221/dtlmap/","https://tabelog.com/kyoto/A2601/A260503/26001221/dtlrvwlst/B539119434/","弁当は昼、売り切れ次第終了。来店前に営業時間を確認。","サバ煮弁当（持ち帰り）",950,4,"上賀茂神社前",null,"2026年11月の店頭購入時の支払額。2025年の850円や旧イートインの定食は採用しない。","https://tabelog.com/kyoto/A2601/A260503/26001221/dtlmap/","2026年11月の店頭購入記録・税込相当額"],
["taj-shimogamo","matsu","エスタージマハルエベレスト 下鴨店","カレー",35.04441039,135.77607797,"京都市左京区下鴨高木町33-4","https://www.hotpepper.jp/strJ001026271/map/","https://www.hotpepper.jp/strJ001026271/lunch/","昼11:00〜14:30（L.O.14:00）。通常無休、臨時変更は要確認。","キーマカレーライスセット（昼）",790,204,"高木町",null,"下鴨店のキーマカレーライス、サラダ、ドリンク付き。2018年3月更新で当時の税率による掲載額。現行額は店舗に確認。","https://tabelog.com/kyoto/A2601/A260503/26022028/dtlmap/","店別の過去の昼メニュー・当時の税込額",[{"days":[0,1,2,3,4,5,6],"opens":660,"closes":840}]],
["thali-nishishichijo","seven","ターリーハウス","カレー",34.98939914,135.73496527,"京都市下京区西七条中野町26","https://thalihouse.owst.jp/map","https://thalihouse.owst.jp/lunches","昼11:00〜15:00（L.O.14:30）、夜営業あり。","日替わりカレーセット（昼）",690,"jrSagano","梅小路京都西",15,"公式の税込店内額。サラダ・ナンまたはごはん付き。飲み物の追加は別。","https://tabelog.com/kyoto/A2601/A260604/26039519/dtlmap/",null,[{"days":[0,1,2,3,4,5,6],"opens":660,"closes":870}]],
["totoya-umekoji","seven","魚問屋ととや","丼",34.98929829,135.74148762,"京都市下京区朱雀北ノ口町64","https://uodonyatotoya.owst.jp/map","https://uodonyatotoya.owst.jp/lunches","昼11:00〜14:30（L.O.14:00）。市場休日に準じ休業。","まぐろ丼（店内・昼）",1320,"jrSagano","梅小路京都西",5,"公式の税込店内額。赤だし付き。テイクアウトの税率と追加は別。","https://tabelog.com/kyoto/A2601/A260203/26005573/dtlmap/",null,[{"days":[1,2,4,5,6],"opens":660,"closes":840}]],
["ogihiro-nijo","castle","つけものダイニング おぎひろ家","うどん",35.008656,135.752708,"京都市中京区橋東詰町13-2","https://ogihiroya-sanjo.com/access/","https://tabelog.com/kyoto/A2601/A260203/26040507/dtlmenu/","昼・夜営業。臨時情報は公式確認。","カレーうどん",1100,"tozai","二条城前",null,"店舗公開の税込メニュー。漬物単品やコースの価格は混同しない。","https://map.yahoo.co.jp/v3/place/8SB0bHNK4yg"],
["rin-kujo","kyoto","UDON Dining 凛","うどん",34.97907737,135.75605062,"京都市南区東九条下殿田町70","https://udon-dining-rin-kyoto.owst.jp/map","https://udon-dining-rin-kyoto.owst.jp/lunches","昼11:00〜14:30（L.O.14:15）、一部不定休。","梅わかめおうどん",890,"karasuma","九条",6,"公式税込の一般向けの一食。650円はお子様用のため不採用。","https://map.yahoo.co.jp/v3/place/YwmL2pZZ1OI",null,[{"days":[0,1,2,3,4,5,6],"opens":660,"closes":855}]]
];
export const shops29=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='yebisu-enmachi'?{closure:{from:'2026-12-31',through:'2027-01-04',label:'年末年始休業',source:'https://kyoto-yebisu.com/img/top/newyear_enmachi.pdf'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices29=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,key==='taj-shimogamo'?{
    checked:'2026-12-29',price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,
    basis:'移転前または税率変更前の掲載額・現行の税込額は要確認',
    historical:{asOf:'2018-03-07',amount:yen,source:priceSource}
  }:{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows]],checked),...(basis?{basis}:{})}]));
export const transit29=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
