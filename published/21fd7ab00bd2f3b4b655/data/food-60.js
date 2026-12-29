import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["genkiya-sanjo","nijo","元気や 三条店","弁当",35.00863549969861,135.74403627754714,"京都市中京区西ノ京南聖町4-12","https://map.yahoo.co.jp/v3/place/Z7ZGuRKr4-A","https://tabelog.com/kyoto/A2601/A260203/26034237/dtlrvwlst/B536075820/","営業時間と在庫は店頭で確認。持ち帰り。","ご飯・主菜・副菜入りの店頭弁当（持ち帰り）",380,"tozai","二条",5,"2026年6月に購入確認の弁当一個の支払額。惣菜の追加は別、品物により価格が異なる。四条大宮店とは別店舗。","https://tabelog.com/kyoto/A2601/A260203/26034237/dtlmap/","2026年6月の税込店頭支払額"],
["nariichi-castle","castle","おにぎり処 成いち","弁当",35.0086195278639,135.7493498404063,"京都市中京区三条通大宮東入御供町284-4","https://sanjokai.kyoto.jp/?shop=nari1","https://kyotopi.jp/articles/4XnO6","11:00〜17:00、ごはんがなくなり次第終了。不定休。","おにぎり2種と米粉唐揚げ（持ち帰りの組み合わせ例）",710,"tozai","二条城前",7,"2026年10月の税込単品価格で、しば漬け290円＋かつおクリームチーズ310円＋米粉唐揚げ110円。店内のセット価格ではない。","https://tabelog.com/kyoto/A2601/A260203/26041136/dtlmap/","2026年10月取材の持ち帰り税込価格の合算"],
["chubei-sanjo","nijo","賄い屋 忠兵衛","弁当",35.008630717862594,135.74527537040925,"京都市中京区西ノ京池ノ内町7-6","https://sanjokai.kyoto.jp/?shop=%E8%B3%84%E3%81%84%E5%B1%8B","https://kyotopi.jp/articles/knsQ4","持ち帰り。営業時間・売り切れは店舗案内を確認。","焼サバ弁当（持ち帰り）",780,"tozai","二条",8,"2026年の現地取材で確認した店頭の税込弁当価格。量り売り惣菜とは別。","https://tabelog.com/kyoto/A2601/A260203/26024697/dtlmap/","2026年の現地取材・税込店頭価格"],
["donburidon-muromachi","shijo","DONBURI・丼 四条室町店","弁当",35.002549247870526,135.7580358003389,"京都市下京区鶏鉾町501 カワモトビル1F","https://www.donburidon-kyoto.com/","https://www.donburidon-kyoto.com/","11:00〜20:00、売り切れ次第終了。持ち帰り。","和風ポンから揚げ弁当（持ち帰り）",702,"karasuma","四条",3,"店舗公式税別650円に持ち帰り税率8%を適用。配達サイトの価格とは別。","https://tabelog.com/kyoto/A2601/A260101/26012681/dtlmap/","店舗公式の税別額から持ち帰り税込額を算出"],
["moku-maru","maru","おばんざいカフェ 杢","定食",35.01973803785939,135.75733548051304,"京都市上京区東立売町203-21 グリーンハイツマリヤ1F","https://tabelog.com/kyoto/A2601/A260202/26028832/","https://tabelog.com/kyoto/A2601/A260202/26028832/dtlrvwlst/B537526080/","昼のワンプレート。売り切れ・営業日は店舗案内を確認。","日替わりワンプレートランチ（ご飯・汁物・副菜付き）",1000,"karasuma","丸太町",null,"2026年実食の支払額。複数の来店記録で同額を確認。献立は日替わり。全席禁煙の掲載。","https://tabelog.com/kyoto/A2601/A260202/26028832/dtlmap/","2026年の税込実食額"]
];
export const shops60=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices60=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit60=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
