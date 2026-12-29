import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["earth-nakadachiuri", "foodarea-horikawa", "EARTH CAFE 中立売店", "カレー", 35.025132507852824, 135.74752360057437, "京都市上京区新白水丸町462-57 プラネシア中立売 地下1階", "https://earth-cafe.net/en/", "https://earth-cafe.net/", "ランチ11:00〜15:00。不定休。", "Aランチセット（昼）", 869, 50, "大宮中立売", 1, "店公式の共通ランチ。カレー、ナン、小ライス、サラダ、ドリンク。北大路本店とは別。年末年始の営業は個店に要確認。", "https://tabelog.com/kyoto/A2601/A260202/26034346/dtlmap/", "公式共通メニュー・同支店照合・税込", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 660, "closes": 900}]],
["chojiro-kitayama-shichiku", "sendo-bus", "にぎり長次郎 北山紫竹店", "定食", 35.04940129783559, 135.74177166082356, "京都市北区紫竹西野山東町47-2", "https://store.srsholdings.com/chojiro/detail/180184/", "https://chojiro.com/pages/lunch", "通常平日11:00〜15:00（昼L.O.14:30）。特別営業日は公式確認。", "寿司盛り合わせ・赤だし（平日昼）", 980, 1, "紫野泉堂町", 2, "公式平日限定。寿司7貫と巻物、赤だし。土日祝なし。12/31〜1/2は店舗の特別営業時間。市バス北8号・北1号・6号にも停留所がある。", "https://tabelog.com/kyoto/A2601/A260503/26020701/dtlmap/", "公式共通メニュー・同支店照合・税込", [{"days": [1, 2, 3, 4, 5], "opens": 660, "closes": 870}]],
["deli-deli-onobori", "foodarea-kamigamo", "デリデリ", "弁当", 35.056950287831796, 135.7449195808976, "京都市北区大宮東小野堀町6", "https://www.delideli-kyoto.com/", "https://www.delideli-kyoto.com/", "11:00〜14:00／17:00〜21:00。月・火曜休。", "特製ビーフカレー（持ち帰り）", 900, 9, "大宮田尻町", null, "持ち帰り一食の通常税込価格。徒歩分数は未確認。店公式では御薗橋から西へ約500m。北大路駅出口1から徒歩約26分は別経路。", "https://tabelog.com/kyoto/A2601/A260503/26031464/dtlmap/", "店舗公式メニュー・税込"],
["kamadoya-kamo-kitayama", "kitayama", "本家かまどや KAMO北山店", "弁当", 35.05359011784096, 135.7669841408482, "京都市北区上賀茂松本町96-2", "https://www.honkekamadoya.co.jp/shop/%EF%BD%8B%EF%BD%81%EF%BD%8D%EF%BD%8F%E5%8C%97%E5%B1%B1%E5%BA%97/", "https://www.honkekamadoya.co.jp/menu/", "営業日・提供時間は店舗案内で確認。", "のり弁当（持ち帰り）", 460, "karasuma", "北山", 4, "公式の定番メニュー税込目安。取扱いは店舗で確認。期間限定品や旧値と区別。", "https://tabelog.com/kyoto/A2601/A260503/26023897/dtlmap/", "公式定番メニュー・税込"]
];
export const shops74=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices74=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit74=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
