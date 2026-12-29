import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const nakanaka='https://nakanaka-ichijoji.owst.jp/';
const dinner=[{days:[0,2,3,4,5,6],opens:1020,closes:1440}];

export const shops21=[
  {id:'food-nakanaka-ichijoji',area:'chayama',category:'食事',name:'お好み焼き・鉄板焼 なかなか 一乗寺店',type:'お好み焼き',foodType:['お好み焼き'],
    lat:35.0403389,lng:135.7858325,located:checked,positionSource:nakanaka+'map',
    position:'一乗寺店の公式アクセス地図に指定された店舗ピン。',
    address:'京都市左京区一乗寺河原田町48-3',access:'叡山電鉄 茶山・京都芸術大学駅から徒歩約6分（店舗公式）。',
    hours:'火〜日17:00〜翌1:00（L.O.翌0:00）。祝日の営業は公式を確認。',source:nakanaka,walk:null}
];

export const prices21={
  'food-nakanaka-ichijoji':confirmed(nakanaka+'foods',
    '一乗寺店の店内メニューに明記された税込単品価格。夜営業。持ち帰り・追加注文・コースの価格とは別。店休日・祝日は公式を確認。',
    [['butatama','豚玉（店内）',792,'お好み焼き',dinner],['ikatama','イカ玉（店内）',836,'お好み焼き',dinner]],checked)
};
