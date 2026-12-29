import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["dairikimochi-umezu", "foodarea-matsuo", "大力餅食堂（梅津）", "定食", 35.002176537044896, 135.69367487921846, "京都市右京区梅津中倉町26-25", "https://tabelog.com/kyoto/A2601/A260403/26011283/", "https://retty.me/area/PRE26/ARE114/SUB11402/100001018445/", "昼11:00〜15:00。木曜などの定休・変更は店頭案内を確認。", "ハンバーグ定食（実注文例）", 1150, 28, "梅宮大社前", 1, "2026年12月19日の同店来店例。古いけいらんうどん730円・唐揚げ定食930円は現在価格として使わない。花園の同名店とは別、全席禁煙。", "https://tabelog.com/kyoto/A2601/A260403/26011283/dtlmap/", "2026年12月の実注文額（税込の明記なし）"],
["ofumisan-umezu", "foodarea-matsuo", "ごはん処 おふみさん", "定食", 35.002646787850566, 135.69555660038364, "京都市右京区梅津前田町58-1", "https://tabelog.com/kyoto/A2601/A260403/26040390/", "https://tabelog.com/kyoto/A2601/A260403/26040390/dtlmenu/", "昼営業時間・定休は店の最新案内を確認。", "和風定食（日替わりの魚）", 880, "hankyuArashi", "松尾大社", 10, "店舗公開メニューの税込。魚は日替わり、別のとんかつ定食・惣菜持帰りとは別。", "https://tabelog.com/kyoto/A2601/A260403/26040390/dtlmap/", "個店の公開税込価格"],
["daimin-fushimi-azumacho", "foodarea-momoyama", "中華料理 大珉", "ラーメン", 34.93508852791398, 135.75994158965614, "京都市伏見区東町207-3", "https://daimin-kyoto.com/info/", "https://daimin-kyoto.com/menu/", "11:30〜21:00。月・水曜休。月曜が祝日の場合は営業し、翌火曜休。", "醤油ラーメン（一般の通常一杯）", 800, "keihanMain", "伏見桃山", 8, "通常の醤油ラーメンは税込800円。ミニ550円・園児と小学生の子供ラーメン680円は別。全席禁煙。", "https://tabelog.com/kyoto/A2601/A260601/26007851/dtlmap/", "個店公開の一般税込", [{"days": [0, 2, 4, 5, 6], "opens": 690, "closes": 1260}]],
["waya-shinkyogoku", "kawara", "和牛食堂 和や", "丼", 35.00475903787207, 135.76728749035473, "京都市中京区中之町542-2 いさみビルB1", "https://tabelog.com/kyoto/A2601/A260202/26045751/", "https://www.kyoto-shiyakusho-lunch.net/archives/10550", "通常11:30から、火・水などの定休は店案内を確認。", "塩ホルモン丼", 880, "hankyu", "京都河原町", 3, "2026年9月移転後の塩ホルモン丼の実注文税込。12月の別品『和牛ホルモン丼』780円と混同しない。", "https://tabelog.com/kyoto/A2601/A260202/26045751/dtlmap/", "新京極の同店実注文税込"]
];
export const shops112=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')||address.includes('京都高島屋T8')||address.includes('京都高島屋T8')||address.includes('京都高島屋T8')||address.includes('京都高島屋T8')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices112=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit112=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
