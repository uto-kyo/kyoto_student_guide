import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["cafe-jurin-fukakusa", "foodarea-fukakusa", "カフェ樹林", "弁当", 34.9637329, 135.7660986, "京都市伏見区深草塚本町67", "https://www.cafe-jurin.com/", "https://www.cafe-jurin.com/", "営業・受取は公式案内で確認。", "幸せ弁当（店頭、価格帯の上限）", 700, "keihanMain", "龍谷大前深草", 5, "運営公式の幸せ弁当は税込600〜700円。金額は上限表示。別枠の宅配・イベント弁当ではない。", "https://cafe-cherche.com/place/145727", "運営公式の通常税込価格帯"],
["shorai-gojo", "gojo", "将来キッチン 五条店", "カレー", 34.99529957192113, 135.7599078251486, "京都市下京区大坂町383-6 MILLY烏丸五条2F", "https://r.gnavi.co.jp/4kgrdzw00000/", "https://r.gnavi.co.jp/4kgrdzw00000/lunch/", "11:00〜15:00（L.O.14:30）・17:00〜23:00。通常無休。", "カレーライスランチ（大人、基本のカレー1種＋ライス）", 700, "karasuma", "五条", 1, "店別ランチ表示。子どもメニューと同額だが別商品。一部のカレーの種類は加算、税込明記なし。", "https://r.gnavi.co.jp/4kgrdzw00000/map/", "個店掲載の通常昼価格（税込明記なし）", [{"days": [0, 1, 2, 3, 4, 5, 6], "opens": 660, "closes": 870}]],
["kisoba-tokiwa-teramachi", "city", "生そば常盤", "定食", 35.00889865486698, 135.76725322615474, "京都市中京区天性寺前町523", "https://tabelog.com/kyoto/A2601/A260201/26009990/", "https://tokiwa.g3.xrea.com/", "11:00〜16:00（水休）。取材時のL.O.は15:30。早仕舞いあり。", "本日の日替り定食（普通ライス）", 980, "tozai", "京都市役所前", null, "毎日3種類から選べる定食。普通ライスで税込980円。小ライス930円、大盛り1,030円。内容は日替りで、売り切れなどで早く閉まる場合あり。", "https://tabelog.com/kyoto/A2601/A260201/26009990/dtlmap/", "寺町の店舗公式・日替り定食の税込額", [{"days": [0, 1, 2, 4, 5, 6], "opens": 660, "closes": 930}]],
["takonari-tokiwa", "foodarea-uzumasa-west", "粉もの屋 蛸鳴", "軽食", 35.020731707842, 135.70526407056, "京都市右京区常盤馬塚町12-21", "https://takonari.jp/", "https://osumituki.com/foodie/227638.html", "店内利用・持ち帰り。営業時間・売切れは個店案内を確認。", "たこ焼き10個（軽食）", 600, "randen", "常盤", null, "2026年12月の店頭取材では税込600円。店舗公式の10個550円と異なるため、現在の会計額は店頭で確認。", "https://map.yahoo.co.jp/v3/place/5kvPmyW3Bkg", "2026年12月の取材確認税込"]
];
export const shops120=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices120=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit120=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
