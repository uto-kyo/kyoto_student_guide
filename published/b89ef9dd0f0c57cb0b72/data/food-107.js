import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["coco-kokocafe-fushimi", "foodarea-sumizome", "カフェ＆ランチ虎虎（ココ）", "定食", 34.945548637909, 135.76516105975813, "京都市伏見区撞木町1155-3", "https://fushimi-kyoto.mypl.net/shop/00000377709/", "https://fushimi-kyoto.mypl.net/shop/00000377709/menu", "平日11:00〜15:00、土日祝休。2026/12/28〜2027/1/4休業。1/5再開予定。", "日替わりランチ（店内）", 750, "kintetsuKyoto", "伏見", null, "日替わりサービスランチはご飯の量を選べます。売り切れ次第終了。喫煙区分は店に確認。", "https://tabelog.com/kyoto/A2601/A260601/26010184/dtlmap/", "店舗の税込メニューと2026年3月の日替わり紹介を照合", [{"days": [1, 2, 3, 4, 5], "opens": 660, "closes": 900}]],
["machikadoya-gojo", "gojo", "街かど屋 烏丸五条店", "丼", 34.99652642787503, 135.76017295027654, "京都市下京区五条通烏丸東入松屋町418", "https://www.meshiya.co.jp/shop/500/", "https://www.meshiya.co.jp/brand_standard/machikadoya/", "店舗公式で最新の営業時間を確認。", "玉子丼（並・みそ汁付き）", 650, "karasuma", "五条", null, "通常グランドメニューの公式税込。750円のミニうどん付きとクーポンは別。販売・価格は一部店舗で異なる場合あり。", "https://tabelog.com/kyoto/A2601/A260201/26018814/dtlmap/", "運営会社の通常税込表示"],
["kujira-shokudo-nishikyogoku", "foodarea-nishikyogoku", "くじら食堂（西京極）", "定食", 34.99676283786025, 135.71425136031112, "京都市右京区西京極郡町46 ラビットハイツ1F", "https://tabelog.com/kyoto/A2601/A260401/26035443/", "https://tabelog.com/kyoto/A2601/A260401/26035443/dtlrvwlst/", "臨時休業・昼の定食営業時間は店舗掲載で確認。", "肉吸い定食（唐揚げ選択、実注文例）", 900, "hankyu", "西京極", 10, "2026年10月の同店注文。過去の850円、別の品やセットと混同しない。聖護院のキッチンくじらとは別。", "https://tabelog.com/kyoto/A2601/A260401/26035443/dtlmap/", "2026年の実注文表示（本文に税込の語なし）"],
["akaho-tambaguchi", "foodarea-tanbaguchi-west", "愛海宝（あかほ）", "定食", 34.99717972494183, 135.74085151393064, "京都市下京区中堂寺北町37-7 サード・ソーキュー1F", "https://akaho-kyoto.com/", "https://tabelog.com/kyoto/A2601/A260203/26042596/dtlmenu/lunch/", "ランチ対象日・ラストオーダーは個店で確認。", "おばんざいオールスター（昼の日替わり）", 900, "jrSagano", "丹波口", 4, "ご飯・みそ汁・漬物付きの昼食。ランチは禁煙席、夜の喫煙営業・宴会料金とは別。旧所在地は対象外。", "https://tabelog.com/kyoto/A2601/A260203/26042596/dtlmap/", "店舗公開ランチ表示（税込明記は店頭確認）"],
["restaurant-patio-krp", "foodarea-tanbaguchi-west", "レストラン パティオ（KRP）", "定食", 34.99520298786942, 135.7399194402774, "京都市下京区中堂寺南町134 京都リサーチパーク1号館1F", "https://restaurantpatio.food.blog/", "https://restaurantpatio.food.blog/", "平日ランチ11:30〜14:00、土日祝休。", "日替わり定食（掲載範囲の下限）", 750, "jrSagano", "丹波口", null, "運営者が一般利用可と表示。公式の日替わり定食『750円〜』の下限のみ、日・品目により変動。社員専用や予約弁当扱いにしない。", "https://tabelog.com/kyoto/A2601/A260203/26017186/dtlmap/", "運営者の食事表示下限（本文に税込の語なし）"]
];
export const shops107=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='coco-kokocafe-fushimi'?{closure:{from:'2026-12-28',through:'2027-01-04',label:'年末年始休業',source:'https://fushimi-kyoto.mypl.net/shop/00000377709/news?d=3530719'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices107=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit107=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
