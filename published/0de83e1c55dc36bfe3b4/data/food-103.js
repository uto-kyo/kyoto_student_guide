import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["ramen-yatai-taishogun", "kita", "らーめん屋台", "ラーメン", 35.02343558784891, 135.73181816056822, "京都市北区大将軍東鷹司町153", "https://tabelog.com/kyoto/A2601/A260501/26042899/", "https://ramen-yatai-kinkakuji-taiwan-ramen.vercel.app/", "営業は店舗掲載で確認。", "ラーメン（店内）", 800, 205, "大将軍", 1, "同一住所の店案内で税込。チャーシュー入り台湾ラーメンは1,000円、宅配価格は別。市バス205号系統。", "https://tabelog.com/kyoto/A2601/A260501/26042899/dtlmap/", "店舗案内の通常税込"],
["nakanoya-ryoanji", "foodarea-ryoanji-north", "本場さぬき手打うどん 中野屋 京都店", "うどん", 35.0282349678427, 135.72190653062367, "京都市右京区谷口垣ノ内町7-22", "https://tabelog.com/kyoto/A2601/A260402/26000404/", "https://tabelog.com/kyoto/A2601/A260402/26000404/dtlrvwlst/B534662244/", "営業日は店舗掲載を確認。店舗掲載では全席禁煙。", "ぶっかけうどん（並・店内）", 430, "randen", "龍安寺", null, "2026年8月の並盛注文価格。天ぷら、おにぎり、別の笑福亭とは区別。", "https://tabelog.com/kyoto/A2601/A260402/26000404/dtlmap/", "2026年の実注文額（本文に税込の語なし）"],
["pinnata-kitano", "kita", "食堂とカフェ ピナータ", "定食", 35.02631279784868, 135.73683074059377, "京都市上京区西町17-2 吉田マンション2F", "https://tabelog.com/kyoto/A2601/A260501/26028501/", "https://tabelog.com/kyoto/A2601/A260501/26028501/dtlrvwlst/B523455313/?type=0", "ランチ11:00から売切終了の掲載。火・水休。", "どんぶり定食（昼の実注文例）", 980, "randen", "北野白梅町", null, "2026年3月の注文額。Cミックス定食とは別。同内容・同額の提供継続は未確認。", "https://tabelog.com/kyoto/A2601/A260501/26028501/dtlmap/", "2026年の実注文額（本文に税込の語なし）"]
];
export const shops103=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices103=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit103=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
