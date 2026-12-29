import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const hideLunch=[{days:[1,2,3,4,5,6],opens:660,closes:810}];
const shopRows=[
  {
    id:'food-hide-hanare-oike',area:'oike',name:'豚しゃぶ英 京都離れ店',type:'定食',
    address:'京都市中京区役行者町367 Jりんとうビル1F',lat:35.0093274,lng:135.7577979,
    source:'https://shabushabu-hide.com/store_list/kyoto-hanare/',walk:3,line:'karasuma',stop:'烏丸御池',
    hours:'月〜土11:00〜14:00（L.O.13:30）。日曜は通常ランチなし。客席禁煙、喫煙専用室あり。年末年始の昼営業は未確認。',
    access:'地下鉄烏丸線・東西線 烏丸御池駅4番出口から徒歩約3分。',
    menu:'https://shabushabu-hide.com/store_list/kyoto-hanare/menu/',
    items:[['tendon','天丼かけそば定食（昼）',1000,'定食',hideLunch],
      ['meal','ざるそば（店内・ランチ）',700,'そば',hideLunch],
      ['shabu','特選しゃぶしゃぶ定食（昼）',1500,'定食',hideLunch]],
    note:'京都離れ店の公式昼メニューで一番人気の天丼かけそば定食。ざるそばは単品注文可、0.5玉の大盛り無料。夜の鍋料理や本店は別。'
  },
  {
    id:'food-ganga-tambabashi',area:'foodarea-tambabashi',name:'Ganga 丹波橋店（ガンガ）',type:'カレー',
    address:'京都市伏見区両替町10-223 2F',lat:34.939756481526,lng:135.76434373856,
    source:'https://www.hotpepper.jp/strJ004422051/',positionSource:'https://yuru-to.net/gourmet.php?hid=4422051',
    accessSource:'https://www.hotpepper.jp/strJ004422051/map/',walk:3,line:'keihanMain',stop:'丹波橋',
    hours:'通常の昼営業は11:00〜15:00。掲載の780円ランチは日曜・祝日を除く11:00〜14:30。全席禁煙。年末年始の当該メニュー提供は未確認。',
    access:'京阪本線 丹波橋駅から徒歩約3分。',
    menu:'https://www.hotpepper.jp/strJ004422051/lunch/',
    items:[['meal','日替りカレーランチ（店内・日祝除く）',780,'カレー',[{days:[1,2,3,4,5,6],opens:660,closes:870}]]],
    exception:{from:'2027-01-01',through:'2027-01-01',reason:'祝日は日替りランチの提供対象外',source:'https://www.hotpepper.jp/strJ004422051/lunch/'},
    note:'丹波橋店の2025年8月更新の店別現行メニューと店舗掲載食べログで税込額が一致。ナンまたはライス、サラダ、ソフトドリンク付き。旧タンドリマハルと同じ店舗、他府県店・お子様セットとは別。'
  },
  {
    id:'food-hayashi-roastery-higashino',area:'higashino',name:'HAYASHI COFFEE ROASTERY（山科）',type:'パン',
    address:'京都市山科区東野舞台町12-1',lat:34.9765861,lng:135.8035672,
    source:'https://www.hayashishoten.co.jp/',walk:12,line:'tozai',stop:'東野',
    hours:'通常火〜土8:30〜17:00、日曜・月曜・祝日休。全席禁煙（店舗掲載）。サンドの提供帯・年末年始は来店前に店舗案内を確認。',
    access:'地下鉄東西線 東野駅5番出口から徒歩約12分。',
    menu:'https://www.hayashishoten.co.jp/cafe.html',
    items:[['meal','キーマカレーとチーズのホットサンド（店内・通常サイズ）',600,'パン']],
    unknown:true,
    note:'公式カフェメニューの通常税込。ハーフ、飲み物、ランチプレート、配達とは別。15時以降の欄と時間帯を問わない旨の併記があるため注文時間の絞り込みには使いません。'
  },
  {
    id:'food-dining-you-kameyacho',area:'maru',name:'Dining room YOU',type:'うどん',
    address:'京都市上京区亀屋町152 御所西ロイヤルプラザ102',lat:35.022652894265505,lng:135.75322702547174,
    source:'https://dining-room-you-kyoto.owst.jp/',walk:15,line:'karasuma',stop:'丸太町',
    hours:'通常火〜日17:30〜23:00（料理L.O.22:00）、月曜休。店内禁煙（屋外に灰皿）。年末年始は未確認。',
    access:'地下鉄烏丸線 丸太町駅2番出口から徒歩約15分。市バス堀川下長者町も利用可（店舗公式LINE案内）。',
    menu:'https://dining-room-you-kyoto.owst.jp/menu',
    items:[['meal','明太子キムチうどん（店内・単品）',720,'うどん',[{days:[0,2,3,4,5,6],opens:1050,closes:1320}]]],
    note:'店公式のお食事欄の通常税込。夜の一食。小鉢やコースとは別。店舗情報の料金備考に別料金の記載なし。'
  },
];
export const shops213=shopRows.map(({line,stop,menu,items,note,unknown,exception,...p})=>({
  category:'食事',...p,foodType:[...new Set(items.map(i=>i[3]))],located:checked,
  positionSource:p.positionSource??p.source,accessSource:p.accessSource??p.source,
  position:'店舗別の掲載地図に示された代表点。入口の実測ではありません。',
}));
export const prices213=Object.fromEntries(shopRows.map(({id,menu,note,items,unknown,exception})=>{
  const p=confirmed(menu,note,items,checked);
  if(unknown)p.items[0].serviceUnknown=true;
  if(exception)p.items[0].serviceException=exception;
  return [id,p];
}));
export const transit213=shopRows.map(p=>[p.line,p.stop,p.id,p.walk,p.accessSource??p.source]);
