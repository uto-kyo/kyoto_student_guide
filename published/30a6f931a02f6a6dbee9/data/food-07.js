// © OpenStreetMap contributors (ODbL)　代表点。入口・徒歩経路は未確認。
import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-13';
export const shops07=[], prices07={};
function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key;
  shops07.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  prices07[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}
const daily=[0,1,2,3,4,5,6];
const slot=(opens,closes,days=daily)=>({opens,closes,days});

// 既存店。時刻は公式注文画面の受取枠。容器代込みの単価で表示・検索・比較を統一。
for(const [key,code,times] of [
  ['hyaku',1441,[slot(690,1320)]],
  ['sanjo',1006,[slot(675,1320,[1,2,3,4,5,6]),slot(675,1290,[0])]],
  ['sai',1019,[slot(680,1320,[1,2,3,4]),slot(680,1380,[5]),slot(690,1380,[6]),slot(690,1320,[0])]]
]){
  const p=confirmed('https://mobileorder.ohsho.co.jp/ohsho/web/shop_detail.html?shop_code='+code,
    '公式予約の受取時刻で判定。炒飯626円、天津飯680円、大盛炒飯799円に容器1個10円を加算済み。店内価格は未確認。締切と空き枠は注文時に確認。',
    [['rice','炒飯（持ち帰り・容器込み）',636,'中華',times],['tenshin','天津飯（持ち帰り・容器込み）',690,'中華',times],
     ['large','大盛炒飯（持ち帰り・容器込み）',809,'中華',times]]);
  prices07['food-ohsho-'+key]={...p,group:'ohsho'};
}
for(const key of ['kita','kyoto']){
  const times=[slot(300,1320)];
  const p=confirmed('https://takeout.nakau.co.jp/',
    '公式予約で京都府から当店を選択。受取時刻5時〜22時前の持ち帰り価格。22時〜翌5時は深夜料金7％のため試算外。空き枠は要確認。',
    [['normal','親子丼（並盛・持ち帰り）',480,'丼',times],['egg','とろたま親子丼（並盛・持ち帰り）',570,'丼',times],
     ['cheese','とろ～りチーズ親子丼（並盛・持ち帰り）',680,'丼',times]]);
  prices07['food-nakau-'+key]={...p,group:'nakau'};
}
const yayoi='https://www.yayoiken.com/menu_list/view/26/672';
prices07['food-yayoi-ima']={...confirmed(yayoi,'京都府の通常メニュー。店内定食の白米はおかわり自由。もち麦ごはんへの変更は有料。おかわりは白米。',
  [['ginger','しょうが焼定食',890,'定食',[slot(0,150),slot(300,1440)]]]),perks:['おかわり'],benefitSource:yayoi};

add('kura-kitayama','matsu','くら寿司 京都北山店',['n14380974636',35.0518521,135.7745657],
  '京都市左京区松ケ崎今海道町5-11','松ヶ崎駅の西、北山通北側','11:00〜24:00（入店23:30まで）','https://shop.kurasushi.co.jp/detail/637',
  ['軽食'],null,null,confirmed('https://canlyhp.s3-ap-northeast-1.amazonaws.com/images/202612106b19f0d537be7menu_city_125_W.pdf',
    '店内で各125円の皿を1皿ずつ選んだ合計。セット販売ではありません。売り切れや取扱変更に注意。時刻は最終入店まで。',
    [['five','寿司5皿の注文例（えび・いか・たまご焼き・いなり・ねぎまぐろ）',625,'軽食',[slot(660,1410)]]]));
const moto=[slot(690,1170,[0,1,2,3,4]),slot(690,900,[5,6])];
add('motokame','matsu','天丼元亀',['n6559861741',35.045164,135.7852161],
  '京都市左京区一乗寺高槻町1','松ヶ崎駅から南東へ1km以上。一乗寺駅から徒歩4分。叡電利用時の運賃は別途。',
  '11:30〜20:00（L.O.19:30）、金・土は15時閉店。不定休','https://motokame2002.jp/access/',
  ['丼','うどん','そば'],null,null,confirmed('https://motokame2002.jp/food/','店内の野菜天丼一人前。野菜天丼セットは1,400円。かけうどん、ざるそばは単独で注文できる麺類。金・土の最終注文は要確認。',
    [['tendon','野菜天丼',1100,'丼',moto],['udon','かけうどん',800,'うどん',moto],['soba','ざるそば',800,'そば',moto]],'2026-12-29'));
const gonDays=[0,1,2,3,5,6];
add('gonbe','kitayama','そば 北山権兵衛',['n14175381114',35.0515935,135.7689061],
  '京都市左京区下鴨南芝町44-1','北山駅1番出口から東へ徒歩3分（店の案内）','11:00〜14:00、17:00〜20:00。木曜休','https://soba-kyoto.jp/',
  ['うどん','軽食'],null,null,confirmed('https://soba-kyoto.jp/sobaudon/','そば・うどんの温かいかけ単品。昼は公式トップの短い営業時間で計算。売り切れに注意。',
    [['kake','かけ（温）',800,'うどん',[slot(660,840,gonDays),slot(1020,1200,gonDays)]]]));

const radio='https://www.radiobagel.com/menu';
add('radio','kitayama','Radio Bagel',['n3937079246',35.0567208,135.7673017],
  '京都市北区上賀茂池端町9 久世ハイツ1F','北山駅の北、深泥池バス停付近','火〜日9:00〜15:00、売切れ次第終了',radio,
  ['パン'],'ベーコンエッグ','ベーグルサンド。卵・ベーコン・チェダーチーズ・トマト。税区分は要確認。',
  {basis:'店のメニュー・税区分未確認',evidence:{kind:'shop',source:radio,asOf:checked,amount:650,genre:'パン',more:[['ロックス',650,'パン'],['スモークチキン＆ピクルス',620,'パン']]}});
add('saisai','matsu','菜彩',['n3137773430',35.052258,135.782128],
  '京都市左京区松ケ崎堀町15','松ヶ崎駅の東、北山通の北',null,'https://www.city.kyoto.lg.jp/hokenfukushi/page/0000127744.html',
  ['定食'],'ハンバーグセット','家庭料理。取材当時のランチ。現在の営業・献立・価格は店頭確認が必要。',
  {basis:'地域取材・過去の掲載',historical:{amount:850,asOf:'2018-01-09',source:'https://kyotopi.jp/articles/0RTme'}});
add('falafel','demachi','ファラフェルガーデン',['n4411208589',35.0315831,135.7735054],
  '京都市左京区田中上柳町15-2','出町柳駅の北側','11:30〜L.O.20:30、水曜休。平日の中休みは要確認','https://www.falafelgarden.com/',
  ['軽食'],'ファラフェルのピタサンド','サラダ・ゴマソース入り。公式サイトで価格改定の告知あり。改定後の額は未確認。',
  {basis:'食べログ・過去の掲載',historical:{amount:900,asOf:'2025-06-24',source:'https://tabelog.com/kyoto/A2601/A260302/26002350/dtlmenu/'}});
add('kawamura','ima','河村食堂',['n2110238499',35.028272,135.754625],
  '京都市上京区小川通元誓願寺下る靱屋町499-23','今出川駅の西、小川通沿い','11:00〜15:00（L.O.14:30）、日曜ほか不定休',
  'https://tabelog.com/kyoto/A2601/A260202/26021310/',['洋食'],'ハンバーグプレート','ごはん・サラダ・スープ付きの掲載例。現行メニューと予約の要否は店に確認。');
const taka='https://www.takayasuramen.com/';
add('takayasu','matsu','中華そば 高安',['n4241773803',35.0451031,135.7851307],
  '京都市左京区一乗寺高槻町10','松ヶ崎駅から南東へ1km以上、一乗寺。叡電利用時の運賃は別途。',null,taka,
  ['ラーメン'],'中華そば','豚骨・鶏ガラの中華そば単品。店内単品の税区分は要確認。平日夜のライスセットや、自宅で麺をゆでる持ち帰りとは別。',
  {basis:'店のメニュー・税区分未確認',evidence:{kind:'shop',source:taka,asOf:checked,amount:980}});
add('chinyu','matsu','珍遊 一乗寺本店',['n6559861740',35.0439703,135.7838851],
  '京都市左京区一乗寺払殿町24','松ヶ崎駅から南東へ1km以上、一乗寺。叡電利用時の運賃は別途。',
  '通常11:00〜24:00（L.O.23:30）、水曜休（祝日は営業）。2026/12/30と2027/1/1〜3は11:00〜22:00（L.O.21:45）、12/31は11:00〜17:00。','https://www.chinyu.jp/information/',
  ['ラーメン','定食'],'チャー丼定食','中華そば並とチャー丼。支店価格とセット提供時間は要確認。',{priceSource:'https://www.chinyu.jp/menu/'});
add('verdi','kitayama','カフェ・ヴェルディ 下鴨本店',['n5158090950',35.0424544,135.7707684],
  '京都市左京区下鴨芝本町49-25 アディー下鴨1F','北山駅の南、下鴨本通と北大路通の交差点から南へ約150m西側',
  '8:30〜18:00（日祝8時開店）。月・第3火休、祝日は翌日休','https://www.verdi.jp/shop/',
  ['パン'],'バタートーストセット','開店〜11時のモーニング。コーヒー付き。税込総額未確認。',{priceSource:'https://www.verdi.jp/menu/'});
add('yoshida','demachi','吉田チキン 京大前店',['n13472783678',35.0285254,135.78506],
  '京都市左京区吉田本町26','京大前、今出川通沿い','11:30〜15:00、18:00〜22:00（各30分前L.O.）。不定休','https://yoshida-chicken.com/shop.html',
  ['洋食'],'ローストチキン','店内メニューは店舗差あり。京大前の一人前の量・価格は要確認。',{priceSource:'https://yoshida-chicken.com/menu.html'});
add('yoshinoya','demachi','吉野家 京都百万遍店',['n1774463533',35.0291428,135.7791254],
  '京都市左京区田中門前町28-14 吹上ビル','百万遍交差点付近','5:00〜翌2:00','https://stores.yoshinoya.com/yoshinoya/spot/detail?code=ysn_062313',
  ['丼'],'牛丼 並盛','店内の共通額。京都百万遍店での価格・深夜加算は要確認。',
  {basis:'公式共通メニュー・税込',reference:{amount:498,genre:'丼',source:'https://www.yoshinoya.com/menu/gyudon/gyu-don/'}});
