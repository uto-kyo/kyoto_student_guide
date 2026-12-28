import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const f='food-sancho-fushimi';
const k='food-sancho-kawaramachi';
const fMap='https://tabelog.com/kyoto/A2601/A260601/26001212/dtlmap/';
const kMap='https://tabelog.com/kyoto/A2602/A260201/26001323/dtlmap/';
const fAccess='https://www.hotpepper.jp/strJ000438938/map/';
const kAccess='https://r.gnavi.co.jp/k096700/map/';
const weekdayLunch=[{days:[1,2,4,5],opens:690,closes:840}];
export const shops207=[
 {id:f,area:'foodarea-momoyama',name:'サラダの店 サンチョ 伏見店',category:'食事',type:'洋食',foodType:['洋食','定食'],lat:34.93163889791743,lng:135.76389923961852,located:checked,address:'京都市伏見区魚屋町573',source:'https://sancho.co.jp/store/fushimi/',positionSource:fMap,position:'店舗別地図の代表点。同番地の中華屋がっつとは別店舗。',access:'京阪本線 伏見桃山駅西口から徒歩3分（店舗案内）。',accessSource:fAccess,walk:3,hours:'通常11:30〜22:00（L.O.21:00）。水曜定休、月2回連休あり、年末年始は公式案内で確認。'},
 {id:k,area:'shijo',name:'サラダの店 サンチョ 河原町本店',category:'食事',type:'洋食',foodType:['洋食','定食'],lat:35.00436626787273,lng:135.76860461034983,located:checked,address:'京都市中京区裏寺町通四条上ル中之町572',source:'https://sancho.co.jp/store/kawaramachi/',positionSource:kMap,position:'店舗住所と照合した地図上の店の代表点',access:'阪急京都本線 京都河原町駅から徒歩3分（店舗案内）。',accessSource:kAccess,walk:3,hours:'水曜定休、月2回連休あり。年末年始・臨時休業は公式案内で確認。'}
];
export const prices207={
 [f]:confirmed('https://sancho.co.jp/store/fushimi/lunch/','伏見店公式、平日11:30〜14:00の普通の店内昼食・税込。土日祝の別ランチや飲み物、持ち帰りは含まない。予約時は日替わりランチ不可。',[['meal','日替わりランチ（平日、予約なし）',1080,'洋食',weekdayLunch]],checked),
 [k]:confirmed('https://sancho.co.jp/store/kawaramachi/lunch/','河原町本店公式、平日11:30〜15:30の店内税込。別店舗の伏見店の価格、土日祝メニュー、ドリンク追加は別。',[['meal','オムコロランチ（平日）',1200,'洋食',[{days:[1,2,4,5],opens:690,closes:930}]]],checked)
};
export const transit207=[['keihanMain','伏見桃山',f,3,fAccess],['hankyu','京都河原町',k,3,kAccess]];
