import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-29';
const ever='food-everest-shijo';
const udon='food-everyday-shinhorikawa';
const everMap='https://tabelog.com/kyoto/A2601/A260201/26035271/dtlmap/';
const everAccess='https://tabelog.com/kyoto/A2601/A260201/26035271/';
const bus='https://www2.city.kyoto.lg.jp/kotsu/busdia/keitou/kto/S0030.htm';
const udonShop='https://everyday-kyoto.com/store/';
const allDays=[0,1,2,3,4,5,6];
export const shops208=[
 {id:ever,area:'shijo',name:'エベレストカフェ 四条店',category:'食事',type:'カレー',foodType:['カレー'],lat:35.002721127869535,lng:135.75528348034257,located:checked,address:'京都市下京区妙伝寺町720',source:'https://www.hotpepper.jp/strJ003559905/',positionSource:everMap,position:'店舗住所と照合した地図上の店の代表点',access:'阪急京都本線 烏丸駅から徒歩約5分（店提供）、地下鉄烏丸線四条駅から約6分。',accessSource:everAccess,walk:5,hours:'通常11:00〜15:00（L.O.14:30）／17:00〜23:00（L.O.22:30）。年末年始の変更は店舗案内。'},
 {id:udon,area:'foodarea-tambabashi',name:'讃岐うどん エブリデイ 新堀川本店',category:'食事',type:'うどん',foodType:['うどん'],lat:34.94498518790496,lng:135.7513745197621,located:checked,address:'京都市伏見区竹田松林町57番地',source:udonShop,positionSource:'https://tabelog.com/kyoto/A2601/A260601/26040370/dtlmap/',position:'店舗住所と照合した地図上の店の代表点',access:'市バス南3号系統 パルスプラザ前。徒歩分数は未確認。',accessSource:bus,walk:null,hours:'平日11:00〜15:00、土日祝10:00〜15:00。不定休。12/31〜1/3と1/6休み、年始は公式案内を確認。'}
];
const everPrice=confirmed('https://www.hotpepper.jp/strJ003559905/lunch/','四条店が掲載する昼の詳細表の税込。日替わりカレー・ナン・サラダ・ドリンク。別記の700円〜案内、子供用、クーポン、他支店とは別。',[['meal','日替りセット（通常・店内ランチ）',770,'カレー',[{days:allDays,opens:660,closes:870}]]],checked);
const udonPrice=confirmed('https://everyday-kyoto.com/menu/','新堀川本店公式メニューの店内通常並と2026年12月の同店実食980円税込が一致。かけ並630円は公式表示の税の記載がないため試算には採用しない。持ち帰り容器代は別。',[['meal','とり天カレーうどん 並（通常・店内）',980,'うどん',[{days:[1,2,3,4,5],opens:660,closes:900},{days:[0,6],opens:600,closes:900}]]],checked);
udonPrice.basis='店舗公式価格と2026年12月の同店実食税込を照合';
udonPrice.items[0].serviceException={from:'2026-12-31',through:'2027-01-03',reason:'公式の年末年始休業期間'};
export const prices208={[ever]:everPrice,[udon]:udonPrice};
export const transit208=[['hankyu','烏丸',ever,5,everAccess],['kyotoBusSouth3','パルスプラザ前',udon,null,bus]];
