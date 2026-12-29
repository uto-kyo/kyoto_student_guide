import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-27';
const notice='臨時休業・年末年始の営業は未確認。';
const town=(lat,lng,positionSource)=>({
  area:'matsu',category:'食事',lat,lng,walk:null,areaOnly:true,located:checked,
  position:'町域の中心（店の位置ではありません）',positionSource
});
const abr=name=>encodeURI('https://qchizu.jp/data/addresses/pages/京都府/京都市左京区/'+name+'/');
export const shops17=[
  {...town(35.062126,135.792204,abr('上高野車地町')),
    id:'food-purukogi',name:'焼肉レストラン プルコギ',pinName:'プルコギ',type:'焼肉定食',foodType:['焼肉','定食'],
    address:'京都市左京区上高野車地町128 佳北マンション',source:'https://purukogi.owst.jp/',
    access:'叡山電鉄 叡山本線・鞍馬線 宝ケ池駅から徒歩約5分。地下鉄烏丸線 国際会館駅5番出口から徒歩約12分。',
    opening:[{days:[2,3,4,5,6,0],opens:690,closes:1350}],
    hours:'通常 火〜日 11:30〜23:00（料理L.O.22:30）。月曜定休。'+notice},
  {...town(35.051968,135.796909,abr('修学院茶屋ノ前町')),
    id:'food-roku',name:'山道具とごはん 麓',pinName:'麓',type:'季節のごはん',foodType:['定食'],
    address:'京都市左京区修学院茶屋ノ前町15-25',source:'https://rokukyoto.net/index.html',
    access:'京都市バス5号系統 修学院道・修学院離宮道から各徒歩約8分。叡山電鉄 叡山本線 修学院駅から徒歩約10分。',
    hours:'通常 11:30〜18:00（L.O.17:30）。火・水定休。行事や弁当配達で変更あり。公式カレンダー要確認。'+notice},
  {...town(35.064279,135.781915,'https://geoshape.ex.nii.ac.jp/ka/resource/26/26103001322.html'),
    area:'kokusaikaikan',id:'food-dorf',name:'コーヒーレストラン ドルフ',pinName:'ドルフ',type:'洋食',foodType:['洋食'],
    address:'京都市左京区岩倉東五田町4',source:'https://dorf-web.net/coffeerestaurantdorf/',
    access:'地下鉄烏丸線 国際会館駅から。徒歩分数は公式未確認。',
    hours:'通常 8:30〜20:00（L.O.19:00）。水曜定休・変更あり。'+notice}
];

export const prices17={
  'food-purukogi':{...confirmed('https://purukogi.owst.jp/foods',
    '店内の焼肉定食。提供曜日・時間とランチでの取り扱いは未確認。学割未確認。',
    // 3品とも「焼肉」「定食」の両方に該当するため、商品別のジャンル制限は付けない。
    [['nakaochi','中落ちカルビ定食',1300],['karubi','カルビ定食',1520],['yakiniku','焼肉定食',1680]],'2026-12-29'),
    priceCaption:'店内定食',basis:'公式税込価格・資料の改定日未確認'},
  'food-roku':{price:null,regular:null,surcharge:null,perks:[],unit:'季節のごはん',checked,basis:'店舗公式・価格未確認',
    conditions:'旬のおかず、ごはん、味噌汁。献立は当日の黒板で確認。弁当は要相談。価格・提供時刻・学割未確認。'},
  'food-dorf':{...confirmed('https://dorf-web.net/coffeerestaurantdorf/',
    '通常 月・火・木〜土 11:00〜14:00（日祝除く）。サラダ・ドリンク付き。一般価格。学割未確認。',
    [['doria','ドリアランチセット',1400,'洋食',[{days:[1,2,4,5,6],opens:660,closes:840}]]],checked),
    priceCaption:'店舗公式'}
};
