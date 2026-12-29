import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const dinner={days:[1,2,3,4,5],opens:1020,closes:1320};
const weekend={days:[0,6],opens:960,closes:1320};
const lunch={days:[0,6],opens:690,closes:870};
const rows=[
  {
    id:'food-sakai-rakusai',area:'foodarea-rakusai-kutsukake',name:'炭火焼肉屋さかい 京都洛西店',
    address:'京都市西京区大枝中山町7-45',lat:34.97037405,lng:135.67592981,
    source:'https://ys-holdings.co.jp/shop/14511/',store:'https://www.hotpepper.jp/strJ000024051/',
    service:29,stop:'国道中山',minutes:null,accessSource:'https://map.yahoo.co.jp/v3/place/KHKH6bbXcaQ',
    access:'京都外大前から市バス29号系統で国道中山下車。徒歩約2分は京阪京都交通の同名停留所からの目安。市バスからの徒歩分数は未確認。',
    hours:'平日17:00〜22:30、土日祝11:30〜15:00・16:00〜22:30。各L.O.は閉店30分前。店内禁煙。12/29〜1/3は土日祝の時間帯。ただし12/31は20:00閉店、元日休業。',
    type:'焼肉',updated:'2026/10/06',windows:[lunch,dinner,weekend]
  },
  {
    id:'food-sakai-yokoji',area:'foodarea-yokoji',name:'炭火焼肉屋さかい 京都伏見横大路店',
    address:'京都市伏見区横大路芝生33-1',lat:34.92781106,lng:135.74448637,
    source:'https://ys-holdings.co.jp/shop/14494/',store:'https://www.hotpepper.jp/strJ000021486/',
    service:81,stop:'横大路車庫前',minutes:3,accessSource:'https://www.ekiten.jp/shop_1538808/access/',
    access:'塩小路高倉・京都市立芸術大学前から市バス81号系統の横大路車庫行きで横大路車庫前下車、徒歩約3分。',
    hours:'毎日11:30〜15:00、平日17:00〜22:30、土日祝16:00〜22:30。各L.O.は閉店30分前。店内禁煙。12/29〜1/3は土日祝の時間帯。ただし12/31は20:00閉店、元日休業。年末年始・GW・お盆はランチメニュー休止。',
    type:'焼肉',updated:'2026/10/26',windows:[{...lunch,days:[0,1,2,3,4,5,6]},dinner,weekend]
  },
  {
    id:'food-tsukihanato-umezu',area:'foodarea-umezu',name:'月花と、、、',
    address:'京都市右京区梅津南上田町14-1',lat:35.00347636,lng:135.70508776,
    store:'https://www.hotpepper.jp/strJ003850399/',service:3,stop:'梅津段町',minutes:2,
    access:'京都外大前から市バス3号系統で梅津段町下車、徒歩約2分。',
    hours:'火〜日17:00〜翌0:00（L.O.23:00）、月曜定休。全席禁煙。年末年始の営業は未確認。',
    type:'お好み焼き',updated:'2024/10/24',windows:[{days:[0,2,3,4,5,6],opens:1020,closes:1380}]
  }
];

export const shops212=rows.map(({store,service,stop,minutes,updated,windows,...shop})=>{
  const {type}=shop;
  return {...shop,source:shop.source??store,accessSource:shop.accessSource??store,
    category:'食事',type,foodType:[type],located:checked,walk:null,
    positionSource:store,position:'店舗別掲載地図の代表点。入口の実測ではありません。',
    ...(type==='焼肉'?{closure:{from:'2027-01-01',through:'2027-01-01',label:shop.name+'の元日休業',source:shop.source}}:{})};
});
export const prices212=Object.fromEntries(rows.map(({id,store,type,updated,windows})=>{
  const meal=type==='焼肉'?['カルビとライス中（店内・注文例）',803+385,'焼肉']:['豚玉（店内・単品）',858,'お好み焼き'];
  const note=type==='焼肉'?'カルビ1人前803円とライス中385円を別々に注文した例。ランチ定食とは別。祝日・年末年始は営業時間と提供内容を要確認。':'通常のお好み焼き1枚。追加具材は別料金。掲載から期間があり、来店前に最新額を要確認。';
  return [id,confirmed(store+'food/',updated+'更新の店舗掲載メニュー。店内通常税込、クーポン・持ち帰りは対象外。'+note,
    [['meal',...meal,windows]],checked)];
}));
export const transit212=rows.map(({id,service,stop,minutes,accessSource,store})=>[service,stop,id,minutes,accessSource??store]);
