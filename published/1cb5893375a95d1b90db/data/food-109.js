import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["manryo-furukawacho", "east", "古川町 万両", "うどん", 35.00823309434701, 135.77879618704543, "京都市東山区古川町548", "https://www.furukawacho.com/information/古川町-万両/", "https://www.hotpepper.jp/strJ001090297/food/", "うどんの提供枠は店の営業時間・当日案内を確認。", "きつねうどん", 700, "tozai", "東山", null, "店舗公開のうどん・そば欄の価格。1,500円の昼定食や宴会価格とは別。", "https://tabelog.com/kyoto/A2601/A260301/26017829/dtlmap/", "店舗公開メニュー税込"],
["slowjet-okazaki-zoo", "foodarea-okazaki-hill", "SLOW JET COFFEE IN THE ZOO", "パン", 35.01345299787217, 135.78497033043016, "京都市左京区岡崎法勝寺町 京都市動物園正面入口・学習利便施設1F", "https://zoo.slowjetcoffee.com/", "https://r.gnavi.co.jp/bpyvgxwk0000/menu2/", "京都市動物園の休園日・季節で異なる。", "ソーセージ＆コーンのパニーニ（単品）", 800, 32, "岡崎公園 動物園前", null, "施設公式で入園券なしで利用できることを確認。ドリンクセットとは別。", "https://tabelog.com/kyoto/A2601/A260301/26026016/dtlmap/", "同店のフードメニュー額（本文に税込の語なし）"],
["hatsuneya-murasakino", "kita", "石臼蕎麦 初音屋", "そば", 35.04087211784375, 135.75038133073136, "京都市北区紫野西御所田町23", "https://page.line.me/063cbsfx", "https://www.hotpepper.jp/strJ001286913/food/", "昼11:30〜14:30目安。定休日・時期で変わるため公式を確認。", "ざるそば", 900, "karasuma", "北大路", null, "店設定の税込。市バス北大路堀川（205・206号）から徒歩約2分。旧小山初音町の位置ではない。", "https://tabelog.com/kyoto/A2601/A260503/26018747/dtlmap/", "店舗公開メニュー税込"],
["100hours-curry-kitaoji", "kita", "100時間カレー イオンモール北大路店", "カレー", 35.04484400784369, 135.75813605076604, "京都市北区小山北上総町49-1 イオンモール北大路1F", "https://100hourscurry.jp/shop/kitaoji_vivre.html", "https://100hourscurry.jp/shop/img/menu/kitaoji_vivre.jpg?2507", "通常10:00〜21:00（LO20:30）。施設日程に準じる。", "牛肉と玉ねぎカレー（中／1人前）", 814, "karasuma", "北大路", null, "店舗別メニュー画像で中は税込814円。小税込517円は半人前、持帰り価格とは別。駅直結のフードコート。", "https://tabelog.com/kyoto/A2601/A260503/26037947/dtlmap/", "個店公式画像の店内税込"],
["ringerhut-kitaoji", "kita", "リンガーハット イオンモール北大路店", "中華", 35.04516637784359, 135.75847426076905, "京都市北区小山北上総町49-1 イオンモール北大路1F", "https://shop.ringerhut.jp/detail/r0811/", "https://www.ringerhut.jp/menu/champon/nagasaki_cp/", "通常10:00〜21:00（LO20:30）。施設日程に準じる。", "長崎ちゃんぽん（店内レギュラー／200g）", 860, "karasuma", "北大路", null, "公式の標準価格。四条河原町店は特別価格で別扱い、北大路店のクーポンや持帰りは別。駅直結。", "https://tabelog.com/kyoto/A2601/A260503/26025310/dtlmap/", "公式告知の税込標準額"],
["58diner-okazaki", "foodarea-okazaki-hill", "58DINER", "洋食", 35.013771397870066, 135.77897535043755, "京都市左京区岡崎最勝寺町2-38", "https://58diner.com/", "https://58diner.com/menu", "曜日・年始の営業時間は公式で確認。", "シンプルバーガー（単品）", 1030, "tozai", "東山", 7, "公式の単品価格。サイド付きや旧キャンペーン価格とは別。", "https://tabelog.com/kyoto/A2601/A260301/26004510/dtlmap/", "公式メニュー表示（本文に税込の語なし）"]
];
export const shops109=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')||address.includes('京都高島屋T8')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices109=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit109=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
