import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const id='food-sole-cafe-murasakino', checked='2026-12-29', menu='https://www.solecafe.jp/', closure='https://www.solecafe.jp/info/temporaryclosed', positionSource='https://tabelog.com/kyoto/A2601/A260503/26000394/dtlmap/', stop='https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu026.htm';
export const shops209=[{id,area:'kita',name:'SOLE CAFE（ソーレ カフェ）',category:'食事',type:'洋食',foodType:['洋食'],address:'京都市北区紫野東蓮台野町10-16',lat:35.045524637031754,lng:135.73887897962464,located:checked,source:menu,positionSource,position:'店舗住所と照合した地図上の店の代表点',access:'市バス「佛教大学前」。店舗への徒歩分数は未確認。',accessSource:stop,walk:null,hours:'通常は月・水・金11:30〜14:00（L.O.13:30）、祝日休み。カフェのランチ営業は12/24〜1/12休み。',hoursSource:closure}];
const lunch=confirmed(menu,'店内通常パスタ＋サラダ＋600円までの対象ドリンク。差額の出るドリンクは別。月・水・金の昼、祝日休み。年末年始のランチ休業は店舗公式告知を参照。',[['meal','パスタランチ（通常盛、税込）',990,'洋食',[{days:[1,3,5],opens:690,closes:810}]]],checked);
lunch.items[0].serviceException={from:'2026-12-24',through:'2027-01-12',reason:'店舗公式の年末年始ランチ休業'};
export const prices209={[id]:lunch};
export const transit209=[[1,'佛教大学前',id,null,stop]];
