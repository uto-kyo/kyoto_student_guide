import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const scope='2026-12-29';
const suga='food-sugakiya-ryukoku';
const sugaMap='https://tabelog.com/kyoto/A2601/A260601/26042905/dtlmap/';
const access='https://www.ryukoku.ac.jp/about/campus_traffic/traffic/t_fukakusa.html';
export const shops206=[
 {id:suga,area:'foodarea-fukakusa',name:'スガキヤ 龍谷大学店',category:'食事',type:'ラーメン',foodType:['ラーメン'],lat:34.96291775789822,lng:135.76593711993306,located:scope,address:'京都市伏見区深草塚本町67 龍谷大学深草キャンパス12号館（聞思館）2F',source:'https://www.sugakico.co.jp/area/%E9%BE%8D%E5%A4%A7%E5%AD%A6%E5%BA%97/',positionSource:sugaMap,position:'キャンパス内の当該建物の代表点。売場は2階。',access:'京阪本線 龍谷大前深草駅。駅から大学へ約3分（大学公式、売場までは別）。',accessSource:access,walk:null,hours:'平日11:00〜16:00（L.O.15:30）、土日祝休。学外者も利用例あり。学生の昼休みは混雑、大学の入構規制・食堂カレンダーを優先。12/29〜1/6の冬期休業、1/14–15・1/28–31および2〜3月の春期休業も休店。'}
];
const sugaPrice=confirmed('https://www.sugakico.co.jp/menu/university/','龍谷大学店を対象に明記した公式大学店メニュー画像。一般の支店や学割券の額ではない。大学の営業表を優先。',[['meal','ラーメン（大学店・通常店内単品）',430,'ラーメン',[{days:[1,2,3,4,5],opens:660,closes:930}]]],scope);
sugaPrice.basis='龍谷大学店を対象とする公式大学店税込メニュー';
sugaPrice.items[0].serviceException={from:'2026-12-29',through:'2027-01-06',reason:'龍谷大学厚生施設の冬期一斉休業'};
export const prices206={[suga]:sugaPrice};
export const transit206=[['keihanMain','龍谷大前深草',suga,null,access]];
