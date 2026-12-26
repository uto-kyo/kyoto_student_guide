import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

// 町域の中心。店の建物や入口の座標として使わない。
const checked='2026-12-26';
const areaPoint=(code,lat,lng)=>({
  lat,lng,areaOnly:true,position:'町域の中心（店の位置ではありません）',
  positionSource:'https://geoshape.ex.nii.ac.jp/ka/resource/26/'+code+'.html'
});
const base={area:'demachi',category:'食事',located:checked,walk:null};
const meien='https://meienn.owst.jp/';
const kyoya='https://www.hotpepper.jp/strJ003672077/';
export const shops12=[
  {...base,id:'food-meien',name:'茗宴',address:'京都市左京区北白川久保田町60-21',
    source:meien,...areaPoint('26103012009',35.028861,135.789798),
    type:'中華',foodType:['中華','定食'],access:'市バス「銀閣寺道」から徒歩約3分（店舗案内）。',
    hours:'月〜日 11:00〜14:30、17:00〜22:30。料理の注文は14:00・22:00まで。'},
  {...base,id:'food-kyoya',name:'お食事処 京焚',address:'京都市左京区北白川東久保田町80',
    source:kyoya,...areaPoint('26103012010',35.028802,135.792236),
    type:'うどん',foodType:['うどん'],access:'「銀閣寺道」から徒歩約2分（店舗案内）。',
    hours:'水〜日 11:00〜20:00、月火休。料理の注文締切は資料により19:00または19:30。'}
];
const daily=[0,1,2,3,4,5,6];
const hours=[{days:[3,4,5,6,0],opens:660,closes:1140}];
const chinese=confirmed(meien+'menu',
  '炒飯は通常メニューの税込価格。昼の提供は未確認のため、曜日・時刻を指定すると試算対象外です。白身魚定食は昼・夜とも注文可。',
  [['garlic','ガーリックチャーハン',680,'中華'],['kimchi','キムチチャーハン',780,'中華'],
   ['fish','お茶風味白身魚定食',1080,'定食',[{days:daily,opens:660,closes:840},{days:daily,opens:1020,closes:1320}]]],checked);
for(const item of chinese.items)if(!item.service)item.serviceUnknown=true;
export const prices12={
  'food-meien':{...chinese,menuRecord:{source:'https://www.hotpepper.jp/strJ004576358/food/',asOf:'2026-04-20'}},
  'food-kyoya':{...confirmed('https://kyoya-kyoto.owst.jp/foods',
    '通常のうどん一人前。セットの小うどんや大盛りは含みません。注文締切の記載が異なるため19:00以降は試算対象外です。',
    [['kake','かけうどん',910,'うどん',hours],['zaru','ざるうどん',960,'うどん',hours]],checked),
    menuRecord:{source:kyoya+'food/',asOf:'2026-07-27'}}
};
