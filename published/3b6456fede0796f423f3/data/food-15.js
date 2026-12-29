import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-27';
const fucho='https://fucho.u-coop.net/service/restaurant/';
const access='https://www.pref.kyoto.jp/access.html';
const lunch=[{days:[1,2,3,4,5],opens:690,closes:810}];
export const shops15=[{
  id:'food-fucho',area:'maru',category:'食事',name:'京都府庁生協 大食堂グリーンスポット',
  type:'一般利用可の食堂',foodType:['カレー'],source:fucho,pinName:'府庁生協 大食堂',
  address:'京都市上京区下立売通新町西入薮ノ内町 京都府庁福利厚生センター地階',
  lat:35.021369,lng:135.75565,located:checked,walk:null,areaOnly:true,
  positionSource:'https://geoshape.ex.nii.ac.jp/ka/resource/26/26102013016.html',
  position:'町域の中心（食堂の位置ではありません）',
  accessSource:access,
  access:'市バス「文化庁前・府庁前」から府庁まで徒歩約5分。地下鉄烏丸線 丸太町駅から府庁まで徒歩約10分。構内移動は別。',
  hours:'月〜金 11:30〜13:30。土日祝・年末年始休み。料理の注文締切は未確認。'
}];
// 一般利用は税込の組合員価格に10％加算。端数のない500〜800円の例に絞る。
export const prices15={
  'food-fucho':{...confirmed(fucho,
    '一般の方も利用可。平日昼のみ、祝日は休み。一般価格は税込組合員価格（普通のカレー大480円、カツカレー中600円・大700円）に10％を加えた計算額です。組合員価格には生協組合員証の提示が必要です。料理により価格変更あり。',
    [['plain','普通のカレー（大・一般）',528,'カレー',lunch],
     ['medium','カツカレー（中・一般）',660,'カレー',lunch],
     ['large','カツカレー（大・一般）',770,'カレー',lunch]],checked),
    basis:'公式税込額と一般利用の加算率から計算',priceCaption:'一般価格・計算額',
    facilitySource:'https://fucho.u-coop.net/2025/08/%E9%A3%9F%E5%A0%82%E6%A1%88%E5%86%852508.pdf',
    closure:{from:'2026-12-29',through:'2027-01-03',label:'京都府の休日',
      source:'https://www.pref.kyoto.jp/reiki/reiki_honbun/a300RG00000020.html?id=j1_k1'}}
};
