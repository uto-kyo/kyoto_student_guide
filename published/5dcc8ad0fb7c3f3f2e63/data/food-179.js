import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28',source="https://page.line.me/581izaiq?openerKey=profileRecommend&openerPlatform=liff",id='food-sakuraya-enmachi';
export const shops179=[{
 id,area:'nijo',name:'櫻家（円町）',category:'食事',type:'ラーメン',foodType:['ラーメン'],lat:35.02224040784829,lng:135.72747857055919,
 located:checked,address:'京都市中京区西ノ京御輿岡町21-1 メゾンドリメール1F',source,
 hours:'通常11:30〜15:30／17:00〜21:00。12/31は昼営業のみ、1/1〜1/3休、1/4から営業。臨休は公式LINEで確認。',
 closure:{from:'2027-01-01',through:'2027-01-03',label:'年始の休業（公式LINE）',source},
 position:'店舗住所と照合した地図上の店の代表点。入口実測ではありません。',positionSource:'https://tabelog.com/kyoto/A2601/A260203/26037065/dtlmap/',
 access:'JR嵯峨野線 円町駅。掲載約539m（徒歩分数は未確認）。',walk:null
}];
const food=confirmed(source,'公式LINE掲載の店内税込。食券の塩豚骨ラーメン単品。学生ライスは特典一覧に別掲載。大晦日は夜に提供しません。', [['meal','塩豚骨ラーメン',980,'ラーメン']],checked);
food.items[0].serviceUnknown=true;
export const prices179={[id]:{...food,basis:'店舗公式LINE掲載の通常税込価格'}};
export const transit179=[['jrSagano','円町',id,null,'https://tabelog.com/kyoto/A2601/A260203/26037065/dtlmap/','駅から掲載約539m・徒歩分数未確認']];
