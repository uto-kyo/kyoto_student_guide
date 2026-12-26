import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

// 田中関田町。店公式の店内ランチ欄で照合。10月の値引き、予約クーポンは適用しない。
const checked='2026-12-26';
const source='https://kirankiran.owst.jp/';
const id='food-kiran-demachi';
export const shops13=[{
  id,area:'demachi',category:'食事',name:'キラン 出町柳店',type:'インド・ネパール料理',foodType:['カレー'],
  address:'京都市左京区田中関田町26-20',source,
  // 店舗案内の地図指定点 35.028298,135.7751576 を含む建物の代表点。
  lat:35.0283056,lng:135.77516245,osmId:'w569802111',located:checked,walk:null,
  access:'京阪 出町柳駅2番出口から徒歩約5分（店舗案内）。',
  accessSource:'https://www.keihan.co.jp/traffic/station/180/info.html',
  hours:'月〜日 11:00〜23:00。店内ランチは11:00〜15:00。定休日なし。'
}];
const lunch=[{days:[1,2,3,4,5,6,0],opens:660,closes:900}];
const offer=confirmed(source,
  '店内ランチ 11:00〜15:00。カレーライスはサラダ・チキンティッカ・ドリンク付き。学生向けのナンのセットは別商品。期間割引やクーポンは含めていません。店公式の価格改定日は不明です。',
  [['rice','カレーライス',790,'カレー',lunch],
   ['set-a','Aランチ',890,'カレー',lunch],
   ['set-b','Bランチ',990,'カレー',lunch]],checked);
offer.items.push({key:'student',unit:'学生ランチ',regular:null,student:790,surcharge:0,
  genre:'カレー',service:lunch,eligibility:'学生限定。カレー・ナン・サラダ・ドリンク付き。対象学年・学生証の要否は未確認。'});
export const prices13={[id]:{...offer,perks:['学割'],benefitSource:source,
  menuRecord:{asOf:'2023-09-20',source:'https://www.hotpepper.jp/strJ003411459/lunch/'}}};
