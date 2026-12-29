// © OpenStreetMap contributors (ODbL)　代表点。入口・徒歩経路は未確認。
import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-26';
export const shops08=[], prices08={};
function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key;
  shops08.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  prices08[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}
const ohshoWest={genre:'中華',amount:638,source:'https://www.ohsho.co.jp/menu/west/'};
const sukiyaRef={genre:'丼',amount:480,source:'https://www.sukiya.jp/menu/in/gyudon/100100/index.html'};
const yoshinoyaRef={genre:'丼',amount:498,source:'https://www.yoshinoya.com/menu/gyudon/gyu-don/'};
const hokkahokkaRef={genre:'弁当',amount:530,source:'https://store.hokkahokka-tei.jp/menu'};
const nakauRef={genre:'丼',amount:480,source:'https://www.nakau.co.jp/jp/menu/category/1.html'};
const matsuyaRef={genre:'丼',amount:480,source:'https://www.matsuyafoods.co.jp/matsuya/menu/gyumeshi/gyumeshi_hp_261013.html'};

// Batch 1: 松ヶ崎・一乗寺・修学院・北白川
add('sukiya-kitashirakawa','demachi','すき家 北白川店',['n1715351781',35.036458,135.7914844],
  '京都市左京区北白川上終町7','白川通沿い、叡山電鉄（叡電）茶山・京都芸術大学駅東側、市バス「上終町・瓜生山学園京都芸術大学前」付近','4:00〜翌3:00',
  'https://www.sukiya.jp/menu/in/gyudon/100100/index.html',['丼'],
  '牛丼 並盛','店内の公式共通税込額。22時〜翌5時は深夜料金7％加算。北白川店の店頭実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:sukiyaRef});

add('daigin','demachi','お食事処 白川大銀',['n5012404222',35.0321851,135.7920687],
  '京都市左京区北白川上別当町4','北白川小学校前（白川通東入、住宅街・叡山電鉄（叡電）茶山・京都芸術大学駅／元田中駅圏）','11:00〜15:00、17:00〜21:00。日曜休',
  'https://yasumesi.com/archives/restaurant/restaurant-32143/',['うどん','丼','定食'],
  'きつねうどん','過去掲載時の税込額。玉子丼・焼めし各550円、親子丼630円の記録あり。現行価格は店頭確認が必要。',
  {basis:'地域掲載・過去の価格',historical:{amount:550,asOf:'2023-01-18',source:'https://yasumesi.com/archives/restaurant/restaurant-32143/'}});

add('wanpu','matsu','王府',['n13990209561',35.0502144,135.7916721],
  '京都市左京区山端壱町田町8-77','松ヶ崎駅から東へ1km以上。叡山電鉄（叡電）修学院駅から徒歩約2分。叡電利用時の運賃は別途。',null,
  'https://kyotopi.jp/articles/3qZEL',['中華','定食','ラーメン'],
  'ラーメンセットB（ラーメン・唐揚げ・ライス）','取材記事掲載の税込額。学生証提示で定食150円引きの記載あり（通常価格と区別、現行条件は店頭確認が必要）。',
  {basis:'地域取材・税込',evidence:{kind:'article',source:'https://kyotopi.jp/articles/3qZEL',asOf:'2026-04-13',amount:1000,genre:'中華'}});

add('ohsho-kitashirakawa','matsu','餃子の王将 北白川店',['w377407633',35.0389859,135.7914197],
  '京都市左京区一乗寺築田町98-1','白川通沿い、叡山電鉄（叡電）一乗寺駅・茶山・京都芸術大学駅圏（松ヶ崎駅から南東へ1km以上）','11:00〜23:30（L.O.23:00、2026-12-31改定）',
  'https://map.ohsho.co.jp/b/ohsho/info/1075/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('ohsho-takaragaike','kokusaikaikan','餃子の王将 宝ヶ池店',['n1309883544',35.0652114,135.782618],
  '京都市左京区岩倉南桑原町51-2','地下鉄国際会館駅から徒歩3分（松ヶ崎の北側）','10:30〜23:00（L.O.22:30）',
  'https://map.ohsho.co.jp/b/ohsho/info/1091/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('yoshinoya-rakuhoku','kitayama','吉野家 京都洛北店',['n1717929126',35.0442512,135.7711289],
  '京都市左京区下鴨本町12-3 洛北ビル','北大路通・下鴨本通交差点付近（松ヶ崎・北山南側）',null,
  'https://stores.yoshinoya.com/yoshinoya/spot/detail?code=ysn_042548',['丼'],
  '牛丼 並盛','店内の公式共通税込額。京都洛北店の店頭実価格・深夜加算は要確認。',
  {basis:'公式共通メニュー・税込',reference:yoshinoyaRef});

// Batch 2: 西賀茂・紫竹・上賀茂・御薗橋
const macchan='https://nishigamo-macchan.com/';
add('macchan','kita','西賀茂橋 お食事処 まっちゃん',['n3662100385',35.0640049,135.7456104],
  '京都市北区西賀茂柿ノ木町5-1','西賀茂橋すぐ（駅から離れた市バス圏）','11:30〜14:30、17:00〜22:00（L.O.21:30）。月曜・第3火曜休',
  macchan,['うどん'],
  'かけうどん','手打ちうどん単品。公式メニュー掲載額だが税区分は店頭確認が必要。',
  {basis:'店のメニュー・税区分未確認',evidence:{kind:'shop',source:macchan,asOf:checked,amount:750,genre:'うどん',more:[['なま醤油うどん',780,'うどん']]}});

add('misono-sakai','kita','みその橋 サカイ',['n1973876727',35.0570879,135.7470465],
  '京都市北区大宮東総門口町38-3','市バス「大宮田尻町」停すぐ（御薗橋801商店街）','11:00〜22:00。月曜休（祝日の場合は翌日）',
  'https://www.leafkyoto.net/store/219722_misonobashisakai/',['中華'],
  '天津飯','天津飯は過去の取材額。現行の店内税込額は店頭で確認。持ち帰りや金曜割引の料金は使用していません。',
  {basis:'地域取材・過去の掲載',historical:{amount:700,asOf:'2021-07-02',source:'https://www.leafkyoto.net/store/219722_misonobashisakai/'}});

add('sukiya-horikawa-imamiya','kita','すき家 堀川通今宮店',['w1135461266',35.0461477,135.7513622],
  '京都市北区紫竹東高縄町10-1','堀川今宮付近（紫竹エリア・北大路駅から西へ）',null,
  'https://maps.sukiya.jp/jp/detail/5368.html',['丼'],
  '牛丼 並盛','店内の公式共通税込額。22時〜翌5時は深夜料金7％加算。店頭実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:sukiyaRef});

add('ohsho-misono','kita','餃子の王将 御薗橋店',['n1305638953',35.0570602,135.750205],
  '京都市北区大宮南田尻町67-5','御薗橋801商店街（駅から離れた市バス圏）','月11:00〜24:00、金11:00〜翌5:00、火〜木土日11:00〜翌3:00',
  'https://map.ohsho.co.jp/b/ohsho/info/1024/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('hokkahokka-misono','kita','ほっかほっか亭 御薗橋大宮店',['n1973874199',35.0570739,135.7481267],
  '京都市北区大宮南田尻町18','御薗橋801商店街（駅から離れた市バス圏）','10:00〜22:00（年始3日間休）',
  'https://misonobashi-801.com/shop/hokka-hokka-tei-misonobashi-oomiya-ten/',['弁当'],
  'のり弁当','公式西日本共通メニューの税込額（2026年9月改定）。御薗橋大宮店の店頭実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:hokkahokkaRef});

// Batch 3: 西陣・今出川・北野白梅町・金閣寺
add('matsuya-ritsumei','ima','松屋 立命館大前店（松のや併設）',['n1719172733',35.0329948,135.7311944],
  '京都市北区平野宮西町117-3','嵐電北野白梅町駅から徒歩約8分、立命館大学衣笠キャンパス近く','24時間営業',
  'https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000001817',['丼','定食'],
  '牛めし 並盛','公式共通の通常税込額。年末年始の改定期間（12月31日15時〜1月4日8時）は共通価格510円。店頭価格・深夜料金は要確認。',
  {basis:'公式共通メニュー・税込',checked:'2026-12-29',reference:matsuyaRef,menuRecord:{source:'https://www.matsuyafoods-holdings.co.jp/2026/12/25/14696/',asOf:'2026-12-25'}});

add('ohsho-kinkakuji','kita','餃子の王将 金閣寺店',['n2091851981',35.0343153,135.7400724],
  '京都市北区衣笠天神森町27','市バス「わら天神前」停から徒歩約3分','月水木日11:00〜23:00（L.O.22:30）、金土〜23:30、火〜22:30',
  'https://map.ohsho.co.jp/b/ohsho/info/1480/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('ohsho-hakubaicho','ima','餃子の王将 白梅町店',['n1532494985',35.0271238,135.7330935],
  '京都市上京区今出川通御前西入る3丁目西町2-2','嵐電北野白梅町駅周辺（今出川通沿い）','11:00〜22:30（L.O.22:00）',
  'https://map.ohsho.co.jp/b/ohsho/info/1457/',['中華'],
  '炒飯','関西エリア公式共通の店内税込額。持ち帰り・容器代別。支店別実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:ohshoWest});

add('sukiya-senbon-nakadachiuri','ima','すき家 千本中立売店',['n2110511500',35.0248382,135.7423129],
  '京都市上京区千本通中立売下ル亀屋町50','千本通中立売（西陣エリア・市バス圏）',null,
  'https://www.sukiya.jp/menu/in/gyudon/100100/index.html',['丼'],
  '牛丼 並盛','店内の公式共通税込額。22時〜翌5時は深夜料金7％加算。店頭実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:sukiyaRef});

add('nakau-imadegawa','ima','なか卯 烏丸今出川店',['n2290839978',35.0321538,135.7595546],
  '京都市上京区烏丸通上立売上ル東側','地下鉄今出川駅北側、烏丸通沿い',null,
  'https://www.nakau.co.jp/jp/menu/category/1.html',['丼','うどん'],
  '親子丼 並盛','公式共通の税込額。22時〜翌5時は深夜料金7％加算（モバイルオーダー除く）。支店実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:nakauRef});

add('nakau-hakubaicho','ima','なか卯 北野白梅町店',['n1532496522',35.0279846,135.7312672],
  '京都市北区北野上白梅町8 ハイツくすの木1F','嵐電北野白梅町駅周辺',null,
  'https://www.nakau.co.jp/jp/menu/category/1.html',['丼','うどん'],
  '親子丼 並盛','公式共通の税込額。22時〜翌5時は深夜料金7％加算（モバイルオーダー除く）。支店実価格は要確認。',
  {basis:'公式共通メニュー・税込',reference:nakauRef});

// Batch 4: 叡山電鉄市街地寄り（出町柳・元田中・茶山/京都芸術大学・北白川）個人店
const tonryu='https://tonryu.net/menutonryu/';
const tonryuHours=[{days:[0,1,4,5,6],opens:690,closes:870},{days:[0,1,4,5,6],opens:1080,closes:1290}];
add('tonryu-kitashirakawa','demachi','東龍 北白川本店',['n2259924914',35.0316815,135.7916795],
  '京都市左京区北白川上別当町1 第2青山荘1F','白川通沿い、叡山電鉄（叡電）茶山・京都芸術大学駅・元田中駅圏','通常11:30〜14:30、18:00〜21:30。火・水曜休。',
  'https://tonryu.net/shop/',['ラーメン'],
  '東龍そば','2026年5月改定後の店舗公式税込額。',
  confirmed(tonryu,'2026年5月改定後の店舗公式税込額。大盛・追加の玉子・替え玉は別。年末年始の営業は店舗に確認。',
    [['meal','東龍そば',1000,'ラーメン',tonryuHours],['chuka','中華そば',1000,'ラーメン',tonryuHours]],'2026-12-29'));

add('hiraganakan','demachi','ひらがな館',['n13465377301',35.0334229,135.7838342],
  '京都市左京区田中西樋ノ口町44','御蔭通沿い、京都大学農学部北側、叡山電鉄（叡電）元田中駅徒歩圏','平日11:30〜15:00、17:30〜21:30／土日11:30〜16:00、17:30〜21:30。火曜休',
  'https://kyotopi.jp/articles/frTdD',['洋食','定食'],
  'ロールカツ定食','2024年取材時の掲載例（1,000円前後の創作洋食）。現行の税込価格は店頭確認が必要。',
  {basis:'地域取材・過去の掲載',historical:{amount:850,asOf:'2024-06-28',source:'https://kyotopi.jp/articles/frTdD'}});

// 左京区岡崎。OSM店舗点は https://mapcarta.com/N5010320834 で照合。
add('yamamoto-menzou','east','山元麺蔵',['n5010320834',35.01427,135.78479],
  '京都市左京区岡崎南御所町34','地下鉄東西線 東山駅1番出口から徒歩11分（店の案内、未実測）',
  '10時開店。注文は月・火・金16時、水15時30分、土日祝17時まで。木曜休、不定休あり。麺がなくなり次第終了。',
  'https://yamamotomenzou.com/about.html',['うどん'],
  '京カレーうどん','公式のお品書きで品名を確認。金額は2024年の紹介記事による。来店前に予約方法と空きを確認。',
  {priceSource:'https://yamamotomenzou.com/menu.html',basis:'るるぶ掲載時の価格',
    historical:{amount:1100,asOf:'2024-03-28',source:'https://rurubu.jp/andmore/article/21315'}});

// 左京区下鴨。OSM建物の代表点は https://mapcarta.com/W525380787 で照合。
add('kamo-mitarashi','kura','加茂みたらし茶屋',['w525380787',35.03966,135.77076],
  '京都市左京区下鴨松ノ木町53','下鴨神社の西側、市バス「下鴨神社前」すぐ。鞍馬口駅は検索の起点。バス代は別途。',
  '平日9:30〜18:30、土日祝9:30〜19:00（注文は閉店1時間前まで）。水曜休、ほか不定休あり。',
  'https://kyotokurasu.jp/kbs-recommend/80836',['軽食'],
  'みそ雑煮（白みそ）','季節限定。2月の店内飲食の記録。今季の提供期間・税込額は要確認。みたらし団子は別注文。',
  {basis:'訪問時の税込価格',historical:{amount:750,asOf:'2026-02-13',source:'https://menma825.com/kamomitarashichaya/'}});

// 岡崎の施設内カフェ。京都国立近代美術館の建物代表点 https://mapcarta.com/31165424
const momak='https://www.momak.go.jp/Japanese/guide/museumShop.html';
add('momak-505','east','カフェ・ド・ゴマルゴ（café de 505）',['w100398402',35.01235,135.78196],
  '京都市左京区岡崎円勝寺町26-1 京都国立近代美術館1階',
  '市バス「岡崎公園 美術館・平安神宮前」下車すぐ。地下鉄東山駅1番出口から美術館まで徒歩約10分（館の案内）。',
  '10時〜18時。企画展開催中の金曜は19時まで。注文は閉店30分前まで。月曜休、祝日の場合は開館日に準じて営業し翌日休み。',
  momak,['洋食'],'ベーコンのトマトソースパスタ','美術館内のカフェ。掲載額の税区分は未確認。休館日と当日の提供状況は館に確認。',
  {basis:'美術館公式メニュー・税区分未確認',evidence:{kind:'shop',source:momak,asOf:checked,amount:1180,genre:'洋食'}});
