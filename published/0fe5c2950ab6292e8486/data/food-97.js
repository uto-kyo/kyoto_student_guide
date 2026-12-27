import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["kazato-tofukuji", "foodarea-imakumano", "DINING 風人 KAZATO", "うどん", 34.98114, 135.77279, "京都市東山区本町15丁目749 京都第一赤十字病院C棟5階", "https://www.kyoto1.jrc.or.jp/about/floor-facility/", "https://www.kyoto1.jrc.or.jp/file/attachment/10123.pdf", "平日11:00〜15:00（食事L.O.14:30）。9:30〜11:00は軽食のみ。休診日・入館案内は公式を確認。", "かけうどん（昼・店内）", 500, 202, "東福寺", null, "病院FAQに一般食堂と明記。職員食堂の定食530円は別。バス停からは病院前、C棟5階までの館内移動は別。地図ピンは病院施設。", "https://mapcarta.com/ja/W169195875", "病院公式一般食堂メニュー表示額（PDFに税込の語なし）"],
["kabuki-tofukuji", "foodarea-imakumano", "かぶき", "丼", 34.981343325800935, 135.77051255749853, "京都市東山区本町12-228", "https://tabelog.com/kyoto/A2601/A260304/26015716/", "https://tabelog.com/kyoto/A2601/A260304/26015716/dtlrvwlst/B528000320/", "火〜日11:00〜17:00の掲載、月曜休。現金のみの案内。", "カツ丼（店内）", 950, "keihanMain", "東福寺", null, "2026年5月の実注文額。日付の古いBランチや別定食は不算入。駅からすぐの個店掲載。全席禁煙。", "https://tabelog.com/kyoto/A2601/A260304/26015716/dtlmap/", "2026年5月実注文の表示額（本文に税込の語なし）"],
["en-imakumano", "foodarea-imakumano", "食堂en", "うどん", 34.98518209788661, 135.7738964501523, "京都市東山区今熊野池田町4-14 レッドケンビルB1F", "https://syokudouenkyouto.owst.jp/", "https://syokudouenkyouto.owst.jp/", "金〜日・祝は昼営業の掲載。他の営業日は夜中心、水曜休。", "特製牛すじうどん（店内）", 990, 202, "今熊野", null, "公式税込の単品。店舗は子ども連れ歓迎を掲示。昼の品切れ・追加注文や席料の有無は当日店で確認。同ビル別階のTAITOとは別店。", "https://tabelog.com/kyoto/A2601/A260304/26043763/dtlmap/", "店舗公式・税込"]
];
export const shops97=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices97=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit97=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
