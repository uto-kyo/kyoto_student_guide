import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const suba='https://www.hotpepper.jp/strJ003984463/';
const fuji='https://yakuzen-fujisan.com/';
const saka='https://www.sakayasu.com/';
const marron='https://www.sweetmarroncaffe.com/';
const sakayasuClosure={from:'2026-12-15',through:'2027-01-03',label:'坂安の年末年始休業（店舗の予約サイト）',source:'https://www.hotpepper.jp/strJ000696140/'};
const rows=[
  {
    id:'food-suba-shiyakusho',area:'city',name:'スバビハニ 京都市役所前店',type:'カレー',
    address:'京都市中京区二条通河原町西入榎木町87 河二ビル2F',lat:35.013074081698,lng:135.768506526947,
    source:suba,positionSource:'https://yuru-to.net/gourmet.php?hid=3984463',accessSource:suba+'map/',
    transit:['tozai','京都市役所前',5],walk:5,access:'地下鉄東西線 京都市役所前駅3番出口から徒歩約5分。',
    hours:'通常営業11:00〜21:30（L.O.21:00）、全席禁煙。ランチの終了時刻・年末年始の個別提供は未確認。',
    menu:suba+'lunch/',item:['meal','カレーライスランチ（店内・一般）',890,'カレー'],
    note:'市役所前店の通常税込ランチ。カレー1種・ライス・サラダ・ドリンク。学生ランチ、お子様ランチ、持ち帰り弁当、他支店とは別。時間指定には出しません。'
  },
  {
    id:'food-yakuzen-fujisan-umezu',area:'foodarea-umezu',name:'薬膳居酒屋ふじさん',type:'カレー',
    address:'京都市右京区梅津南上田町6-3',lat:35.003469917853,lng:135.704691450386,
    source:fuji,positionSource:'https://tabelog.com/kyoto/A2601/A260402/26042654/dtlmap/',accessSource:fuji+'print/',
    transit:[3,'梅津段町',3],walk:null,
    access:'市バス3号系統 梅津段町から徒歩約3分。嵐電 太秦広隆寺駅からは徒歩約17分（店舗掲載）。',
    hours:'通常は水曜休、昼11:30〜14:00（L.O.13:30）。一部喫煙可、専用喫煙室なし。年末年始の営業は未確認。',
    menu:fuji+'menu/',item:['meal','オリジナル薬膳カレー（店内・昼）',900,'カレー',[{days:[0,1,2,4,5,6],opens:690,closes:810}]],
    note:'店公式の昼メニューと店管理の写真付きメニューにある税込額。夜の薬膳カレー、テイクアウト、大盛りやコースは別。喫煙を避けたい場合は別の店を選んでください。'
  },
  {
    id:'food-sakayasu-daikucho',area:'foodarea-umekoji',name:'京料理 坂安',type:'丼',
    address:'京都市下京区七条通大宮東入大工町124',lat:34.989099241520,lng:135.750610828400,
    source:saka,positionSource:'https://yuru-to.net/gourmet.php?hid=696140',accessSource:'https://www.hotpepper.jp/strJ000696140/',
    transit:['jrSagano','梅小路京都西',9],walk:9,closure:sakayasuClosure,
    access:'JR嵯峨野線 梅小路京都西駅から徒歩約9分（NAVITIME）。市バス 七条大宮・京都水族館前からは徒歩約1分。',
    hours:'平日のまかない昼のみ（木曜定休・売り切れ終了）。開店11:30〜12:00、最終入店13:00〜13:30の間で変動。全席禁煙。12/15〜1/3は休業、年始のまかない再開日は未確認。',
    menu:saka+'menu.html',item:['meal','あんかけ親子丼（平日・店内）',900,'丼',[{days:[1,2,3,5],opens:720,closes:780}]],
    note:'店公式では通年の平日まかない、先着順・税込・サービス料なし。通常会席の予約条件とは別。検索時間は開店・最終入店の案内が重なる12:00〜13:00のみ。祝日や売り切れに注意。'
  },
  {
    id:'food-sweet-marron-kyoto',area:'kyoto',name:'スイートマロンカフェ',type:'パン',
    address:'京都市下京区七条通新町西入夷之町686-3 コタニビル2F',lat:34.989417437878,lng:135.755504170208,
    source:marron,positionSource:'https://tabelog.com/kyoto/A2601/A260101/26022627/dtlmap/',accessSource:marron+'access/',
    transit:['jrBiwako','京都',7],walk:7,access:'JR京都駅西口（伊勢丹側）から徒歩約7分。',
    hours:'通常月〜土8:30〜19:00（L.O.18:30）、日祝・お正月など休。8:30〜11:30は全面禁煙、以後は電子たばこのみ全席喫煙可。年末年始の具体日は最新カレンダーで確認。',
    menu:marron+'menu/',item:['meal','ハム・玉子・チーズのホットサンド（店内・単品）',650,'パン'],
    note:'店公式フード欄の通常税込。朝のホットサンドセット（ドリンクなど付き）や持ち帰りとは別。単品の提供帯は未確認のため、禁煙の時間に提供されるとは限りません。'
  }
];
export const shops214=rows.map(({transit,menu,item,note,...p})=>({...p,category:'食事',foodType:[p.type],located:checked,position:'当該店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices214=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit214=rows.map(({id,transit,accessSource})=>[...transit.slice(0,2),id,transit[2],accessSource]);
