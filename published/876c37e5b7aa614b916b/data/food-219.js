import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const kita=tb+'A260303/26026712/';
const ushi=tb+'A260503/26006384/';
const kirin=tb+'A260601/26014794/';
const taro=tb+'A260401/26038692/';
const kufs='https://www.kufs.ac.jp/';
const w=(days,opens,closes)=>({days,opens,closes});
const all=[0,1,2,3,4,5,6];
const weekdays=[1,2,3,4,5];
const rows=[
  {
    id:'food-kitada-kumano',area:'foodarea-yoshida-east',name:'きただ',type:'うどん',
    address:'京都市左京区東丸太町47-3',lat:35.01727650786741,lng:135.77760133047394,
    source:kita,positionSource:kita+'dtlmap/',accessSource:kita+'dtlmap/',
    route:[201,'熊野神社前',1],access:'市バス201号系統の熊野神社前下車、徒歩約1分。京阪 神宮丸太町駅から徒歩約8分。',
    hours:'通常10:00～20:00（L.O.19:45）、土曜休。全席禁煙。年末年始の個別営業は未確認。',
    menu:img+'397468/640x640_rect_bf09cafd8c2f175326c70edf3a7a8760.jpg',
    item:['meal','きつねうどん（店内）',650,'うどん',[w([0,1,2,3,4,5],600,1185)]],
    note:'2026年12月の店内貼り札と会計票・税込の実支払額650円を照合。学生限定や特別メニューではない。'
  },
  {
    id:'food-ushimaketa-matsugasaki',area:'matsu',name:'南欧食堂 うしまけた',type:'定食',
    address:'京都市左京区松ケ崎杉ケ海道町1-4',lat:35.04812163231211,lng:135.78032422360124,
    source:ushi,positionSource:ushi+'dtlmap/',accessSource:'https://ameblo.jp/jas0819/entry-12852813637.html',
    route:['karasuma','松ヶ崎',7],access:'地下鉄烏丸線 松ヶ崎駅1番出口から徒歩約7分。京都工芸繊維大学の南側、左京区総合庁舎近く。',
    hours:'通常の平日ランチ11:30～14:00（L.O.13:45）。土日は夕食のみ。不定休、全席禁煙。年末年始は店舗案内を確認。',
    menu:img+'346975/640x640_rect_0f2ebdf54ce0d373e1dff3a27ea5b3f0.jpg',
    item:['meal','おすすめランチ（平日昼・店内）',850,'定食',[w(weekdays,690,825)]],
    note:'2026年の店内メニューと同じ日の税込実支払額。おかずは日替わり。夜営業、学生向けの大盛サービスは通常価格と別。'
  },
  {
    id:'food-kirintei-fukakusa',area:'foodarea-fukakusa',name:'きりん亭（深草）',type:'丼',
    address:'京都市伏見区深草西浦町6丁目12',lat:34.95917032790052,lng:135.76572617989532,
    source:kirin,positionSource:kirin+'dtlmap/',accessSource:kirin+'dtlmap/',
    route:['keihanMain','藤森',10],access:'京阪本線 藤森駅から徒歩約10分（店舗地図掲載）。',
    hours:'通常11:00～15:00（L.O.14:30）／17:00～22:00（L.O.21:30）。店内は全席禁煙、入口横に喫煙スペースあり。年末年始は個別営業未確認。',
    menu:img+'393423/640x640_rect_6cedfd0d3420e660f96d934521fce21c.jpg',
    item:['meal','木の葉丼（ミニうどんまたはミニそば付・店内）',700,'丼'],
    note:'2026年秋の店内現物メニューと同一の木の葉丼＋ミニうどんの実支払額。天丼・追加の大盛等とは別。定休日の一次確認が取れないため商品提供曜日を固定表示しない。'
  },
  {
    id:'food-cafe-taro-kufs',area:'foodarea-yamanouchi',name:'CAFE TARO（京都外国語大学）',type:'学食',
    address:'京都市右京区西院笠目町6 京都外国語大学9号館1F',lat:35.00397900724624,lng:135.71939901415516,
    source:kufs+'universitylife/cooperative_store.html',positionSource:taro+'dtlmap/',accessSource:taro+'dtlmap/',
    route:['tozai','太秦天神川',13],access:'地下鉄東西線 太秦天神川駅から南へ徒歩約13分。市バス京都外大前停留所から徒歩約1分（店舗掲載）。京都外国語大学9号館1階。',
    hours:'通常は平日10:00～17:00（大学公式の店舗営業時間）。学休・入試日は休業・変更あり。ランチ提供の終了時刻は未確認。',
    menu:'https://school.js88.com/scl_dai/2025600/gakushoku',
    item:['meal','日替わりランチ（店内）',680,'定食'],
    note:'学食取材メニューと2026年6月・10月の同店日替わり定食の実支払額を照合。大学公式FAQで学外者も食堂利用可（学休・試験日は別）。学割価格の扱いではない。'
  },
  {
    id:'food-suigetsu-imakumano',area:'foodarea-imakumano',name:'水月（今熊野）',type:'うどん',
    address:'京都市東山区今熊野南日吉町17',lat:34.985484027817904,lng:135.7788436406419,
    source:tb+'A260304/26010306/',positionSource:tb+'A260304/26010306/dtlmap/',accessSource:tb+'A260304/26010306/dtlmap/',
    route:[202,'今熊野',10],access:'市バス202号系統の今熊野で下車、徒歩約10分。京都女子大学の南側にある今熊野の住宅街。',
    hours:'2026年の平日昼の営業を確認。定休日・開閉時間・年末年始は公式情報未確認。現金での支払例あり。喫煙条件は未確認。',
    menu:img+'364354/640x640_rect_e628ebee8d7c14eb34c9ab05a84cfc4d.jpg',
    item:['meal','牛すじうどん（店内）',820,'うどん'],
    note:'2026年6月の現物メニューと現金の支払額820円を照合。値上げ前の650円や牛すじカレーうどんとは別。'
  },
  {
    id:'food-yashima-udon-higashiyama',area:'east',name:'屋島うどん 京都店',type:'うどん',
    address:'京都市東山区古川三条上分木65',lat:35.00975650561388,lng:135.77887046297815,
    source:tb+'A260301/26009342/',positionSource:tb+'A260301/26009342/dtlmap/',accessSource:tb+'A260301/26009342/dtlmap/',
    route:['tozai','東山',1],access:'地下鉄東西線 東山駅から約55m、徒歩約1分。古川町商店街の北側。',
    hours:'通常は月～土11:30～13:30、日曜休。予約不可・カウンター席・現金。喫煙条件と年末年始の個別営業は未確認。',
    menu:img+'360675/640x640_rect_5794fc88c2426afffbfc7033c150bec1.jpg',
    item:['meal','天ぷらうどん（店内）',650,'うどん',[w([1,2,3,4,5,6],690,810)]],
    note:'店頭の店内用価格表と2026年の店内注文額を照合。持ち帰り用の調理セットやミニ丼を付けた価格とは別。'
  },
  {
    id:'food-spice-room-takano',area:'chayama',name:'Spice shop & Cafe spice room',type:'カレー',
    address:'京都市左京区高野西開町48-4',lat:35.04131930785303,lng:135.78040262071482,
    source:'https://spiceroom.official.ec/',positionSource:tb+'A260302/26043565/dtlmap/',accessSource:tb+'A260302/26043565/dtlmap/',
    route:['eizan','茶山・京都芸術大学',null],access:'叡山電鉄 茶山・京都芸術大学駅から約500m（店舗地図掲載）。徒歩時間は未確認。洛北阪急スクエアの東側。',
    hours:'通常は月・水・金・土・日11:00～20:00、木9:00～17:00、火曜休。全席禁煙。料理の時間帯と年末年始は店舗案内を確認。',
    menu:img+'394201/640x640_rect_63965777b0d22e398a812f51120aefeb.jpg',
    item:['meal','チキンカレー（店内）',900,'カレー'],
    note:'2026年11月の店舗現物メニューと同じ通常チキンカレーの店内実支払額。旧記事の価格や配達メニュー・追加注文は除外。'
  },
];

export const shops219=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices219=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit219=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
