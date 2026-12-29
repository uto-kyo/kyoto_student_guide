// 浄土寺・岡崎。checked は資料の照合日。メニュー改定日や実食日とは区別する。
import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-26';
const cafe='https://cafe-kutsurogi-kyoto.com/';
const seika='https://seikatei.skr.jp/';
const gontaro='https://gontaro.co.jp/kyoto/okazaki.php';
export const shops11=[],prices11={};
function register({key,name,address,source,point,access,hours,genre,priceSource,conditions,slot,rows,uncertainDays}){
  const id='food-'+key;
  shops11.push({id,area:'east',category:'食事',name,address:'京都市左京区'+address,source,
    ...point,located:checked,access,hours,walk:null,type:genre,foodType:[genre]});
  const products=rows.map(([sku,unit,yen])=>[sku,unit,yen,genre,[slot]]);
  prices11[id]=confirmed(priceSource,conditions,products,checked);
  if(uncertainDays)prices11[id].uncertainDays=uncertainDays;
}
register({
  key:'kutsurogi',name:'CAFE KUTSUROGI',address:'岡崎徳成町26-5 松本工務店ビル3階',source:cafe,
  point:{lat:35.0161237,lng:135.7785651,positionSource:'https://www.matsumoto-ltd.com/company/',position:'ビルの所在地案内図の中心'},
  access:'市バス「東山二条・岡崎公園口」から徒歩約5分（店の案内）。ビル3階。',
  hours:'土日13:00〜17:00。公式トップの案内。営業日は店舗SNSで確認。',
  genre:'軽食',priceSource:cafe+'menu/',
  conditions:'通常サイズのトースト単品。ハーフ、飲み物、セットの価格は含みません。営業日は店舗SNSで確認してください。',
  slot:{days:[6,0],opens:780,closes:1020},
  rows:[['egg','たまごトースト',550],['tuna','ツナマヨトースト',550],['mix','たまごツナマヨトースト',550]]
});
register({
  key:'seikatei',name:'北京料理 盛華亭',address:'浄土寺馬場町39-4',source:seika,
  point:{lat:35.02556,lng:135.793757,positionSource:seika+'access/index.html',position:'店舗案内図の中心'},
  access:'市バス「浄土寺」から東へ徒歩1分（店の案内）。',
  hours:'17:00〜22:00（L.O.21:30）。月・第1、3、5火曜休。祝祭日は営業。',
  genre:'中華',priceSource:seika+'menu/index.html',
  conditions:'店内の単品。持ち帰りは別途折代が必要です。火曜は週によって休みのため、曜日を指定した試算では除外します。',
  slot:{days:[3,4,5,6,0],opens:1020,closes:1290},uncertainDays:[2],
  rows:[['rice','五目やきめし',814],['noodle','五目やきそば',869]]
});
register({
  key:'gontaro-okazaki',name:'権太呂 岡崎店',address:'岡崎南御所町19',source:gontaro,
  // © OpenStreetMap contributors (ODbL)。店舗公式の案内図と照合した建物の外接矩形中心。
  point:{osmId:'w289132189',lat:35.0137747,lng:135.7854642},
  access:'市バス「岡崎公園 動物園前」から徒歩1分（店の表記は「動物園前」）。',
  hours:'11:00〜21:30（L.O.21:00）。水曜休。',
  genre:'うどん',priceSource:gontaro,
  conditions:'岡崎店の店内単品。そばも同額です。持ち帰り、季節限定品や他店の価格は含みません。',
  slot:{days:[1,2,4,5,6,0],opens:660,closes:1260},
  rows:[['kake','かけうどん',1000],['zaru','ざるうどん',1000]]
});
