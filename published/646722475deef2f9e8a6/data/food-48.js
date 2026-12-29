import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["yosaku-fujinomori","foodarea-fukakusa","おこのみ焼 与作","お好み焼き",34.95725284461092,135.77037701125866,"京都市伏見区深草キトロ町109-8","https://tabelog.com/kyoto/A2601/A260601/26014820/","https://r.gnavi.co.jp/ka2t700/menu2/","17:30〜23:00（料理L.O.22:00）。月曜休。2026/12/31〜2027/1/4休業。","焼きそば（ソースまたは塩）",780,"keihanMain","藤森",1,"藤森店の焼きそば一皿（ソースまたは塩）。店舗メニューの税込額。トッピングなし。豚キムチ焼きそばや複数人のコースとは別。","https://tabelog.com/kyoto/A2601/A260601/26014820/dtlmap/",null,[{"days":[0,2,3,4,5,6],"opens":1050,"closes":1320}]],
["katsu-ryoanji","foodarea-kinugasa","お好み焼き 克","お好み焼き",35.03026795784101,135.72063368064508,"京都市右京区龍安寺斎宮町1-4","https://okonomiyakikatsu.wixsite.com/katsu","https://okonomiyakikatsu.wixsite.com/katsu/blank","昼・夜の営業日は公式で確認","焼きそば",700,"randen","龍安寺",null,"公式店頭メニューの一皿。旧記事価格やトッピングありの価格とは別。","https://tabelog.com/kyoto/A2601/A260402/26011168/dtlmap/"],
["kathmandu-tofukuji","foodarea-imakumano","カトマンドゥダイニングアンドバー 東福寺店","カレー",34.98020431788866,135.7704222201045,"京都市東山区本町14丁目255-7","https://tabelog.com/kyoto/A2601/A260304/26026730/","https://tabelog.com/kyoto/A2601/A260304/26026730/dtlrvwlst/B533952296/","昼の提供。営業時間は店舗情報を確認","カレーのランチセット",1000,"keihanMain","東福寺",null,"2026年8月の同店でのランチ注文額。旧資料の日替わり価格とは別。","https://tabelog.com/kyoto/A2601/A260304/26026730/dtlmap/"],
["junsai-iwakura","kokusaikaikan","グリルじゅんさい","洋食",35.063551317840556,135.78559227093578,"京都市左京区岩倉南大鷺町22","https://kyoto-junsai.com/","https://kyoto-junsai.com/wp-content/uploads/2026/09/MENU_20260922.pdf","昼11:00〜15:00。水曜休、祝日の場合は翌日休。夜は休止案内。","煮込みハンバーグとフライのセット",1350,"karasuma","国際会館",null,"2026年9月版の公式税込。ライス・サラダ・味噌汁等付き。高額フライ選択時は別料金。","https://tabelog.com/kyoto/A2601/A260503/26002462/dtlmap/"],
["nakau-ryudai-fukakusa","foodarea-fukakusa","なか卯 龍大前店","丼",34.9590426192272,135.768433628053,"京都市伏見区深草キトロ町33-1","https://maps.nakau.co.jp/jp/detail/2115.html","https://www.nakau.co.jp/jp/menu/category/1.html","掲載額の対象は店内5:00〜22:00。店舗の営業時刻は公式参照。","親子丼 並盛",480,"keihanMain","藤森",null,"店舗は公式店一覧、価格は公式標準税込額。深夜22時〜翌5時は7％の時間帯加算を別扱い。","https://maps.nakau.co.jp/jp/detail/2115.html",null,[{"days":[0,1,2,3,4,5,6],"opens":300,"closes":1320}]]
];
export const shops48=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='yosaku-fujinomori'?{closure:{from:'2026-12-31',through:'2027-01-04',label:'年末年始休業',source:'https://ka2t700.gorp.jp/'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices48=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit48=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
