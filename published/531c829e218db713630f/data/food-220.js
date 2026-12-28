import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const uo=tb+'A260501/26043475/';
const raku=tb+'A260203/26040642/';
const yu=tb+'A260401/26015311/';
const kyo=tb+'A260401/26033442/';
const ryu=tb+'A260203/26003603/';
const iw=tb+'A260401/26043434/';
const ot=tb+'A260601/26016863/';
const w=(days,opens,closes)=>({days,opens,closes});
const noMon=[0,2,3,4,5,6];
const noTue=[0,1,3,4,5,6];
const noSun=[1,2,3,4,5,6];
const rows=[
  {
    id:'food-uosei-murasakino',area:'kita',name:'ASIAN neo 食堂 魚清',type:'中華',
    address:'京都市北区紫野花ノ坊町35 楽只市営住宅15棟102',lat:35.04089261783942,lng:135.73684146074106,
    source:'https://asian-neo-unosei.foodre.jp/',positionSource:uo+'dtlmap/',accessSource:'https://asian-neo-unosei.foodre.jp/',
    route:[206,'千本北大路',2],access:'市バス206号系統 千本北大路から徒歩2分。楽只市営住宅15棟の1階。',
    hours:'通常は月・火・木11:00～21:00、金・土11:00～22:00、日11:00～20:00。水曜と第3火曜休、全席禁煙。年末年始は店舗案内を確認。',
    menu:uo+'dtlmenu/',item:['meal','本格炒飯（王道・店内）',700,'中華'],
    note:'店舗公開の通常税込。王道・黒・納豆・高菜の4種はいずれも700円。炒飯の提供終了時刻、夜の飲酒や予約特典はこの価格に含めない。'
  },
  {
    id:'food-rakukara-mibu',area:'nijo',name:'おばんざいとからあげ らくから',type:'定食',
    address:'京都市中京区壬生馬場町19-14 1F',lat:35.00714681786337,lng:135.74474994039463,
    source:raku,positionSource:raku+'dtlmap/',accessSource:raku+'dtlmap/',
    route:['jrSagano','二条',7],access:'JR二条駅から徒歩約7分（店掲載）。四条大宮側からは後院通を北西へ。',
    hours:'通常11:30～14:00／17:00～21:30、火曜休。全席禁煙、席料なし。年末年始は店舗案内を確認。',
    menu:img+'347424/640x640_rect_537486fb581dcecc716321935200faaa.jpg',
    item:['meal','唐揚げ定食（昼・店内）',890,'定食',[w(noTue,690,840)]],
    note:'2026年の店内税込メニューと同商品の注文額を照合。選べる味、サラダ・小鉢・漬物・みそ汁・ご飯付き。ワンプレート、持ち帰り弁当、配送価格とは別。'
  },
  {
    id:'food-yukawa-shokudo-saiin',area:'sai',name:'湯川食堂',type:'うどん',
    address:'京都市中京区壬生森町56-17',lat:35.0038082778629,lng:135.73659287036665,
    source:yu,positionSource:yu+'dtlmap/',accessSource:'https://retty.me/area/PRE26/ARE659/SUB10903/100000291024/',
    route:['hankyu','西院',7],access:'阪急 西院駅から徒歩約7分。四条御前交差点を少し東へ進んで北側に入る。',
    hours:'通常は月～土11:00～14:00、日曜休。全席禁煙、現金。年末年始の個別営業は未確認。',
    menu:img+'369086/640x640_rect_ea13035514ee83c07d30962159342bed.jpg',
    item:['meal','ミニ玉子丼とうどんセット（店内）',850,'うどん',[w(noSun,660,840)]],
    note:'2026年7月の店頭看板の値段と同日実支払額を照合。うどんとミニ玉子丼がセット。過去の別の定食や単品の価格は使わない。'
  },
  {
    id:'food-kyokaen-yamanouchi',area:'foodarea-yamanouchi',name:'京華苑',type:'中華',
    address:'京都市右京区山ノ内中畑町49-3 山安ビル1F',lat:35.0081961378559,lng:135.72336643042024,
    source:kyo,positionSource:kyo+'dtlmap/',accessSource:kyo+'dtlmap/',
    route:['randenMain','山ノ内',1],access:'嵐電嵐山本線 山ノ内駅すぐ（店舗掲載23m、徒歩約1分）。',
    hours:'通常11:00～15:00／17:00～22:00、月曜休。全席禁煙。年末年始は店舗案内を確認。',
    menu:img+'361438/640x640_rect_d44546d2c5841436884083ad4a2a0499.jpg',
    item:['meal','酢豚定食（昼・店内）',950,'定食',[w(noMon,660,900)]],
    note:'2026年5月の店内メニューと実支払額。ご飯・スープ・漬物・デザート付き。旧Web掲載の850円ではなく、持ち帰り・配送額とも区別。'
  },
  {
    id:'food-ryuen-mibu',area:'nijo',name:'ぎょうざの店 龍園',type:'中華',
    address:'京都市中京区壬生神明町1-132',lat:35.006363917862124,lng:135.73928683039057,
    source:ryu,positionSource:ryu+'dtlmap/',accessSource:'https://retty.me/area/PRE26/ARE659/SUB10903/100000917450/',
    route:['jrSagano','二条',8],access:'JR二条駅から徒歩約8分。壬生神明町、立命館大学朱雀キャンパスより南西。',
    hours:'通常火～日11:00～19:00、定食は14:00まで（店頭表示）。月曜休、全席禁煙、現金のみ。年末年始の営業は来店前に確認。',
    menu:img+'388557/640x640_rect_ab44b3c2a04122253810ddc744702815.jpg',
    item:['meal','ぎょうざ定食 中（昼・店内）',840,'定食',[w(noMon,660,840)]],
    note:'2026年秋の店内表示と同じ定食（中）の同年実支払額。餃子だけの単品や持ち帰りとは別。'
  },
  {
    id:'food-iwamotoya-saiin',area:'sai',name:'濃厚豚骨ラーメン 岩本家',type:'ラーメン',
    address:'京都市右京区西院巽町4 西東ビル1F',lat:35.00342246786118,lng:135.73043202036706,
    source:'https://gourmet-daisuki.com/shop/saiin-iwamotoya/',positionSource:iw+'dtlmap/',accessSource:iw+'dtlmap/',
    route:['hankyu','西院',2],access:'阪急 西院駅から徒歩約2分。西東ビルの1階。',
    hours:'通常11:00～翌1:00（L.O.翌0:30）、スープ切れで終了。全席禁煙、食券制・現金。年末年始の個別営業は未確認。',
    menu:'https://gourmet-daisuki.com/shop/saiin-iwamotoya/',
    item:['meal','ラーメン 並（店内）',950,'ラーメン'],
    note:'2026年12月の店協賛の税込案内と同年実支払額を照合。旧屋号・旧メニュー、限定・セット・会員特典は別。深夜は売切と閉店前L.O.を確認。'
  },
  {
    id:'food-otsuru-fukakusa',area:'foodarea-fukakusa',name:'食事処 大鶴（深草）',type:'うどん',
    address:'京都市伏見区深草直違橋7丁目256',lat:34.960906,lng:135.771306,
    source:ot,positionSource:ot+'dtlmap/',accessSource:ot+'dtlmap/',
    route:['keihanMain','龍谷大前深草',6],access:'京阪本線 龍谷大前深草駅東口から徒歩約6分。',
    hours:'通常11:00～14:30（L.O.14:00）。土曜・第2金曜休、全席禁煙、7名以上は利用不可（店頭掲示）。年末年始の個別営業は未確認。',
    menu:img+'396420/640x640_rect_d5ee2321e4cf111562a8012c4c5171da.jpg',
    item:['meal','きつねうどん（きざみあげ・店内）',750,'うどん'],
    note:'2026年12月の金額表示はうどん・そばとも750円。店頭表の別商品の金額と同月実支払も照合。チキンカツ定食は1,180円、古い割安表示は不採用。第2金曜休のため曜日フィルターでは提供を保証しない。'
  },
  {
    id:'food-myoshin-sobaya-taishogun',area:'foodarea-kinugasa',name:'妙心そば家',type:'そば',
    address:'京都市北区大将軍西鷹司町5',lat:35.023485257848066,lng:135.72927226057053,
    source:tb+'A260501/26004333/',positionSource:tb+'A260501/26004333/dtlmap/',accessSource:'https://r.gnavi.co.jp/ndjwtdsv0000/',
    route:['randen','北野白梅町',8],access:'嵐電北野線 北野白梅町駅から徒歩約8分（ぐるなび掲載）。大将軍、島津アリーナ京都近く。',
    hours:'通常の昼は月・木～日11:30～15:00、火・水休。全席禁煙、現金。夜営業は掲載元で異なり未確認。年末年始は店舗案内を確認。',
    menu:img+'387668/640x640_rect_41c4798a00fac5340dcdc24fa65876ef.jpg',
    item:['meal','かけそば（昼・店内）',700,'そば',[w([0,1,4,5,6],690,900)]],
    note:'2026年秋の店内お品書きに税込と明記。持ち帰り用の蕎麦や出前は別。11月の営業とけいらんそば実食も照合。'
  },
];

export const shops220=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices220=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit220=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
