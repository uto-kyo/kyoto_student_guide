import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["sukesan-katsura", "foodarea-kamikatsura", "資さんうどん 京都桂店", "うどん", 34.98751943786313, 135.70484878022438, "京都市西京区桂池尻町137", "https://www.sukesanudon.com/map/view/121", "https://www.sukesanudon.com/files/uploads/menu-B.pdf#page=4", "通常24時間営業。設備点検・臨休は公式確認。", "かけうどん（並・店内）", 438, "hankyuArashi", "上桂", null, "京都桂店の店内メニュー4ページのかけうどん。ミニ丼セットは麺の注文が必要。", "https://tabelog.com/kyoto/A2601/A260401/26045525/dtlmap/", "京都桂店の公式おしながき・税込", null, "2026-12-29"],
["katsuya-kamikatsura", "foodarea-kamikatsura", "かつや 京都上桂店", "丼", 34.98928686786039, 135.69980437024577, "京都市西京区上桂前田町58-5", "https://shop.arclandservice.co.jp/ae-shop/spot/detail?code=2514", "https://www.arclandservice.co.jp/katsuya/menu/?identifier=takeout-1", "通常10:30〜23:30（L.O.23:00）。12/31は18:30閉店、1/1休業、1/2から通常営業。", "ねぎタルチキンカツ丼弁当（通常サイズ・持ち帰り）", 680, "hankyuArashi", "上桂", 7, "店舗が案内する本部の持ち帰り税込額。ごはん少なめライト637円、デリバリー・クーポン価格とは別。徒歩はぐるなび店舗情報。", "https://tabelog.com/kyoto/A2601/A260401/26042343/dtlmap/", "支店から案内する公式の持ち帰り税込"],
["hotto-katsurakashinara", "foodarea-katsura", "ほっともっと 桂樫原店", "弁当", 34.97587549786715, 135.69424208011418, "京都市西京区樫原佃18", "https://store.hottomotto.com/b/hottomotto/info/64486/", "https://www.hottomotto.com/menu_list/select/26", "通常8:00〜22:00（公式）。営業日・年末年始は店舗案内を確認。", "のり弁当（持ち帰り）", 480, "hankyu", "桂", 14, "京都府公式の通常税込額、店舗・取扱による差に注意。店舗運営の求人案内に桂駅徒歩14分。", "https://tabelog.com/kyoto/A2601/A260401/26025435/dtlmap/", "京都府公式メニューと桂樫原店・税込"],
["hokka-keitoku", "foodarea-kamikatsura", "ほっかほっか亭 桂徳店", "弁当", 34.98817256345144, 135.70507601089972, "京都市西京区桂徳大寺南町10", "https://www.hht-kyoto-shiga-co.jp/16861216411600", "https://www.hht-kyoto-shiga-co.jp/16564881509697", "通常9:30〜21:30（公式）。", "のり弁当（持ち帰り）", 530, "hankyuArashi", "上桂", 14, "京滋の公式通常税込額。別チェーンのほっともっと480円とは別。徒歩14分は京滋の公式店舗案内。", "https://tabelog.com/kyoto/A2601/A260401/26024114/dtlmap/", "京滋公式の持ち帰り・税込"],
["gohanbiyori-katsura", "foodarea-katsura", "ごはん日和 桂店", "弁当", 34.97992913786705, 135.70203607014966, "京都市西京区桂南巽町133-2 桂オーエスプラザビル1F", "https://gohanbiyori.com/tempo", "https://gohanbiyori.com/menu-page", "11:00〜20:00、日曜休（現行公式）。", "のりコロッケ弁当（持ち帰り）", 650, "hankyu", "桂", 3, "公式共通メニューの通常税込。支店の品揃えで売切あり。上桂・西大路御池と別支店。徒歩は店舗公式案内。", "https://tabelog.com/kyoto/A2601/A260401/26026899/dtlmap/", "店舗と本部の通常メニュー・税込"],
["gohanbiyori-kamikatsura", "foodarea-kamikatsura", "ごはん日和 上桂店", "弁当", 34.9907462, 135.695964, "京都市西京区松尾鈴川町87-4", "https://gohanbiyori.com/tempo", "https://gohanbiyori.com/menu-page", "11:00〜20:00、日曜休（現行公式）。", "のりコロッケ弁当（持ち帰り）", 650, "hankyuArashi", "上桂", 3, "公式共通メニューの通常税込。支店の品揃えで売切あり。桂店と駅が異なる。徒歩は公式案内。", "https://map.yahoo.co.jp/v3/place/qdSACsSolZg", "店舗と本部の通常メニュー・税込"]
];
export const shops80=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='katsuya-kamikatsura'?{closure:{from:'2027-01-01',through:'2027-01-01',label:'年末年始休業',source:'https://shop.arclandservice.co.jp/ae-shop/spot/detail?code=2514'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices80=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows,menuChecked=checked])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],menuChecked),...(basis?{basis}:{})}]));
export const transit80=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
