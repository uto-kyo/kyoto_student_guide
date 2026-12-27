import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["kamadoya-shugakuin","shugakuin","本家かまどや 修学院店","弁当",35.050100007850915,135.79129847079588,"京都市左京区山端壱町田町8-6","https://www.honkekamadoya.co.jp/shop/%E4%BF%AE%E5%AD%A6%E9%99%A2%E5%BA%97/","https://www.honkekamadoya.co.jp/menu/%E3%81%AE%E3%82%8A%E5%BC%81%E5%BD%93/","10:00〜14:00／17:00〜20:30、水曜休。12/29の14時〜1/6休。持ち帰り。","のりタルタル弁当（持ち帰り）",490,"eizan","修学院",1,"公式の標準税込額。修学院店の持ち帰り一食。ごはんの増減、配達の最低注文額は別。","https://tabelog.com/kyoto/A2601/A260303/26023900/dtlmap/"],
["toiro-mibubaba","nijo","お野菜おおい目 つねのご飯 といろ","弁当",35.00816447786266,135.74454281040505,"京都市中京区壬生馬場町14-27","https://toiro-yasai.com/access/","https://toiro-yasai.com/food/","通常月〜土11時から、夕食は月火水金。店頭持ち帰りの受取時間は公式確認。","日替わり弁当（持ち帰り）",800,"jrSagano","二条",null,"個店公式の税込額。店内の日替わり定食・魚定食、夜の単品料理とは別。","https://tabelog.com/kyoto/A2601/A260203/26038786/dtlmap/"],
["fumiya-ginkakuji-rice","foodarea-ginkakuji-walk","御米司ふみや","丼",35.02730309786705,135.79649537056196,"京都市左京区銀閣寺町65","https://tabelog.com/kyoto/A2601/A260302/26024868/","https://tabelog.com/kyoto/A2601/A260302/26024868/dtlmenu/","10:30〜16:00（料理L.O.15:00）、火・水曜休。祝日は変更の場合あり。","やまとろセット（卵かけご飯・白味噌汁）",1300,32,"銀閣寺前",2,"2026年11月更新の店舗掲載税込額。旧記事の別セットやおにぎり1個は一食に使わない。","https://tabelog.com/kyoto/A2601/A260302/26024868/dtlmap/"],
["star-deli-nishiki","kawara","洋食惣菜 スター食堂 御幸町錦上ル","弁当",35.005290137066105,135.76650637919886,"京都市中京区御幸町通錦小路上る船屋町394 ウイズユービル1F","https://www.star-kyoto.co.jp/restaurant/shop-16/","https://tabelog.com/kyoto/A2601/A260201/26035686/dtlmenu/lunch/","通常11:30〜19:00。日替わり弁当は昼の限定15食。年内12/28まで、年始は公式確認。","日替わり洋食弁当（限定15食・持ち帰り）",700,"hankyu","京都河原町",4,"店舗公式からリンクされた支店メニューの税込額。現在の店頭掲示を2026年の訪問記事でも照合。予約可、売切後の提供なし。","https://tabelog.com/kyoto/A2601/A260201/26035686/dtlmap/"]
];
export const shops65=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices65=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit65=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
