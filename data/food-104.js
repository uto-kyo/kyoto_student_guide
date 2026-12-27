import {confirmed} from './food-04.js';
const checked='2026-12-28';
const rows=[
["horin-kuinabashi", "kuinabashi", "中国料理 鳳麟", "中華", 34.96247423709174, 135.76160537876981, "京都市伏見区竹田久保町62-1-2 足立ハイツ1F", "https://tabelog.com/kyoto/A2601/A260601/26016292/", "https://r.gnavi.co.jp/d9x0jwtv0000/lunch/", "ランチ11:30〜14:30（水〜日・祝・祝前日の店舗掲載）。", "天津飯定食（昼、スープ・揚物付き）", 825, "karasuma", "くいな橋", 5, "店舗の通常ランチ表示。旧800円の税込根拠としては使わない。20歳未満は禁煙席のみ利用可と店舗掲載（https://www.hotpepper.jp/strJ001177352/map/）。", "https://tabelog.com/kyoto/A2601/A260601/26016292/dtlmap/", "店舗ランチの表示額（税込表記は掲載画面を確認）"],
["cafe-ryukoku-and", "foodarea-fukakusa", "Café Ryukoku ＆", "定食", 34.96293462789855, 135.76701896993248, "京都市伏見区深草塚本町67 龍谷大学深草キャンパス成就館1F", "https://ryukoku-koyukai.jp/service/usage/", "https://tabelog.com/kyoto/A2601/A260601/26035993/dtlrvwlst/", "食事提供・学内営業は大学の厚生施設日程に従う。長期休暇や行事は別。", "ランチプレート（2026年8月の注文例）", 630, "keihanMain", "龍谷大前深草", null, "龍谷大学校友会が一般利用可能と明記。2026年8月の食事価格例で同額は非保証。期間限定の学内企画や古い500円カレーとは別。", "https://tabelog.com/kyoto/A2601/A260601/26035993/dtlmap/", "2026年の実注文額（本文に税込の語なし）"],
["teppan-kuinabashi", "kuinabashi", "てっぱん（くいな橋）", "丼", 34.962961513565276, 135.76093725461416, "京都市伏見区竹田久保町2-93", "https://tabelog.com/kyoto/A2601/A260601/26042918/", "https://tabelog.com/kyoto/A2601/A260601/26042918/dtlrvwlst/B532906676/", "昼・夜の営業日は店情報を確認。", "スタミナ丼（現住所での注文例）", 800, "karasuma", "くいな橋", null, "2026年8月の同品の注文額。大将軍のお好み処てっぱんとは別。古い500円告知や公式確認が取れない学割・お代わりは価格に反映しない。", "https://tabelog.com/kyoto/A2601/A260601/26042918/dtlmap/", "2026年の実注文額（本文に税込の語なし）"],
["kissakaba-fuji-kuinabashi", "kuinabashi", "喫酒場ふじ", "洋食", 34.963116157896515, 135.76099745993852, "京都市伏見区竹田久保町2-90", "https://tabelog.com/kyoto/A2601/A260601/26042129/", "https://tabelog.com/kyoto/A2601/A260601/26042129/dtlmenu/", "昼の営業は料理L.O.15:20。日曜と不定休は店舗掲載で確認。", "オムライスセット（昼）", 950, "karasuma", "くいな橋", 3, "店舗公開の昼食。酒場の夜料金・貸切とは別。くいな橋1番出口。", "https://tabelog.com/kyoto/A2601/A260601/26042129/dtlmap/", "店舗公開のランチ表示（税込表記は店舗で確認）"],
["shinpuku-fushimi", "foodarea-fukakusa", "新福菜館 伏見店", "ラーメン", 34.94905779790467, 135.75859296979817, "京都市伏見区深草泓ノ壺町31", "https://tabelog.com/kyoto/A2601/A260601/26019723/", "https://tabelog.com/kyoto/A2601/A260601/26019723/dtlrvwlst/B533565984/", "昼夜の営業と曜日は店舗掲載で確認。", "ラーメン（並・店内）", 950, "kintetsuKyoto", "伏見", null, "2026年8月の伏見店の注文額。京都駅本店や府立医大前店とは別。2020年以降完全禁煙の店掲載あり。", "https://tabelog.com/kyoto/A2601/A260601/26019723/dtlmap/", "2026年の実注文額（本文に税込の語なし）"]
];
export const shops104=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices104=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit104=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
