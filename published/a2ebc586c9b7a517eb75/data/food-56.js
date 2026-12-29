import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-27';
const rows=[
["sennari-shichiku","foodarea-kamigamo","千成食堂（紫竹）","定食",35.04917927783791,135.74861679081653,"京都市北区紫竹下緑町90","https://food-zeroproject.city.kyoto.lg.jp/shoplist/1998.html","https://map.yahoo.co.jp/v3/place/pet1CRa9xE-/review/zRu06I-GRwa1oVSuWYAl0g","昼の定食。売切・営業時間は店舗案内で確認。","日替わり定食",600,"kita8","下緑町",1,"2026年5〜6月の複数実食で税込600円。献立は日替わり、別のサービス定食750円とは区別。","https://tabelog.com/kyoto/A2601/A260503/26011248/dtlmap/","2026年の日付入り実食・税込支払額"],
["katsuya-kitayama","foodarea-kamigamo","かつや 京都北山通店","丼",35.050051827837464,135.74894815082507,"京都市北区紫竹下緑町84-2","https://shop.arclandservice.co.jp/ae-shop/spot/detail?code=2528","https://www.arclandservice.co.jp/katsuya/menu/?identifier=gm-katsuben","通常10:30〜23:00（L.O.22:30）。12/31は18:30閉店、1/1休業、1/2から通常営業。","カツ丼（梅・店内）",682,"kita8","下緑町",null,"公式通常の税込店内価格。開店時割引・次回券・持ち帰り価格とは別。","https://tabelog.com/kyoto/A2601/A260503/26045490/dtlmap/","支店から案内する公式の店内税込"],
["yeraishan-nishikyogoku","foodarea-nishikyogoku","夜来香 西京極店","中華",34.992873817864876,135.7210102102671,"京都市右京区西京極畔勝町44-2","https://gourmet.suntory.co.jp/shop/0753151686/","https://tabelog.com/kyoto/A2601/A260401/26006783/dtlrvwlst/B533271308/","昼営業。売切および定休日は店舗案内で確認。","鶏の唐揚げ定食（昼）",1100,"hankyu","西京極",null,"2026年11月の店内ランチ実食で一食1100円。ご飯・スープなど付き。夜のメニューとは別。","https://tabelog.com/kyoto/A2601/A260401/26006783/dtlmap/","2026年11月の現地実食・税込支払額"],
["tsurumusha-sai","sai","らーめん 鶴武者","ラーメン",35.00054150786292,135.73016779033816,"京都市右京区西院矢掛町28-2","https://www.tsurumusya.com/","https://tabelog.com/kyoto/A2601/A260401/26019331/dtlrvwlst/","昼11:30〜L.O.14:00、夜18:00〜L.O.21:00。木曜夜・金曜休。売切・臨休あり。","らーめん（鶏白湯・店内）",1050,"hankyu","西院",null,"2026年の税込実食例1,050円。公式サイトの2024年版は950円で、現行額は店頭確認。持ち帰りは容器代別。","https://tabelog.com/kyoto/A2601/A260401/26019331/dtlmap/","2026年の実食・税込支払額"],
["kinema-kitchen-uzumasa","foodarea-uzumasa-west","キネマ・キッチン","定食",35.013839807846026,135.7036270504911,"京都市右京区太秦多藪町43 うずキネマ館1F","https://ja.kyoto.travel/tourism/single01.php?category_id=4&tourism_id=2956","https://www.elitz.co.jp/kyoto-live/play/play_detail_04_02.html","昼の定食。臨休・提供時間は店舗案内で確認。","京のだしまきセット（昼）",1000,"randenMain","帷子ノ辻",5,"紹介メニューは税込1000円。2026年の食事報告でも昼1000円。大映通りの路面店舗で映画村の入場券は不要。","https://tabelog.com/kyoto/A2601/A260402/26019491/dtlmap/","紹介メニューと2026年実食で確認した税込価格"]
];
export const shops56=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='katsuya-kitayama'?{closure:{from:'2027-01-01',through:'2027-01-01',label:'年末年始休業',source:'https://shop.arclandservice.co.jp/ae-shop/spot/detail?code=2528'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices56=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit56=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
