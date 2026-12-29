import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-29', area='foodarea-arashiyama-town', oz='food-ozuru-arashiyama', iw='food-iwawo-arashiyama';
const ozSite='https://ozuru.gorp.jp/', ozMenu='https://tabelog.com/kyoto/A2601/A260403/26014273/dtlmenu/', ozPin='https://tabelog.com/kyoto/A2601/A260403/26014273/dtlmap/';
const iwSite='https://www.kyoto-iwawo.co.jp/company/', iwMenu='https://www.kyoto-iwawo.co.jp/menu/noodles/', iwPin='https://tabelog.com/kyoto/A2601/A260403/26005371/dtlmap/';
const guide='https://ja.kyoto.travel/tourism/single01.php?category_id=4&tourism_id=2915';
const base={area,category:'食事',located:checked,position:'店舗住所と照合した地図上の店の代表点'};
export const shops210=[
 {...base,id:oz,name:'自家製麺 嵐山うどん おづる',type:'うどん',foodType:['うどん'],address:'京都市右京区嵯峨天龍寺芒ノ馬場町22-4',lat:35.01746243702973,lng:135.6765840793848,source:ozSite,positionSource:ozPin,access:'嵐電嵐山本線 嵐山駅から徒歩約3分。',accessSource:ozMenu,walk:3,hours:'通常10:30〜19:30（L.O.19:00）。12/31は16:00ラストオーダー。'},
 {...base,id:iw,name:'そば処 いわを',type:'そば',foodType:['そば'],address:'京都市右京区嵯峨天龍寺造路町19',lat:35.01567899783648,lng:135.6773041405281,source:iwSite,positionSource:iwPin,access:'嵐電嵐山本線 嵐山駅から徒歩約1分。',accessSource:guide,walk:1,hours:'通常11:00〜15:00（京都市観光案内）。水曜休、祝日の場合は営業。臨時変更は店公式で確認。'}
];
export const prices210={
 [oz]:confirmed(ozMenu,'店が2026年7月に更新した税込表の通常店内単品。温泉卵付きのとろたま1,000円や、きつね950円は別。年末短縮を含めて費用検索の掲載時間は16:00まで。',[['meal','とろろうどん（店内）',850,'うどん',[{days:[0,1,2,3,4,5,6],opens:630,closes:960}]]],checked),
 [iw]:confirmed(iwMenu,'店の通常盛の税込。大盛1,400円、天ぷらやセットは別。中学生以上は1人につき麺類または丼物を注文。通常営業日だけを検索時間に設定。',[['meal','二八ざるそば（並・店内）',1000,'そば',[{days:[0,1,2,4,5,6],opens:660,closes:900}]]],checked)
};
export const transit210=[['randenMain','嵐山',oz,3,ozMenu],['randenMain','嵐山',iw,1,guide]];
