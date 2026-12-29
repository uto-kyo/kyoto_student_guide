import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["gonju-kitashirakawa", "chayama", "コンジュキンパ", "弁当", 35.036038667860026, 135.79186245065347, "京都市左京区北白川上終町22-6", "https://gonju.jp/shop/", "https://gonju.jp/", "通常火〜日曜営業。営業時間・年末年始は店舗案内を確認。", "特製ピビンバ（数量限定・持ち帰り）", 750, 5, "上終町・瓜生山学園 京都芸術大学前", null, "公式通常税込。数量限定、注文時に炊いたごはんを入れる持ち帰り一食。要予約の高額オードブルではない。", "https://tabelog.com/kyoto/A2601/A260302/26044675/dtlmap/", "店舗公式メニュー・税込"],
["mabrur-sanjo", "sanjo", "マブルー ハラル ダイニング", "カレー", 35.00916030787035, 135.77069744039676, "京都市中京区中島町98 御所飴ビル2F", "https://mabrurhalal.com/access-jpn/", "https://tabelog.com/kyoto/A2601/A260202/26041208/dtlmenu/lunch/", "開店は月〜木12:00、土日祝11:30、金16:00。昼価格の終了時刻は店舗案内で確認。", "1カレーランチセット（昼のみ・金曜なし）", 980, "keihanMain", "三条", 3, "カレー、ナン、スープ、サラダ。現行公式サイトと2026年9月来店を照合。金曜は16時以降の夜のみ。移転前の中之町とは別。", "https://tabelog.com/kyoto/A2601/A260202/26041208/dtlmap/", "公式と2026年現地注文の税込額"],
["paratik-kujo", "foodarea-kujo-east", "パラティク レストラン 九条店", "カレー", 34.97934982788534, 135.75831662010435, "京都市南区東九条下殿田町50-2 山よしビル", "https://tabelog.com/kyoto/A2601/A260604/26019036/", "https://tabelog.com/kyoto/A2601/A260604/26019036/dtlmenu/lunch/", "昼11:00〜14:30 L.O.、夜17:00〜22:30 L.O.（店舗の営業時間欄）。", "日替わりカレーランチ（昼）", 890, "karasuma", "九条", 3, "カレー、ナンまたはライス、サラダ、ドリンク。学生ランチとクーポンは別で、通常日替わりに引かない。貸切以外の一般利用向け。", "https://tabelog.com/kyoto/A2601/A260604/26019036/dtlmap/", "店舗公開ランチ・税込", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 660, "closes": 870}]],
["yaosada-shijo", "shijo", "ごはん処 矢尾定", "定食", 35.002594877870074, 135.75672865034028, "京都市下京区新町通綾小路上ル四条町361", "https://www.yaosada.com/gohandokoro", "https://tabelog.com/kyoto/A2601/A260201/26007917/dtlmenu/lunch/", "ランチ営業・休業日は公式確認。", "日替定食（昼・数量限定）", 1200, "karasuma", "四条", null, "公式日替定食・税込。なくなり次第終了。別の仕出し商品・予約条件や配送料を含まない。", "https://tabelog.com/kyoto/A2601/A260201/26007917/dtlmap/", "企業公式と店舗公開価格を照合・税込"]
];
export const shops77=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices77=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit77=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
