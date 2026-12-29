import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["ohsho-nishioji-gojo", "sai", "餃子の王将 西大路五条店", "中華", 34.99922212011886, 135.73016083333334, "京都市右京区西院南高田町19-1", "https://map.ohsho.co.jp/b/ohsho/info/1045/", "https://www.ohsho.co.jp/menu/west/post_397.html", "通常10:00〜24:00（L.O.23:30）。12/31・1/1休、12/30と1/2〜3は短縮。", "天津飯（店内）", 693, 205, "西大路五条", 1, "京都を含む通常の地域別公式税込額。持ち帰りは別。取り扱い・品切れは要確認。徒歩約1分は同じ住所の公式求人案内。", "https://map.ohsho.co.jp/b/ohsho/info/1045/", "京都を含む地域別公式メニュー・税込"],
["kitchen-kei-saiin", "sai", "酔いどれキッチンけい", "定食", 35.00120508489152, 135.73011606931686, "京都市右京区西院北矢掛町46-2 第2シンワ会館 ESSERE 1F", "https://kitchenkei.owst.jp/", "https://kitchenkei.owst.jp/", "月〜土17:30〜22:00（料理L.O.21:00）。日曜休、昼再開は未確認。", "おばんざいメインセット（唐揚げ・ご飯）", 1100, "hankyu", "西院", 6, "公式グランドメニューのBセット。おばんざいと唐揚げ、ご飯の組み合わせ。飲み物や席料の有無・当日の条件は来店前に確認。全席禁煙、子ども可。", "https://kitchenkei.owst.jp/", "店舗別公式メニュー・税込", [{"days": [1, 2, 3, 4, 5, 6], "opens": 1050, "closes": 1260}]],
["rogu-saiin", "sai", "鉄板焼・お好み焼 ろぐ 西院", "お好み焼き", 34.99564720108165, 135.73198345355763, "京都市右京区西院東中水町7 日商岩井朱雀マンション101", "https://rogu.owst.jp/map", "https://rogu.owst.jp/foods", "17:30〜24:00（料理L.O.23:00、飲物L.O.23:30）。", "お好み焼きMサイズ（豚・ソース味）", 1070, 205, "西大路五条", null, "公式税込の組み合わせ例。Mサイズ900円に豚170円、ソース味は無料。店舗案内は西大路五条バス停前、阪急西院駅から徒歩12分。飲み物や席料の当日条件は来店前に確認。全席禁煙、子ども可。", "https://rogu.owst.jp/map", "店舗別公式メニュー・税込", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 1050, "closes": 1380}]]
];
export const shops70=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices70=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],['kitchen-kei-saiin','rogu-saiin'].includes(key)?'2026-12-29':checked),...(basis?{basis}:{})}]));
export const transit70=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
