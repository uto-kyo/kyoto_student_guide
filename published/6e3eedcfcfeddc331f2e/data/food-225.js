import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const f='https://tabelog.com/kyoto/A2607/A260702/26010957/';
const g=tb+'A260601/26045147/';
const n=tb+'A260604/26036684/';
const y=tb+'A260605/26009332/';
const t=tb+'A260601/26004738/';
const o=tb+'A260604/26038504/';
const ka=tb+'A260601/26035341/';
const a='https://www.aeon.jp/sc/rakunan/';
const wo=(days,opens,closes)=>({days,opens,closes});
const rows=[
  {
    id:'food-fujiya-hazukashi',area:'foodarea-yokoji',name:'ふじや食堂（羽束師）',type:'ラーメン',
    address:'京都市伏見区羽束師古川町219-3',lat:34.927105727907175,lng:135.72266648960164,
    source:f,positionSource:f+'dtlmap/',accessSource:'https://www.ekiten.jp/shop_6047955/',
    route:[20,'樋爪口',1],access:'市バス20号の菱川・免許試験場経由で樋爪口下車、徒歩約1分。免許試験場の近く。',
    hours:'最新の店掲載では平日10:00～18:00、土・日休。全席禁煙。祝日・年末年始は店舗の最新案内を確認。',
    menu:img+'399773/640x640_rect_db0256e6dd510eb521d1d7e502c38692.jpg',
    item:['meal','中華そば（店内）',680,'ラーメン',[wo([1,2,3,4,5],600,1080)]],
    note:'2026年12月の店頭価格表と同じ店内壁の全品税込掲示を照合。カレーライス760円・天ぷら丼720円は別。京都市内の店舗で長岡京市内ではない。'
  },
  {
    id:'food-grill-bus-yokoji',area:'foodarea-yokoji',name:'GRILL BUS Hi.KYOTO',type:'丼',
    address:'京都市伏見区横大路橋本5-1',lat:34.92685617977339,lng:135.74389628904905,
    source:g,positionSource:g+'dtlmap/',accessSource:g+'dtlmap/',
    route:[81,'横大路車庫前',1],access:'市バス81号系統の横大路車庫行きで横大路車庫前下車、徒歩約1分。中書島駅からも徒歩圏。',
    hours:'店舗掲載11:00～15:00（L.O.14:45）／17:00～22:00（L.O.21:30）、月休、全席禁煙。天津飯の提供時間と年末年始は店の案内を確認。',
    menu:img+'397135/640x640_rect_8fddb1437a1f3d864a6337a75b4218ae.jpg',
    item:['meal','とろふわ天津飯（店内）',680,'丼'],
    note:'2026年12月掲載の通常メニューのご飯欄に税込680円。焼肉の追加・コース・配達、6月限定か不明な焼肉丼の価格とは別。'
  },
  {
    id:'food-toripro-aeon-rakunan',area:'foodarea-kisshoin',name:'鳥ぷろ イオン洛南店',type:'弁当',
    address:'京都市南区吉祥院御池町31 イオン京都洛南1F 鳥ぷろ',lat:34.97540850788063,lng:135.73564970008044,
    source:a+'shop/store/food-159.html',positionSource:tb+'A260604/26011800/dtlmap/',accessSource:a+'access/',
    route:['jr','西大路',10],access:'JR西大路駅から南へ徒歩約10分で施設入口。イオン京都洛南1階売場。',
    hours:'施設公式の通常売場9:00～21:00。店頭持ち帰り専用。施設の年末時刻・売切は最新案内を確認。',
    menu:'https://tripro.co.jp/shop/%E3%82%A4%E3%82%AA%E3%83%B3%E6%B4%9B%E5%8D%97%E5%BA%97/',
    item:['meal','醤油からあげ弁当（店頭持ち帰り）',754,'弁当'],
    note:'該当店公式の現行通常税込。塩からあげ弁当も同額。旧712円の検索キャッシュ、他支店値、配送値は使用しない。'
  },
  {
    id:'food-benkei-udon-yodo',area:'foodarea-yodo',name:'辨慶うどん 淀店',type:'うどん',
    address:'京都市伏見区納所妙徳寺15-3',lat:34.90857891791812,lng:135.7200901894163,
    source:y,positionSource:y+'dtlmap/',accessSource:y+'dtlmap/',
    route:['keihanMain','淀',10],access:'京阪本線 淀駅から徒歩約10分。納所妙徳寺、京都競馬場近く。',
    hours:'2026年の店内掲示では10:30～15:00、土・日休。全席禁煙。祝日・競馬開催日や年末年始は営業を確認。',
    menu:img+'399873/640x640_rect_330416a8ee15de0c83df542f4a377842.jpg',
    item:['meal','かけうどん（店内）',850,'うどん'],
    note:'2026年12月の淀店内お品書きに一般向け850円と表示。税込の文字は同写真で未確認。西京極本店の税込690円・淀店の別品と区別。'
  },
  {
    id:'food-nakakoji-kisshoin',area:'foodarea-kisshoin',name:'中華そば専門店 なか小路',type:'ラーメン',
    address:'京都市南区吉祥院這登東町1-19',lat:34.971925677881266,lng:135.7306930300487,
    source:n,positionSource:n+'dtlmap/',accessSource:n+'dtlmap/',
    route:['kyotoBusSpecial13','吉祥院車道町',6],access:'市バス特13号の吉祥院車道町停留所から徒歩約6分。',
    hours:'通常11:00～14:30／18:00～21:00、L.O.は各15分前。月は昼のみ、日曜は朝8:30開店との店頭掲示。全席禁煙、年末年始は店の案内を確認。',
    menu:img+'390737/640x640_rect_86ca4868c412951ab377a1b9b8a2ad06.jpg',
    item:['meal','中華そば（醤油・店内）',900,'ラーメン'],
    note:'2026年秋の店内通常表。税込は同店メニュー別面。旧750円、周年500円、セットや増量・デリバリー価格と区別。'
  },
  {
    id:'food-tenkaippin-kamitoba',area:'foodarea-kamitoba',name:'天下一品 上鳥羽店',type:'ラーメン',
    address:'京都市南区上鳥羽南花名町36 ワインハイツ水仙',lat:34.965394007890986,lng:135.7481852399705,
    source:'https://www.tenkaippin.co.jp/shop/732/',positionSource:t+'dtlmap/',accessSource:t+'dtlmap/',
    route:['kintetsuKyoto','上鳥羽口',7],access:'近鉄京都線 上鳥羽口駅から徒歩約7分。市バス上鳥羽停留所も近い。',
    hours:'掲載の通常11:00～23:00、水休、全席禁煙。年末年始や臨時営業は店舗公式を確認。',
    menu:img+'397123/640x640_rect_dfbfdcd2c58c46528e8bc9e75c3c2df8.jpg',
    item:['meal','ラーメン（並・店内）',920,'ラーメン'],
    note:'2026年12月の当該店の通常税込。こってり・あっさり・屋台の味から選択。定食・大・割引は通常額に含めない。'
  },
  {
    id:'food-foodies-kisshoin',area:'foodarea-kisshoin',name:'手作りお弁当のFoodies',type:'弁当',
    address:'京都市南区吉祥院東砂ノ町42-3 アルファ吉祥院1F',lat:34.96950663788382,lng:135.73390579002205,
    source:o,positionSource:o+'dtlmap/',accessSource:'https://osumituki.com/foodie/169692.html',
    route:[42,'吉祥院前田町',4],access:'市バス42号 吉祥院前田町から徒歩約4分。旧停留所名「塔南高校前」から名称変更済み。',
    hours:'2026年店頭表は11:00～16:00（L.O.15:30）、日・祝休、店頭受取り。年末年始や当日売切は店先案内を確認。',
    menu:img+'391801/640x640_rect_372fcc64ec0fa5bb96f31cbae93811aa.jpg',
    item:['meal','生姜焼き弁当（店頭持ち帰り）',950,'弁当'],
    note:'2026年の通常店頭のお弁当メニューに950円の表示総額。写真に「税込」の語なし。2021年の旧値やデリバリー表示とは区別。'
  },
  {
    id:'food-karaimonya-yokoji',area:'foodarea-yokoji',name:'麻婆豆腐専門店 からいもんや',type:'中華',
    address:'京都市伏見区横大路天王前6-23',lat:34.92693026791296,lng:135.74046561958735,
    source:ka,positionSource:ka+'dtlmap/',accessSource:'https://yotchannopapa.blog.jp/archives/34994355.html',
    route:['keihanYodo26','横大路',2],access:'京都京阪バス26系統の横大路停留所から徒歩約2分。市バス「府道横大路」とは別の停留所。',
    hours:'通常11:00～21:00、木曜休。全席禁煙。年末年始・売切は店の案内を確認。',
    menu:img+'395065/640x640_rect_bc009a45d5788ebe73f22e5beb659f7f.jpg',
    item:['meal','麻婆豆腐かけ麺（温・1辛・店内）',1000,'中華'],
    note:'2026年の通常店内税込メニューと同額の実注文を確認。みそ汁付き。辛さ2以上・追加は別料金。旧950円の表示とは区別。'
  },
  {
    id:'food-fukutai-deli-rakunan',area:'foodarea-kisshoin',name:'福泰惣菜 イオン洛南店',type:'弁当',
    address:'京都市南区吉祥院御池町31 イオン京都洛南1F 福泰惣菜',lat:34.97546172788065,lng:135.73579484008087,
    source:a+'shop/store/food-149.html',positionSource:tb+'A260604/26033022/dtlmap/',accessSource:a+'access/',
    route:['jr','西大路',10],access:'JR西大路駅から南へ徒歩約10分で施設入口。イオン京都洛南1階の惣菜売場。',
    hours:'施設の通常売場9:00～21:00。店頭持ち帰り。在庫、品ぞろえ・年末年始の施設時刻は最新案内を確認。',
    menu:tb+'A260604/26033022/dtlrvwlst/B538329789/',
    item:['meal','中華弁当パック（豚まん・炒飯・惣菜入りの購入例）',680,'弁当'],
    note:'2026年10月の同店通常売場の実購入と商品ラベルで税込680円。ラベル名「豚まん」だが炒飯・唐揚げ等も入る一食パック。肉まん単品ではない。'
  },
];

export const shops225=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices225=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit225=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
