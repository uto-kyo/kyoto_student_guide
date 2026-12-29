import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const minagawa='https://soba-minagawa-shirakawa.com/';

export const shops22=[
  {id:'food-minagawa-kitashirakawa',area:'chayama',category:'食事',name:'手打そば処 みな川 京・北白川',type:'そば',foodType:['そば'],
    lat:35.03476181,lng:135.79194098,located:checked,positionSource:'https://map.yahoo.co.jp/v3/place/UB0UAXdFMkU',
    position:'公式の住所と一致した店舗地図ピン。',
    address:'京都市左京区北白川山田町67-18',access:'市バス5号 上終町・瓜生山学園 京都芸術大学前。叡山電鉄 茶山・京都芸術大学駅から徒歩約10分（店舗公式）。',
    hours:'昼11:30〜14:30（L.O.14:00）、夜17:00〜20:30（L.O.20:00）。月曜夜・火曜休。',source:minagawa,walk:null}
];

export const prices22={
  'food-minagawa-kitashirakawa':confirmed(minagawa+'menu/',
    '北白川店の税込単品。昼膳は別メニューで1500円から。そば単品の提供時間帯や年末年始は公式を確認。',
    [['seiro','せいろ（単品）',1100,'そば'],['kake','かけ蕎麦（単品）',1100,'そば']],checked)
};