import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["takashima-ichijoji","ichijoji","お食事処 高嶋","うどん",35.04307810785285,135.78336502073049,"京都市左京区一乗寺赤ノ宮町22-1","https://tabelog.com/kyoto/A2601/A260303/26005845/","https://gcjapan-kyoto.com/takashima/","夜営業。定休・最新時刻は店舗掲載を確認","肉うどん",800,"eizan","一乗寺",null,"現地取材の店内表示額。夕食・飲み物とは別。","https://tabelog.com/kyoto/A2601/A260303/26005845/dtlmap/"],
["manbo-ichijoji","ichijoji","まんぼう食堂","丼",35.046502247851635,135.78637535076297,"京都市左京区一乗寺西杉ノ宮町38-7","https://tabelog.com/kyoto/A2601/A260303/26034286/","https://tabelog.com/kyoto/A2601/A260303/26034286/","昼の提供確認。曜日別営業は店舗案内を確認","親子丼定食（昼）",1000,"eizan","一乗寺",null,"店内注文時の価格。過去の単品850円とは別。","https://tabelog.com/kyoto/A2601/A260303/26034286/dtlmap/"],
["oumiya-takano","ichijoji","近江や","定食",35.04389631785168,135.78132632074022,"京都市左京区高野上竹屋町6-3","https://tabelog.com/kyoto/A2601/A260303/26000036/","https://tabelog.com/kyoto/A2601/A260303/26000036/","昼の提供確認。最新の曜日と時刻は店舗案内を確認","天とじ定食（ミニうどん付き）",1100,"eizan","一乗寺",null,"店内注文の価格。単品を同価格としない。","https://tabelog.com/kyoto/A2601/A260303/26000036/dtlmap/"],
["saitoya-ichijoji","ichijoji","家系ラーメン 斎藤家 一乗寺店","ラーメン",35.04695927785069,135.78432508076904,"京都市左京区高野泉町6-100","https://tabelog.com/kyoto/A2601/A260303/26041526/","https://tabelog.com/kyoto/A2601/A260303/26041526/","営業時間・売切れは店舗案内を確認","ラーメン（並）",950,"eizan","一乗寺",null,"同店の通常の注文額。周年イベントの値引き等を含めない。","https://tabelog.com/kyoto/A2601/A260303/26041526/dtlmap/"],
["bishiya-ichijoji","ichijoji","らーめん びし屋","ラーメン",35.04626309785182,135.7864856807605,"京都市左京区一乗寺東杉ノ宮町18-1 杉ノ宮ビル1F","https://tabelog.com/kyoto/A2601/A260303/26019351/","https://tabelog.com/kyoto/A2601/A260303/26019351/dtlrvwlst/B539945682/","提供日と売切れは店舗案内を確認","超徹濃豚骨ラーメン（並）",1200,"eizan","一乗寺",null,"2026年の現地注文額。特別営業の提供条件は来店前に確認。","https://tabelog.com/kyoto/A2601/A260303/26019351/dtlmap/"],
["okuyama-takano","ichijoji","お食事処 おくやま","定食",35.04367163704716,135.7835731795746,"京都市左京区高野上竹屋町17-2","https://tabelog.com/kyoto/A2601/A260303/26028741/","https://tabelog.com/kyoto/A2601/A260303/26028741/dtlrvwlst/","曜日別の営業は店舗掲載を確認","焼肉定食",850,"eizan","一乗寺",null,"現地の店内注文額（2025年10月記録を含む）。旧い日替わり500円とは区別。","https://tabelog.com/kyoto/A2601/A260303/26028741/dtlmap/"],
["jiro-ichijoji","ichijoji","ラーメン二郎 京都店","ラーメン",35.0438674370483,135.7875221795738,"京都市左京区一乗寺里ノ前町4","https://tabelog.com/kyoto/A2601/A260303/26028749/","https://tabelog.com/kyoto/A2601/A260303/26028749/","曜日と臨時休業は店の案内を確認","ラーメン（並）",1150,"eizan","一乗寺",null,"京都店の2026年来店記録の額。半分・トッピングとは別。","https://tabelog.com/kyoto/A2601/A260303/26028749/dtlmap/"],
["ikedaya-ichijoji","ichijoji","池田屋 一乗寺店","ラーメン",35.04528479572799,135.78503063001466,"京都市左京区高野玉岡町33-9","https://tabelog.com/kyoto/A2601/A260303/26017677/","https://tabelog.com/kyoto/A2601/A260303/26017677/","最新の営業・売切れは店舗案内を確認","ラーメン（プチ）",1200,"eizan","一乗寺",null,"2026年9月の店内注文額。生卵・チーズなど任意追加と旧価格は別。","https://tabelog.com/kyoto/A2601/A260303/26017677/dtlmap/"]
];
export const shops38=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices38=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit38=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
