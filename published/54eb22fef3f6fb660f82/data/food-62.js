import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["shakariki-senmaru","nijo","京都千丸 しゃかりき 本店","ラーメン",35.01848905785518,135.7416302605114,"京都市中京区聚楽廻東町3-9","https://tabelog.com/kyoto/A2601/A260203/26002690/","https://tabelog.com/kyoto/A2601/A260203/26002690/dtlrvwlst/","11:00〜15:00／17:30〜21:00、水曜休の現行掲載。","超濃厚魚介ラーメン",1080,201,"千本丸太町",null,"2026年4月の店頭実食価格。千本丸太町すぐ。京都駅の別店舗・セット追加は別。","https://tabelog.com/kyoto/A2601/A260203/26002690/dtlmap/","2026年4月の税込実食額"],
["butagorira-honten","maru-seven","とんかつ 豚ゴリラ 本店","定食",35.01877713704892,135.73943927935406,"京都市中京区聚楽廻西町181-5 サンマンション丸太町1F","https://tabelog.com/kyoto/A2601/A260203/26006462/","https://tonkatsu-butagori.hp.peraichi.com/menu","ランチ掲載品。年末年始・提供時間は店舗案内を確認。","おろしひと口ヒレかつ膳（ランチ）",1180,204,"丸太町七本松",1,"公式メニューの税込額。店内のランチ膳を選定、デリバリー料金や別支店の価格は使わない。","https://tabelog.com/kyoto/A2601/A260203/26006462/dtlmap/"],
["katsurai-bivi","nijo","とんかつ かつらい BiVi二条店","丼",35.01007673705509,135.7414352792648,"京都市中京区西ノ京栂尾町107 BiVi二条1F","https://www.e-bivi.com/nijyo/shop/index.jsp?bf=1&fmt=1&shopid=2037","https://g2ht1-tonkatsu-katsurai-nijo.crayonsite.com/p/2/","平日11:00〜15:30（L.O.14:45）、17:00〜21:30（L.O.21:00）。土日祝11:00〜21:30（L.O.21:00）。","ロースかつとじご飯（味噌汁付き）",1290,"tozai","二条",null,"BiVi二条店の丼物。ロースかつとじご飯にみそ汁付き。お子様膳や追加トッピングは別。2026年11月2日からの営業時間。祝日は土日扱い。","https://tabelog.com/kyoto/A2601/A260203/26018130/dtlmap/","二条店公式の丼物メニュー・税込",[{"days":[1,2,3,4,5],"opens":660,"closes":885},{"days":[1,2,3,4,5],"opens":1020,"closes":1260},{"days":[0,6],"opens":660,"closes":1260}]],
["kairashi-bivi","nijo","京都かいらし 串揚げとどて焼 BiVi二条","定食",35.010367537860226,135.74129919042957,"京都市中京区西ノ京栂尾町107 BiVi二条1F","https://www.e-bivi.com/nijyo/shop/index.jsp?bf=1&fmt=1&shopid=2058","https://tabelog.com/kyoto/A2601/A260203/26043642/dtlmenu/lunch/","昼定食の提供日は店舗案内を確認。施設公式は通常11:00開店、特別営業時間あり。","串揚げ定食（ランチ・串5本、汁物とご飯付き）",1100,"tozai","二条",null,"店舗公開ランチメニューの税込額。会食コース・追加串・夜メニューとは別。ベビーカー入店可、全席禁煙の掲載。","https://tabelog.com/kyoto/A2601/A260203/26043642/dtlmap/"]
];
export const shops62=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices62=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit62=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
