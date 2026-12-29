// © OpenStreetMap contributors (ODbL). 代表点は入口ではない。照合手順は FOOD.md。
import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-13';
const coop='https://www.s-coop.net/shop_guide/yoshida_shop/';
const members='https://www.s-coop.net/service/food/news/view.php?id=1781';
const hot='https://store.hottomotto.com/b/hottomotto/info/';
const ohsho='https://map.ohsho.co.jp/b/ohsho/info/';
const hana='https://stores.hanamaruudon.com/hanamaru/spot/detail?code=';
const noodle='https://stores.marugame.com/110843';
const shops=[];
const prices={};
function add(id,area,name,point,address,access,hours,source,foodType,price,walk=null){
  const [osmId,lat,lng]=point;
  shops.push({id,area,name,category:'食事',type:foodType[0]+'の店',osmId,lat,lng,located:checked,
    address,access,walk,hours,source,foodType,...(price.group?{chain:price.group}:{})});
  prices[id]={checked,perks:[],price:null,regular:null,surcharge:null,...price};
}
export {shops as newShops,prices as newPrices};

// 両支店の注文画面を個別に照合。商品と価格を分け、支店による価格変更に対応する。
function branch(group,source,conditions,products,amounts){
  if(products.length!==amounts.length)throw Error('商品数と支店価格数が一致しません');
  const items=products.map(([key,unit,genre],i)=>({key,unit,genre,regular:amounts[i],surcharge:0,student:null}));
  return {items,group,meal:true,priceSource:source,conditions,unit:items[0].unit,
    price:amounts[0],regular:amounts[0],surcharge:0,basis:'支店公式メニュー・税込'};
}
const udon=[
  ['kake','かけうどん'],['bukkake','ぶっかけうどん'],['kamaage','釜揚げうどん'],
  ['zaru','ざるうどん'],['kamatama','釜玉うどん'],['shoyu','おろし醤油うどん'],
  ['mentai','明太釜玉うどん'],['kitsune','きつねうどん'],['torotama','とろ玉うどん'],['curry','カレーうどん']
].map(([key,name])=>[key,name+' 並','うどん']);
const dine='店内の並1杯。持ち帰りは対象商品と容器代が異なります。';
export const mallUdon=branch('marugame','https://stores.marugame.com/110452',dine,udon,
  [390,440,390,440,490,550,590,590,640,660]);
mallUdon.items[1].upgrade='映画館・VS PARKなどの対象優待で並から大へ無料変更。学生証だけでは対象外。証明と対象日はモールで確認。';
add('food-maru-city','city','丸亀製麺 京都市役所前店',['n12255150433',35.0106358,135.7683869],
  '京都市中京区下本能寺前町522-19','京都市役所前駅周辺。出口は未照合','通常10:30〜22:00（L.O.21:30）。12/31は10〜17時、うどんの販売は店舗に要確認。1/1〜2休業、1/3は11時開店。1/7は15〜17時休業（昼L.O.14:30）。',noodle,['うどん'],
  branch('marugame',noodle,dine,udon,[390,440,390,440,490,550,590,590,640,660]));
shops.find(p=>p.id==='food-maru-city').closure={from:'2027-01-01',through:'2027-01-02',label:'年始休業',source:noodle};

const bento=[
  ['nori','のり弁当'],['toriten','とり天得弁550ランチ'],['miso','豚肉と野菜の味噌炒め得弁550ランチ'],
  ['aji','アジフライのりタル弁当'],['mabo','麻婆竜田得弁ランチ'],['kara','4コ入りから揚弁当'],
  ['salmon','しゃけのり弁当'],['nanban','チキン南蛮弁当'],['katsu','ロースかつ丼','丼'],
  ['oroshi','おろしチキン竜田弁当'],['yasai','肉野菜炒め弁当']
].map(([key,name,genre='弁当'])=>[key,name,genre]);
function pickup(order,amounts){
  const url='https://hottomotto.oder.com/restaurants/'+order+'/callback/';
  return {...branch('hotto',url,'店舗受取1個、通常量。得弁ランチは全時間帯が対象。配達価格とは異なります。',bento,amounts),
    benefitSource:'https://www.hottomotto.com/contents/news/20261026_new.html',
    basis:'支店の公式ネット注文・店舗受取の税込額'};
}
add('food-hotto-sai','sai','ほっともっと 西院店',['w584380406',35.003755,135.734955],
  '京都市中京区壬生仙念町29','西院駅の東。駅からの経路は未確認','8:00〜22:00',hot+'64612/',['弁当','丼'],
  pickup('1723269601920607616',[480,550,550,560,580,640,670,680,690,700,730]));
add('food-hotto-nana','sai','ほっともっと 西大路七条店',['n3687624925',34.991732,135.73216],
  '京都市下京区西七条比輪田町12-4','西院駅から南へ直線で約1.3km。徒歩時間・追加のバス代は未確認','10:00〜22:00',hot+'63036/',['弁当','丼'],
  pickup('1723268314218801152',[480,550,550,560,580,640,670,680,690,700,730]));

const rice={group:'ohsho'}; // 受取時刻・支店別の価格は food-07.js
add('food-ohsho-hyaku','demachi','餃子の王将 百万遍店',['n2370743732',35.0290841,135.7790591],
  '京都市左京区田中門前町28-13','京阪出町柳駅から徒歩10分（店舗案内）','11:00〜22:30（L.O.22:00）',ohsho+'1441/',['中華'],rice,10);
add('food-ohsho-sanjo','sanjo','餃子の王将 三条店',['n603138737',35.0084294,135.7706623],
  '京都市中京区木屋町通三条下る石屋町118-1','京阪三条駅から徒歩3分（店舗案内）',
  '11:00〜22:30、日曜は22:00まで。12月15日から月〜土は23:00までの案内あり',ohsho+'1006/',['中華'],rice,3);
add('food-ohsho-sai','sai','餃子の王将 西院店',['n5207815421',35.0031043,135.7312606],
  '京都市右京区西院高山寺町12-8','阪急西院駅から徒歩1分（店舗案内）','11:00〜22:30、金・土は23:30まで',ohsho+'1019/',['中華'],rice,1);
const fox={unit:'きつねうどん（中）',reference:{amount:770,genre:'うどん',source:'https://www.hanamaruudon.com/menu/02_2.html'},
  basis:'公式・共通メニュー（税込）',conditions:'店内の中サイズ。小サイズの価格とは異なります。'};
add('food-hana-nijo','nijo','はなまるうどん BiVi二条店',['n1899606646',35.0105197,135.7414336],
  '京都市中京区西ノ京栂尾町107 BiVi二条1F','二条駅の南側、BiVi二条1階','10:00〜22:00',hana+'387',['うどん'],fox);
add('food-hana-nishiki','shijo','はなまるうどん 京都錦店',['n13859917601',35.0048977,135.7622893],
  '京都市中京区西魚屋町599 エムカーザ1F','錦小路通、東洞院通の東側','10:00〜22:30',hana+'344',['うどん'],fox);

// 条件・時期の異なる記録を通常価格と混ぜない。第三者記事の掲載日は訪問日と区別する。
const weekdays=[1,2,3,4,5];
// 食堂の営業時間。個別のおすすめ商品の在庫・提供を保証しない。
const diningHours={
  650111:[{days:weekdays,opens:480,closes:915}],
  650113:[{days:weekdays,opens:660,closes:1200},{days:[6],opens:660,closes:840}],
  650112:[{days:weekdays,opens:660,closes:840}],
  650118:[{days:weekdays,opens:660,closes:1275}] // 土曜は資料不一致につき試算保留
};
function cafeteria(code,examples,hours,name,building,point,foodType){
  const [unit,amount]=examples[0];
  const source='https://west2-univ.jp/sp/index.php?t='+code;
  add('food-ku-'+code,'demachi','京大生協 '+name,point,'京都大学 吉田キャンパス '+building,
    '出町柳駅からキャンパスへ。構内の経路・所要時間は未確認',hours,coop,['学食',...foodType],{
      unit,conditions:'京大生協の組合員証提示時の掲載例。非提示価格と当日の提供は要確認。京大関係者以外は11:30〜13:00の利用を控えてください。他大学の学生証のみでの適用は未確認。',
      accessPolicy:'https://www.s-coop.net/service/food/news/view.php?id=1855',audience:'kyotoCoop',
      facility:{hours:diningHours[code],affiliation:'kyoto',from:690,until:780,uncertain:code==='650118'?[6]:[]},
      basis:'京大生協・食堂別おすすめ欄の確認日',benefitSource:members,
      evidence:{kind:'cooperative',asOf:checked,source,amount,genre:foodType[0],more:examples.slice(1)},
    });
}
cafeteria('650111',[['背脂煮玉子醤油ラーメン',583]],'平日8:00〜15:15','中央食堂','本部構内 地下',
  ['n4498099125',35.0266387,135.7817838],['ラーメン']);
cafeteria('650113',[['鰹のにんにく醤油丼（中）',616],['油そば',550,'ラーメン']],'平日11:00〜20:00、土11:00〜14:00','北部食堂','北部構内',
  ['n12334467801',35.0298633,135.783943],['丼','ラーメン']);
cafeteria('650112',[['唐揚げ明太マヨ丼（中）',528]],'平日11:00〜14:00','吉田食堂','吉田南構内',
  ['n12399513601',35.0237819,135.7791365],['丼']);
cafeteria('650118',[['鰹のにんにく醤油丼（中）',616]],'平日11:00〜21:15、土は生協の案内に差があり要確認','カフェテリアルネ','西部構内',
  ['n4498099127',35.0272165,135.7782646],['丼']);

const halina='https://kitchen-halina.jimdofree.com/';
add('food-halina','demachi','キッチン・ハリーナ',['n12556031601',35.0291284,135.7856274],
  '京都市左京区北白川西町85-4','京大農学部の東隣。駅からの経路は未確認',
  '火〜金11:30〜17:00（ランチ14:00まで）、土17:00〜21:00。ほか予約制',halina,['定食'],{
    unit:'ツーコインごはん（少）',conditions:'少量と大の2設定。日替り玄米定食とは別。内容・税込総額・当日の提供は未確認。ランチは14時まで。',
    basis:'店舗メニューの表示額・税区分未確認',
    evidence:{kind:'shop',source:halina+'%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC/',asOf:checked,amount:600,more:[['ツーコインごはん（大）',1000,'定食']]}
  });
add('food-sendai','ima','千代飯店',['n5251698221',35.0250706,135.7534577],
  '京都市上京区油橋詰町89-9','堀川通と中立売通の近く','取材時11:00〜22:00、土休。現況要確認',
  'https://gcjapan-kyoto.com/sendaihanten/',['中華','ラーメン'],{
    unit:'天津ラーメン',conditions:'2025年7月の訪問記事ではジャージャー麺も700円。現行価格は要確認。',basis:'訪問記事・当時の価格',
    historical:{asOf:'2025-07-23',amount:700,source:'https://kyoto-taketo.com/2025/07/23/cuisine-330/'}
  });
// 店別の料理表と地域別掲載の同一店「デミグラスソース（Ｓサイズ）」税込額を突合。
// https://r.gnavi.co.jp/area/aream3436/kods00100/rs/
add('food-james','demachi','ジェイムスキッチン',['n4140587023',35.0298689,135.7793544],
  '京都市左京区田中門前町46 京美華ビル1F','百万遍交差点の北側','昼11:30〜14:30（L.O.14:00）、夜17:00〜22:00（L.O.21:30）','https://k413000.gorp.jp/',['定食','洋食'],{
    ...confirmed('https://r.gnavi.co.jp/k413000/menu1/',
      '店内はライス・味噌汁・サラダ付き。Sは食べやすいサイズ。標準のMは表示1,100円。追加トッピングは別料金。持ち帰りは味噌汁とサラダが付きません。',
      [['meal','デミグラスハンバーグ（S・店内）',1040,'定食',[
        {days:[0,1,2,3,4,5,6],opens:690,closes:840},
        {days:[0,1,2,3,4,5,6],opens:1020,closes:1290}
      ]]],'2026-12-30'),
    basis:'店舗提供メニュー・ぐるなび同店のSサイズ税込額'
  });
shops.find(p=>p.id==='food-james').closure={from:'2026-12-30',through:'2027-01-04',label:'年末年始休業',source:'https://k413000.gorp.jp/'};
const sanko='https://yasumesi.com/archives/restaurant/restaurant-32149/';
add('food-sanko','demachi','三高餅老舗',['n13255268959',35.029145,135.7774199],
  '京都市左京区田中関田町1','出町柳駅の東側。OSMの名称は三高餅食堂',null,sanko,['うどん'],{
    unit:'かけうどん',conditions:'2023年の掲載額です。現在の価格・営業時間は店頭で確認してください。',
    basis:'地域の価格情報サイト・過去の掲載',historical:{asOf:'2023-01-18',amount:450,source:sanko}
  });
const matsu='https://tabelog.com/kyoto/A2601/A260201/26019199/dtlrvwlst/B533069198/';
add('food-matsumoto','gojo','お食事処 まつもと',['n5085959344',34.9945168,135.7609896],
  '京都市下京区和泉町539','東洞院通と的場通の角',null,'https://gcjapan-kyoto.com/matsumoto/',['定食'],{
    unit:'日替わり定食（とんかつ）',conditions:'2026年8月5日の訪問記録。日替わりの内容・価格は当日確認。',
    basis:'訪問記録・当時の価格',historical:{asOf:'2026-08-05',amount:850,source:matsu}
  });
