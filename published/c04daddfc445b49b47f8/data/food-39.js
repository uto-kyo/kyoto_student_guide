import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["mokkosu-kitayama","kitayama","熊本ラーメン 肥後もっこす","ラーメン",35.051347607841635,135.76463907082714,"京都市北区上賀茂岩ヶ垣内町98-10","https://tabelog.com/kyoto/A2601/A260503/26016697/","https://tabelog.com/kyoto/A2601/A260503/26016697/dtlmenu/","曜日別の営業を店舗掲載で確認","熊本ラーメン",950,"karasuma","北山",1,"店舗公開メニュー税込。セット価格、大盛りは別。","https://tabelog.com/kyoto/A2601/A260503/26016697/dtlmap/"],
["kitchen-pot-kamigamo","kitayama","キッチンぽっと","定食",35.0579857078363,135.76114078089668,"京都市北区上賀茂梅ケ辻町16","https://tabelog.com/kyoto/A2601/A260503/26012039/","https://tabelog.com/kyoto/A2601/A260503/26012039/?switch_device_view=sp","昼の提供確認。曜日別の営業は店舗掲載を確認","ぽっと弁当（店内・昼）",1100,"karasuma","北山",null,"店内で実際に注文した報告に基づく。古い1050円表記は使わない。","https://tabelog.com/kyoto/A2601/A260503/26012039/dtlmap/"],
["nakazawa-kitayama","kitayama","コーヒーハウス ナカザワ","カレー",35.05225345784203,135.76769296083418,"京都市左京区下鴨南芝町20-2","https://tabelog.com/kyoto/A2601/A260503/26006707/","https://tabelog.com/kyoto/A2601/A260503/26006707/dtlrvwlst/B518245982/","食事の提供時刻、定休日は店の掲載を確認","自家製カレー（小）",800,"karasuma","北山",null,"2026年の一人分の注文額。ライス量の異なる中・大や飲料セットは別。","https://tabelog.com/kyoto/A2601/A260503/26006707/dtlmap/"],
["saishin-omiyaminami","kita","ラーメン彩心","ラーメン",35.05706379783307,135.74912600089579,"京都市北区大宮南田尻町53-1","https://tabelog.com/kyoto/A2601/A260503/26029002/","https://tabelog.com/kyoto/A2601/A260503/26029002/","営業時間は店の掲載を確認","ラーメン（並）",900,9,"上賀茂御薗橋",null,"個店メニュー掲載の食事の表示額。別店や大盛りは含まない。","https://tabelog.com/kyoto/A2601/A260503/26029002/dtlmap/"],
["sarasa-nishijin","kura","さらさ西陣","定食",35.037661317844666,135.74687532070138,"京都市北区紫野東藤ノ森町11-1 離楽庵WOODINN 1F","https://tabelog.com/kyoto/A2601/A260503/26000380/","https://tabelog.com/kyoto/A2601/A260503/26000380/dtlrvwlst/B444497130/","昼の提供、最新の営業時間は店の掲載を確認","鶏の唐揚げランチ",1200,"karasuma","鞍馬口",null,"ランチの来店時の税込例。週末の朝食と夜は別メニュー。昼の提供時間と当日の料理・価格は店に確認。飲料・ケーキは別。","https://tabelog.com/kyoto/A2601/A260503/26000380/dtlmap/","来店記事のランチ例（税込）"],
["tonyado-omiyanishigamo","kita","京都ラーメン 豚やどっ","ラーメン",35.05492464783184,135.74101722087985,"京都市北区大宮薬師山東町42-1 コーポラス西賀茂1F","https://tabelog.com/kyoto/A2601/A260503/26044481/","https://osumituki.com/kyoto-ramen/224749.html","売切れ・曜日・時間帯は店の案内を確認","豚休みラーメン（並）",700,1,"山ノ前町",null,"2026年の現地メニュー取材。廃止された焼飯セットやトッピングとは別。","https://tabelog.com/kyoto/A2601/A260503/26044481/dtlmap/"],
["ikkyuan-kuramaguchi","kura","一休庵","うどん",35.037377367845416,135.74864372069726,"京都市上京区筋違橋町564","https://tabelog.com/kyoto/A2601/A260503/26000512/","https://tabelog.com/kyoto/A2601/A260503/26000512/","最新の営業時間は店の案内を確認","天ぷらうどん",700,206,"大徳寺前",null,"2026年5月の現地注文額。天ぷらや丼の別商品とは区別。","https://tabelog.com/kyoto/A2601/A260503/26000512/dtlmap/"]
];
export const shops39=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices39=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit39=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
