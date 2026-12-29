import {confirmed} from './food-04.js';
const checked='2026-12-27';
const rows=[
["yamato-nishioji", "foodarea-nishioji-south", "焼肉大和", "定食", 34.98423647787397, 135.73233162017192, "京都市下京区七条御所ノ内本町67", "https://yakiniku-yamato.jp/shop/", "https://yakiniku-yamato.jp/lunch_menu/", "通常の昼営業は火・木・土11:00〜14:00。日祝は通常昼なし。年末年始は公式の営業案内を確認。", "大和セット（昼）", 950, 202, "西大路八条", null, "店公式の税込950円。20歳未満は禁煙席のみ利用可。JR西大路駅からの店公式徒歩時間は3分で、バス停の徒歩時間ではありません。", "https://tabelog.com/kyoto/A2601/A260604/26039203/dtlmap/", "支店公式の通常昼・税込"],
["kura-nishioji-nanajo", "foodarea-nishioji-south", "くら寿司 西大路七条店", "弁当", 34.9880174478717, 135.73275107020982, "京都市下京区西七条南衣田町96", "https://shop.kurasushi.co.jp/detail/38", "https://www.kurasushi.co.jp/store/pdf/take_city_115.pdf", "持ち帰り通常11時から閉店30分前。年末の営業時間・予約枠は店舗ページを確認。", "くら寿司大人気セット（1人前・9貫・持ち帰り）", 780, 202, "西大路七条", null, "店舗の115円価格帯に対応した公式関西メニューの9貫1人前。税込で容器代を含みます。写真は3人前。", "https://tabelog.com/kyoto/A2601/A260604/26013042/dtlmap/", "価格帯を照合した関西公式持ち帰り・税込"],
["engiya-deli", "foodarea-nishikyogoku", "お弁当とおばんざい Engiya Deli", "弁当", 34.99009636763216, 135.71753927458366, "京都市右京区西京極北裏町27-15 ウィルパークビル1-A", "https://wind-life.moo.jp/engiya-deli/", "https://wind-life.moo.jp/engiya-deli/#deli-bento-menu", "通常平日11:00〜14:00、L.O.13:30。土日祝休。年末休業は1/4まで、1/5再開予定。", "ゴクカラ 鶏めし（ごはん並・持ち帰り）", 700, 33, "西京極小学校前", null, "店公式の税込。店頭持ち帰りの通常額で、企業向け配達とは別。徒歩5分は阪急西京極駅から。", "https://wind-life.moo.jp/engiya-deli/", "店舗公式・税込"],
["gusto-nishikyogoku", "foodarea-nishikyogoku", "ガスト 京都西京極店", "洋食", 34.98583553706373, 135.72025037903478, "京都市右京区西京極畑田町9-1", "https://store-info.skylark.co.jp/gusto/map/011281/", "https://www.skylark.co.jp/gusto/paper_menu/b_pattern/index.html", "通常のランチは平日10:30〜17:00（祝日除く）。12/29〜1/3はランチ取扱休止。", "チーズINハンバーグランチ（No.101・店内）", 879, 33, "葛野大路八条", null, "支店から案内されるB価格帯ランチ版の税込。ライスまたはパン・日替わりスープ付き。宅配/持ち帰り価格ではありません。", "https://tabelog.com/kyoto/A2601/A260401/26023074/dtlmap/", "支店の公式価格帯を照合・税込"],
["kfc-nishikyogoku", "foodarea-nishikyogoku", "ケンタッキーフライドチキン 西京極店", "軽食", 34.99559, 135.71369, "京都市右京区西京極新明町15", "https://search.kfc.co.jp/map/920", "https://www.kfc.co.jp/menu/031782007", "通常10:00〜22:00。年末年始の変更は店舗を確認。", "オリジナルチキンバーガー（単品）", 490, 80, "西京極運動公園前", null, "全国公式の通常税込。店舗ごとの価格・取扱差に注意。配送料やランチセットの価格ではありません。", "https://mapcarta.com/ja/N8882386499", "全国通常メニュー・税込（店舗差あり）"],
["cocon-kyoto", "foodarea-nishikyogoku", "cocon café", "カレー", 34.98467476786841, 135.715747420188, "京都市右京区西京極橋詰町2-1", "https://cocon-cafe.uncocon.jp/", "https://cocon-cafe.uncocon.jp/img/allmenu.jpg", "通常10:00〜16:30、ランチ11:00〜14:00。不定休。営業日は公式を確認。", "スパイシーカレー（店内ランチ）", 1280, 33, "桂大橋", 1, "店舗公式メニュー画像の税込。スープ・サラダ付き。徒歩1分は店舗案内。", "https://tabelog.com/kyoto/A2601/A260401/26041907/dtlmap/", "店舗公式昼メニュー・税込", [{days:[0,1,2,3,4,5,6],opens:660,closes:840}], "2026-12-29"]
];
export const shops81=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices81=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows,menuChecked=checked])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],menuChecked),...(basis?{basis}:{})}]));
export const transit81=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
