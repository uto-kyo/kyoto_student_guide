import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

// 照合日はメニューの改定日ではない。町域中心には建物IDを付けない。
const checked='2026-12-27';
const base={category:'食事',located:checked,walk:null};
const town=(code,lat,lng)=>({
  lat,lng,areaOnly:true,position:'町域の中心（店の位置ではありません）',
  positionSource:'https://geoshape.ex.nii.ac.jp/ka/resource/26/'+code+'.html'
});
const hamac='https://hamac-de-paradis-kanbaikan.jp/';
const gonzo='https://gonzo-kyoto.com/';
const earth='https://earth-cafe.net/';
const rinya='https://rinya-hyakumanbenten.owst.jp/';
export const shops14=[
  {...base,id:'food-kanbaikan',area:'ima',name:'アマーク・ド・パラディ 寒梅館',
    address:'京都市上京区御所八幡町103 同志社大学寒梅館1階',source:hamac+'shop/',
    type:'カフェレストラン',foodType:['洋食'],...town('26102010015',35.031028,135.759361),
    access:'地下鉄烏丸線 今出川駅から徒歩約1分（店舗案内）。',
    hours:'平日ランチ 11:00〜15:30注文締切。土曜は別メニュー。日祝は原則休業。貸切や食材の都合で変更あり。'},
  {...base,id:'food-gonzo',area:'demachi',name:'下鴨ごん蔵',
    address:'京都市上京区青龍町229-3',source:gonzo+'info/',
    type:'自家製うどん',foodType:['うどん'],...town('26102011028',35.030555,135.770119),
    access:'出町柳駅から徒歩約6分（店舗案内）。',
    hours:'昼は月・水〜日 11:30〜15:00。火曜定休。木〜日は夜営業もあり。'},
  {...base,id:'food-earth-kita',area:'kita',name:'EARTH CAFE 北大路本店',
    address:'京都市北区小山下内河原町50',source:earth,
    type:'アースカフェ・インド料理',foodType:['カレー'],...town('26101012008',35.044875,135.760887),
    access:'地下鉄烏丸線 北大路駅から徒歩約3分（店舗案内）。',
    hours:'11:00〜15:00、17:00〜22:30。不定休。'},
  {...base,id:'food-rinya',area:'demachi',name:'凜屋 百万遍店',
    address:'京都市左京区田中門前町72 いのはらビル1階',source:rinya,
    // 店の地図指定点 35.0292415,135.77963 を含む建物の代表点。
    type:'生パスタ',foodType:['洋食'],osmId:'w413832733',lat:35.02924045,lng:135.7796394,
    access:'出町柳駅から徒歩約8分（店舗案内）。',
    hours:'昼 11:30〜15:30（料理注文は15:00まで）。不定休。店の休業案内は12/27・12/31〜1/2・1/10（年の明記なし）。'}
];
const noodles=[{days:[1,3,4,5,6,0],opens:690,closes:900}];
const pasta=confirmed(rinya,
  '単品の通常価格です。ランチセットとは別で、単品を注文できる曜日・時間は未確認。日時指定時は試算対象外です。',
  [['garlic','ゴロゴロにんにくのペペロンチーノ',1100,'洋食'],
   ['lemon','博多明太子とレモンのシンプルパスタ',1100,'洋食']],checked);
for(const item of pasta.items)item.serviceUnknown=true;
export const prices14={
  'food-kanbaikan':{...confirmed(hamac+'restaurant/lunch_w.pdf',
    '寒梅館は一般の方も利用可。平日メニューのうち税込800円のセットが対象です。内容は店内黒板で、祝日・大学行事日の営業は大学の案内でご確認ください。',
    [['lunch','平日ランチセット',800,'洋食',[{days:[1,2,3,4,5],opens:660,closes:930}]]],checked),
    facilitySource:'https://www.doshisha.ac.jp/information/kambai/index.html',
    closure:{from:'2026-12-25',through:'2027-01-06',
      source:'https://www.doshisha.ac.jp/files/kosei/page/cafeteriaopeninghours_imadegawa_2026autumn3.pdf'}},
  'food-gonzo':confirmed(gonzo+'lunch/',
    '昼のメインのうどん一人前。ご飯などのセット追加料金は含みません。昼の注文締切は未確認です。',
    [['age','京きざみ揚げうどん',950,'うどん',noodles],['egg','特製玉子とじうどん',950,'うどん',noodles]],checked),
  'food-earth-kita':{unit:'Aランチセット',basis:'公式共通メニュー・税込',checked,
    conditions:'カレー・ナン・小ライス・サラダ・ドリンク。北大路本店での価格・提供曜日と時間は未確認です。',
    reference:{amount:869,genre:'カレー',source:earth},price:null,regular:null,surcharge:null,perks:[]},
  'food-rinya':pasta
};
