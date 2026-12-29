import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["koko-shimogamo","kitayama","中華料理 江河","中華",35.04443565,135.77108737,"京都市左京区下鴨梅ノ木町71-4","https://www.hotpepper.jp/strJ000741019/map/","https://www.hotpepper.jp/strJ000741019/lunch/","昼11:30〜14:30（料理L.O.14:00）。火曜休。祝日・年末年始は店舗に確認。","麻婆豆腐ランチ（ごはん・スープ・サラダ・漬物付き）",1000,4,"洛北高校前",1,"2026年6月更新の店舗掲載税込額。昼のみ。","https://tabelog.com/kyoto/A2601/A260503/26038809/dtlmap/",null,[{"days":[0,1,3,4,5,6],"opens":690,"closes":840}]],
["emaru-maru","maru","おばんざい 笑まる","カレー",35.01665499,135.76076707,"京都市中京区三本木町452 メゾンドプルミエ御所南1F","https://emaru.info/shop/","https://emaru.info/menu/","昼の提供曜日・臨時休業は店舗案内を確認。","グリーンカレー（おばんざい付き・昼）",900,"karasuma","丸太町",null,"公式の昼メニュー。夜の料金と別。","https://map.yahoo.co.jp/v3/place/e3C-HbSRW-o"],
["kirakutei-maru","maru","喜楽亭","うどん",35.01647149,135.75934186,"京都市中京区大倉町215 クリスタープラザM1F","https://kirakutei-kyoto.com/store/","https://kirakutei-kyoto.com/lunch/","昼・夜営業。不定休。","鶏塩うどん（昼）",660,"karasuma","丸太町",1,"公式の昼メニュー。夜の料金と別。","https://map.yahoo.co.jp/v3/place/onEpPyIKslk"],
["souzaicafe-demachi","demachi","SouZai屋 出町店","弁当",35.02929661,135.76927634,"京都市上京区三芳町162","https://www.souzaicafe.com/","https://www.souzaicafe.com/takeout/","11:00〜20:00、不定休。年始は1/2からとの公式告知。","オリジナルチキンナゲット 雑穀ごはん弁当（店頭受取）",1026,"keihan","出町柳",null,"公式注文フォームの一般弁当1個。配達の最低注文・料や団体用メニューは別。荒神口の旧店舗ではない。","https://tabelog.com/kyoto/A2601/A260302/26040276/dtlmap/"],
["futaba-kojin","maru","FUTABA MUSUBI","定食",35.0214429,135.76891196,"京都市上京区荒神町109-2 エルスール河原町1F","https://tabelog.com/kyoto/A2601/A260202/26045333/","https://tabelog.com/kyoto/A2601/A260202/26045333/dtlmenu/lunch/","昼・夜営業。水曜休。","FUTABAランチ",1300,"keihan","神宮丸太町",null,"店舗が公開している店内ランチの税込額。","https://tabelog.com/kyoto/A2601/A260202/26045333/dtlmap/"],
["hayakitei-shogoin","east","京 聖護院 早起亭うどん","うどん",35.01530894,135.77700898,"京都市左京区聖護院蓮華蔵町9","https://sakyokita-kyoto.mypl.net/shop/00000347424/","https://tabelog.com/kyoto/A2601/A260302/26024926/dtlmenu/","朝6時から。営業日は店舗案内を確認。","おかあちゃんのうどん（卵とじ）",600,"keihan","神宮丸太町",8,"メニュー掲載の税込価格。2026年秋の店主取材で現営業・徒歩を照合。","https://tabelog.com/kyoto/A2601/A260302/26024926/dtlmap/","店舗案内と2026年秋の取材で営業を照合・掲載税込額"],
["wada-ichijoji","ichijoji","うどん・わだ","うどん",35.04637989,135.78591296,"京都市左京区一乗寺西杉ノ宮町15-2","https://udon-wada.com/","https://udon-wada.com/","平日昼と夕方から営業、土日祝は通し営業。月曜定休日（祝日は翌日休）。","あんかけうどん",680,"eizan","一乗寺",null,"公式が現在公開している価格表（2024年12月時点の表記）。変更は来店前に店舗案内を確認。","https://tabelog.com/kyoto/A2601/A260303/26030373/dtlmap/"],
["sainotsuno-ichijoji","ichijoji","餃子と唐揚げ 犀のツノ","定食",35.04415495,135.78584209,"京都市左京区一乗寺高槻町20-1 シャトー一乗寺2号室","https://saino-tsuno.owst.jp/map","https://saino-tsuno.owst.jp/foods","昼・夜営業。不定休は店舗案内を確認。","餃子定食（ライス普通）",990,"eizan","一乗寺",null,"公式の税込額。スープ・ザーサイ・ライス付き。ライス小は50円引きでおかわり不可。","https://map.yahoo.co.jp/v3/place/r-U-3XT7KUg"]
];
export const shops25=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices25=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows]],checked),...(basis?{basis}:{})}]));
export const transit25=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
