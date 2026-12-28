import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const y=tb+'A260302/26006264/';
const a=tb+'A260302/26041047/';
const t=tb+'A260503/26034288/';
const s=tb+'A260503/26007576/';
const b='https://beans-goody.com/';
const bg=tb+'A260501/26026415/';
const n=tb+'A260503/26010368/';
const w=(days,opens,closes)=>({days,opens,closes});
const noWed=[0,1,2,4,5,6];
const rows=[
  {
    id:'food-yoshi-demachi',area:'demachi',name:'めん処 譽紫（よし）',type:'うどん',
    address:'京都市左京区田中関田町2-7 思文閣会館B1',lat:35.02862429786008,lng:135.7772276305888,
    source:y,positionSource:y+'dtlmap/',accessSource:y+'dtlmap/',
    route:['keihan','出町柳',5],access:'京阪 出町柳駅から徒歩5分。思文閣会館の地下1階。',
    hours:'通常11:30～15:00／17:30～21:00。日・祝休。店頭メニューに禁煙表示。年末年始の個別営業は未確認。',
    menu:'https://campuslife-hack.com/wp-content/uploads/2026/10/a69668bb8f5212caa726b9e4e8110347-scaled.jpeg',
    item:['meal','かけうどん（店内）',650,'うどん',[w([1,2,3,4,5,6],690,900),w([1,2,3,4,5,6],1050,1260)]],
    note:'2026年10月公開の店頭メニューに税込表示。うどん・そばを選択可。学生限定ではなく、日祝は提供なし。'
  },
  {
    id:'food-amazon-hyakumanben',area:'mototanaka',name:'Cafe Amazon 百万遍店',type:'パン',
    address:'京都市左京区田中飛鳥井町43-10',lat:35.031643477858964,lng:135.77975423061753,
    source:a,positionSource:a+'dtlmap/',accessSource:a,
    route:['eizan','元田中',5],access:'叡山電鉄 元田中駅から徒歩5分。市バス飛鳥井町から徒歩1分（店舗掲載）。',
    hours:'通常7:30～16:00、水曜定休。全席禁煙、席料なし。年末年始は店舗案内を確認。',
    menu:a+'dtlmenu/',item:['meal','和風トースト（店内・単品）',800,'パン'],
    note:'店舗提供の税込単品。玉子・きゅうり・鰹節・海苔のトーストサンド。予約時は1人1フードと1ドリンク以上が必要で、800円のみでは利用不可。持ち帰り時の価格・単品の提供開始時刻は未確認。'
  },
  {
    id:'food-tensho-nishigamo',area:'foodarea-kamigamo',name:'ラー麺 天笑',type:'ラーメン',
    address:'京都市北区西賀茂榿ノ木町29',lat:35.06075885783055,lng:135.74860362093347,
    source:t,positionSource:t+'dtlmap/',accessSource:'https://www.harvestclub.com/Un/experience/detail.html?CN=119857',
    route:[9,'上賀茂御薗橋',5],access:'市バス9号系統の上賀茂御薗橋で下車し、徒歩約5分。',
    hours:'通常11:00～15:00、水・木休。全席禁煙。',
    closure:{from:'2026-12-29',through:'2027-01-01',label:'店舗の年末年始休業',source:'https://www.instagram.com/ramen.tensho/'},
    menu:img+'387897/640x640_rect_a55ab869bd62e3232060b247a63801c9.jpg',item:['meal','ラー麺 並（店内）',900,'ラーメン',[w([0,1,2,5,6],660,900)]],
    note:'2026年10月の店内メニュー表示と同年の店内支払額を照合。小750円や年始の期間限定品ではなく通常の並。'
  },
  {
    id:'food-shoan-nishigamo',area:'foodarea-kamigamo',name:'そば処 松庵',type:'そば',
    address:'京都市北区西賀茂坊ノ後町16-3',lat:35.06202293702275,lng:135.74350347978805,
    source:s,positionSource:s+'dtlmap/',accessSource:s+'dtlmap/',
    route:[9,'神光院前',3],access:'市バス9号系統の神光院前で下車し、徒歩約3分。',
    hours:'通常11:00～15:00（L.O.14:45）／17:00～20:00（L.O.19:45）。水曜休。全席禁煙、現金のみ、予約不可。年末年始は個別営業未確認。',
    menu:img+'354964/640x640_rect_d17f14b41c718a46aa4fed11531e3f16.jpg',item:['meal','ざるそば（店内）',825,'そば',[w(noWed,660,885),w(noWed,1020,1185)]],
    note:'2026年4月確認の店頭メニューに税込表示。季節限定ではない通常のざるそば。温かい丼は玉子丼880円も掲載。'
  },
  {
    id:'food-beans-goody-kinugasa',area:'foodarea-kinugasa',name:'Bean’s Goody（ビーンズ グッディ）',type:'パン',
    address:'京都市北区衣笠北高橋町9-1',lat:35.036939537840894,lng:135.7335842607034,
    source:b+'beans-goody-cafe/',positionSource:bg+'dtlmap/',accessSource:bg,
    route:[205,'わら天神前',5],access:'市バス205号系統のわら天神前で下車し、徒歩約5分。',
    hours:'通常10:00～17:00、水・木休。全席禁煙。2026年12/27～2027年1/3休業。',
    closure:{from:'2026-12-27',through:'2027-01-03',label:'店舗の年末年始休業',source:b},
    menu:b,item:['meal','黒豆ベジバーグ（店内・単品）',600,'パン'],
    note:'店舗公式カフェメニューの黒豆ベジバーグ。価格は2026年7月の公式改定（ベジバーガー600円）を採用。旧メニューの550円、飲み物とのセット値引きは反映しない。食事の提供終了時刻は未確認。'
  },
  {
    id:'food-restaurant-nishikamo',area:'foodarea-kamigamo',name:'レストラン西加茂',type:'定食',
    address:'京都市北区西賀茂水垣町6',lat:35.06328855782759,lng:135.74434381096202,
    source:n,positionSource:n+'dtlmap/',accessSource:'https://map.yahoo.co.jp/v3/place/K-RQU6w36qU',
    route:[1,'西賀茂車庫前',1],access:'北大路バスターミナルから市バス1号系統の佛教大学・西賀茂車庫行きで、西賀茂車庫前下車。徒歩約1分。',
    hours:'通常は月～土11:00～14:30／17:00～20:00、日曜は夜のみ。年末年始の個別営業は未確認。',
    menu:img+'383310/640x640_rect_f4938b33e1d50b6a06e8efc40658e28a.jpg',
    item:['meal','西加茂弁当（店内）',900,'弁当',[w([1,2,3,4,5,6],660,870),w([0,1,2,3,4,5,6],1020,1200)]],
    note:'2026年秋の店頭看板にある通常の店内弁当。2026年の店内支払額と同額。持ち帰り可否・価格は未確認。日曜は昼営業なし。'
  },
  {
    id:'food-bench-jodoji',area:'foodarea-yoshida-east',name:'bench（浄土寺）',type:'カレー',
    address:'京都市左京区浄土寺東田町34 1F',lat:35.02657723786603,lng:135.7918418805579,
    source:'https://www.instagram.com/bench_kyoto/',positionSource:tb+'A260302/26044953/dtlmap/',
    accessSource:'https://www.taiheitenant.co.jp/2025/08/bench-open%E3%80%80%E3%82%AB%E3%83%95%E3%82%A7%E3%82%B9%E3%82%BF%E3%83%B3%E3%83%892025%E5%B9%B46%E6%9C%8830%E6%97%A5open.html',
    route:[203,'銀閣寺道',2],access:'市バス203号系統の銀閣寺道で下車し、徒歩約2分。',
    hours:'カレーは正午からの提供例あり。曜日・日ごとの営業は店舗SNSの営業案内を確認。年末年始・喫煙条件は未確認。',
    menu:img+'383023/640x640_rect_2da9ab269b69c8fd4864c9fc7601860f.jpg',
    item:['meal','季節のカレープレート（店内）',990,'カレー'],
    note:'店頭メニューと2026年9月・12月の店内支払額を照合。具材は季節替わりだが通常の食事メニュー。持ち帰り価格・提供曜日は未確認。'
  },
];

export const shops218=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices218=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit218=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
