import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["crie-fuidaibyo","fuidai-bus","カフェ・ド・クリエ ホピタル 京都府立医科大学附属病院店","洋食",35.02362057786098,135.77010088054328,"京都市上京区河原町通広小路上ル梶井町465 府立医科大学附属病院1F","https://c-united.co.jp/store/detail/001459/","https://c-united.co.jp/crie/food/","平日8:00〜19:00、土日祝11:00〜16:00。パスタ提供は通常11時以降。","洋食屋さんのナポリタン",880,4,"府立医大病院前",null,"公式メニューの標準税込価格。外来棟カフェ。病院の立入案内と店舗の取扱商品を優先。配達・追加注文は含まない。","https://tabelog.com/kyoto/A2601/A260302/26017919/dtlmap/"],
["shinpuku-fuidai","kojin-bus","新福菜館 府立医大前店","ラーメン",35.0213474178625,135.77034854052016,"京都市上京区上生洲町197-6","https://tabelog.com/kyoto/A2601/A260503/26026542/","https://tabelog.com/kyoto/A2601/A260503/26026542/dtlrvwlst/B535507736/","昼営業、水曜休の現行掲載。売り切れ早終いあり。","中華そば（並）",900,4,"荒神口",null,"2026年9月の支払額。生たまごの追加50円や旧住所・京都駅近くの本店の価格を混同しない。","https://tabelog.com/kyoto/A2601/A260503/26026542/dtlmap/","2026年9月の税込実食額"],
["saiko-kojin","kojin-bus","中国酒家 西香","丼",35.02234546786148,135.7690946505311,"京都市上京区東桜町21-8","https://saiko.red/access/","https://saiko.red/food/","11:30〜14:30／17:30〜22:00、水曜休・臨休あり。","五目炒飯",880,4,"荒神口",1,"店舗公式通常の税込額。旧記事の金額、ランチ定食やコース料金は別。","https://tabelog.com/kyoto/A2601/A260302/26034015/dtlmap/"],
["olu-kojin","kojin-bus","OLU BURGER KYOTO 荒神口店","洋食",35.02145253786198,135.7689222005222,"京都市上京区荒神町109-1","https://oluburgerkyoto.com/","https://tabelog.com/kyoto/A2601/A260202/26034909/dtlmenu/","営業日・営業時間は公式。","ハンバーガー",1130,4,"荒神口",null,"店舗が公開する荒神口店の税込単品額。旧1100円、キッズ用、セットや配達価格とは別。","https://tabelog.com/kyoto/A2601/A260202/26034909/dtlmap/"],
["niboshiko-kura","kura","麺処 にぼし香 京都鞍馬口店","ラーメン",35.03791453784852,135.75949348069508,"京都市北区上御霊上江町232-3 プライムシティ鞍馬口1F","https://tabelog.com/kyoto/A2601/A260503/26045539/","https://kyotopi.jp/articles/kyoto-niboshikou","昼・夜営業。2026年11月開店、定休・臨休は案内確認。","煮干蕎麦",950,"karasuma","鞍馬口",1,"2026年11月の鞍馬口店の基本一杯。濃厚・特濃、店舗限定や和え玉とは別。","https://tabelog.com/kyoto/A2601/A260503/26045539/dtlmap/","2026年11月現地取材の税込額"],
["ohsho-karasuma-kitaoji","kita","餃子の王将 烏丸北大路店","丼",35.04326960784513,135.75952206074916,"京都市北区小山上総町10-10","https://map.ohsho.co.jp/b/ohsho/info/1404/","https://www.ohsho.co.jp/menu/west/post_397.html","月〜土11:00〜23:00、日11:00〜22:30。臨休は公式。","天津飯（店内）",693,"karasuma","北大路",1,"京都を含む公式通常税込額。持ち帰りは680円＋容器代10円。別支店・東日本の価格は使わない。","https://tabelog.com/kyoto/A2601/A260503/26017072/dtlmap/"],
["sizuya-kulala","kura","志津屋 鞍楽店","弁当",35.03756617784864,135.7591550306918,"京都市北区小山町226 鞍楽ハウディ1F","https://www.sizuya.co.jp/shop/kulala.html","https://www.sizuya.co.jp/menu/sandwich-1.html","7:00〜20:30、年始1月1〜4日休。持ち帰り。","元祖ビーフカツサンド（1包装・持ち帰り）",680,"karasuma","鞍馬口",null,"公式税込額。一包装の主食を掲載。JR二条駅店と別店舗。店内の品切れ・季節差は別。","https://tabelog.com/kyoto/A2601/A260503/26019159/dtlmap/"]
];
export const shops63=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices63=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit63=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
