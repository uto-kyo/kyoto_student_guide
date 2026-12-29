import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const kok='https://kokokara-karaage.com/';
const meg='https://megumi-marche.com/';
const good=tb+'A260503/26040853/';
const uke='https://u-ke-ya.com/';
const sora='https://sora-scone.com/';
const mall='https://hankyu-square.jp/';
const rows=[
  {
    id:'food-megumi-marche-omiya',area:'foodarea-kamigamo',name:'めぐみマルシェ',type:'弁当',
    address:'京都市北区大宮田尻町88',lat:35.0582584,lng:135.7479883,
    source:meg+'shop/',positionSource:tb+'A260503/26033768/dtlmap/',accessSource:meg+'shop/',
    route:[9,'上賀茂御薗橋',null],
    access:'市バス9号系統の上賀茂御薗橋で下車。御薗橋の西側、大宮通を北へすぐ（店案内、徒歩分数は未公表）。',
    hours:'店の通常営業は11:00〜14:00／15:00〜20:00。掲載の事前注文は受取2時間前まで。受取枠と年末年始の注文休止は注文先で確認。',
    menu:'https://omochikaeri.com/r/wiKqFrV5ZQJUAFjGAwYb',item:['meal','タコライス丼（事前注文・店頭受取）',770,'丼'],
    note:'店公式から案内の通常の持ち帰り税込価格。店内価格ではなく、予約して店頭で受け取る。別商品「タコライス弁当」や子ども向けサイズとは別。支払いは現金・PayPay、袋代別。'
  },
  {
    id:'food-kokokara-shichiku',area:'kita',name:'唐揚げ専門店 ここから',type:'丼',
    address:'京都市北区紫竹西高縄町115',lat:35.045691618372494,lng:135.7487433471609,
    source:kok+'access.html',positionSource:tb+'A260503/26037439/dtlmap/',accessSource:kok+'access.html',
    route:['karasuma','北大路',14],
    access:'地下鉄烏丸線 北大路駅の2番出口から徒歩14分（店公式）。',
    hours:'全席禁煙。店舗掲載は通常11:00〜21:00、水曜休。公式と掲載に時間差があるため来店前に確認。年不詳の年末休みは今季と断定できない。',
    menu:kok+'food.html',item:['meal','唐揚げ丼（店内・単品）',750,'丼'],
    note:'公式メニューの通常価格と、店頭メニューの税込表示が一致。唐揚げ弁当800円は別商品。期間限定価格や配達価格ではない。'
  },
  {
    id:'food-goodsunspice-omiya',area:'foodarea-kamigamo',name:'GoodSunSpice',type:'ラーメン',
    address:'京都市北区大宮南箱ノ井町20-4',lat:35.053023037833036,lng:135.7409651808606,
    source:good,positionSource:good+'dtlmap/',accessSource:good+'dtlmap/',
    route:['kyotoBusNorth1','玄琢下',null],
    access:'北大路バスターミナルから市バス北1号系統の玄琢行き、玄琢下で下車。停留所の目の前（店掲載）。',
    hours:'通常11:30〜22:00、不定休。休業は公式SNSで確認。店内全席禁煙。年末年始の個別営業は未確認。',
    menu:good+'dtlmenu/',item:['meal','豚骨醤油ラーメン（店内・単品）',950,'ラーメン'],
    note:'店舗が掲載する通常税込。ネギトロ丼（味噌汁付き）も950円。スパイスカレー1,100円とは別。'
  },
  {
    id:'food-ukeya-ichijoji',area:'ichijoji',name:'一乗寺 有卦屋',type:'丼',
    address:'京都市左京区一乗寺樋ノ口町8-6',lat:35.03968683705241,lng:135.79208327952836,
    source:uke+'about/',positionSource:tb+'A260503/26000358/dtlmap/',accessSource:uke+'about/',
    route:['eizan','一乗寺',10],
    access:'叡山電車 一乗寺駅または茶山・京都芸術大学駅から徒歩10分。市バス 一乗寺木ノ本町からすぐ。',
    hours:'夕方から営業、通常17:00〜23:00、月曜休。全席禁煙・チャージなし（店舗掲載）。年末年始の個別営業は未確認。',
    menu:uke+'menu/',item:['meal','湯葉あんかけ丼 並盛り（店内）',610,'丼',[{days:[0,2,3,4,5,6],opens:1020,closes:1380}]],
    note:'公式の通常税込。並盛りの単品。大盛り880円、コースや飲み物は別。昼営業ではない。'
  },
  {
    id:'food-toripro-rakuhoku-square',area:'chayama',name:'鳥ぷろ 洛北阪急スクエア店',type:'弁当',
    address:'京都市左京区高野西開町36 洛北阪急スクエアB1 鳥ぷろ',lat:35.040905713479205,lng:135.77895105876536,
    source:mall+'shop/detail.html?id=144',positionSource:tb+'A260302/26033620/dtlmap/',accessSource:mall+'magazine/202304/book/pdf/12.pdf#page=1',
    route:['eizan','茶山・京都芸術大学',9],
    access:'叡山電車 茶山・京都芸術大学駅から施設まで徒歩9分（施設案内）。高野橋東詰バス停から施設まで徒歩1分。館内の地下1階までの移動は別。',
    hours:'施設掲載は通常10:00〜21:00。2026年12月31日は施設20:00閉館、2027年1月1日・2日は休館。商品の在庫・販売時刻は別途確認。',
    closure:{from:'2027-01-01',through:'2027-01-02',label:'洛北阪急スクエア休館',source:mall+'info/detail.html?id=11510'},
    menu:'https://tripro.co.jp/shop/%E6%B4%9B%E5%8C%97%E9%98%AA%E6%80%A5%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%E5%BA%97/',
    item:['meal','チキンステーキ弁当（タレ・持ち帰り）',754,'弁当'],
    note:'店舗別の公式ページで案内する1個の通常税込価格。持ち帰り弁当で、店内飲食や配達の価格ではない。'
  },
  {
    id:'food-sora-scone-takano',area:'ichijoji',name:'Sora coffee&scone',type:'軽食',
    address:'京都市左京区高野玉岡町33-4',lat:35.04534259785193,lng:135.78498000075223,
    source:sora,positionSource:tb+'A260303/26039393/dtlmap/',accessSource:sora,
    route:['eizan','一乗寺',5],
    access:'叡山電車 一乗寺駅から徒歩5分（店公式）。',
    hours:'ランチ11:00〜14:00、火・水休。年末年始は要確認。店内禁煙（店舗提供掲載）。',
    menu:sora+'menu/',item:['meal','自家製ハム＆チェダーチーズのスコーンサンドランチ（店内）',900,'軽食',[{days:[0,1,4,5,6],opens:660,closes:840}]],
    note:'公式の通常税込。サンド・サラダ・自家製ヨーグルト付き。ドリンクは別料金。夜の提供は確認していない。'
  }
];

export const shops216=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'&&!route[0].startsWith('kyotoBus')?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices216=Object.fromEntries(rows.map(({id,menu,item,note})=>{const p=confirmed(menu,note,[item],checked);if(!item[4])p.items[0].serviceUnknown=true;return [id,p];}));
export const transit216=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);