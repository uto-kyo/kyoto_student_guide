import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {prices} from '../data/prices.js';
import {places} from '../data/places.js';
import {shops11,prices11} from '../data/food-11.js';
import {accessFor,transitDetail} from '../assets/food-transit.js';
import {foodNotes,matches,matchingMeal,mealPrice,priceInfo} from '../assets/food.js';
import {total,unavailable} from '../assets/model.js';

const rows=shops11.map(p=>({...p,...prices[p.id]}));
const specs={
  'food-kutsurogi':[32,'東山二条・岡崎公園口',5,'https://cafe-kutsurogi-kyoto.com/menu/',
    [['たまごトースト',550],['ツナマヨトースト',550],['たまごツナマヨトースト',550]]],
  'food-seikatei':[5,'浄土寺',1,'https://seikatei.skr.jp/menu/index.html',
    [['五目やきめし',814],['五目やきそば',869]]],
  'food-gontaro-okazaki':[32,'岡崎公園 動物園前',1,'https://gontaro.co.jp/kyoto/okazaki.php',
    [['かけうどん',1000],['ざるうどん',1000]]]
};
const query=(p,find,f={})=>matches(p,{scope:'all',find,...f},'east');
test('浄土寺・岡崎は店舗別の税込単品のみ。旧資料日と新規照合日を区別',()=>{
  assert.deepEqual(Object.keys(prices11).sort(),Object.keys(specs).sort());
  assert.equal(prices['food-hiryu'].evidence.asOf,'2025-02-17');
  assert.equal(prices['food-yamamoto-menzou'].historical.asOf,'2024-03-28');
  for(const p of rows){
    const [,,,source,menu]=specs[p.id];
    assert.deepEqual([p.checked,p.priceSource,p.basis],['2026-12-26',source,'店舗別公式メニュー・税込']);
    assert.deepEqual(p.items.map(i=>[i.unit,i.regular]),menu);
    assert.ok(!p.group&&!p.reference&&!p.evidence&&!p.historical&&!p.perks.length);
    for(const [find,amount] of menu){
      const item=matchingMeal(p,{find});
      assert.equal(item.unit,find);
      assert.equal(priceInfo(item).kind,'verified');
      assert.equal(total(item,{round:520}),amount+520);
      assert.equal(query(p,find,{budget:String(amount-1),includeReference:true}),false);
      assert.equal(query(p,find,{budget:String(amount)}),true);
      assert.equal(query(p,find,{budget:'500to800'}),amount===550);
    }
  }
});
test('曜日・開店・ラストオーダー・隔週休業時に他商品の価格を流用しない',()=>{
  const cost=(key,mealDay,mealTime)=>mealPrice(matchingMeal(rows.find(p=>p.id==='food-'+key),{mealDay,mealTime}));
  for(const [key,day,times,amount] of [
    ['kutsurogi',6,['12:59','13:00','16:59','17:00'],550],
    ['seikatei',3,['16:59','17:00','21:29','21:30'],814],
    ['gontaro-okazaki',4,['10:59','11:00','20:59','21:00'],1000]
  ])assert.deepEqual(times.map(t=>cost(key,day,t)),[null,amount,amount,null]);
  assert.equal(cost('kutsurogi',5,'14:00'),null);
  assert.equal(cost('gontaro-okazaki',3,'12:00'),null);
  assert.equal(cost('seikatei',1,'18:00'),null);
  const p=rows.find(p=>p.id==='food-seikatei');
  const plan={mealDay:2,mealTime:'18:00',find:'五目やきそば'};
  assert.match(unavailable(matchingMeal(p,plan)),/営業日要確認/);
  assert.equal(query(p,plan.find,{...plan,budget:'1000'}),false);
  assert.equal(query(p,'五目やきそば',{budget:'814'}),false);
});
test('停留所の表記・系統・徒歩と位置出典が一致。別の建物や隣の停留所で代替しない',()=>{
  for(const p of rows){
    const [number,stop,minutes]=specs[p.id],a=accessFor(p);
    assert.deepEqual([a.service.number,a.stop,a.walk],[number,stop,'徒歩約'+minutes+'分']);
    assert.equal(p.walk,null);
    for(const term of [p.name,p.address,stop,'京都市バス'+number+'号系統 '+stop])assert.ok(query(p,term),term);
    assert.equal(query(p,(number===5?32:5)+'系統'+stop),false);
    assert.doesNotMatch(transitDetail(p),/円|\d+:\d+/);
    if(p.positionSource){
      assert.equal(p.osmId,undefined);
      assert.match(foodNotes(p),/概略位置/);
      assert.ok(foodNotes(p).includes(p.positionSource));
    }else{
      assert.equal(p.osmId,'w289132189');
      const cell=JSON.parse(readFileSync(new URL('../data/geo/3501-13578.json',import.meta.url)));
      const [,,,xy]=cell.find(([w,k])=>k==='building'&&'w'+w===p.osmId);
      const mid=(i,base)=>{
        const v=xy.filter((_,j)=>j%2===i);
        return (base*100000+(Math.min(...v)+Math.max(...v))/2)/1e7;
      };
      assert.deepEqual([p.lat,p.lng],[mid(0,3501),mid(1,13578)]);
    }
  }
  const address=places.filter(p=>p.address.includes('岡崎南御所町'));
  assert.deepEqual(address.map(p=>p.id).sort(),['food-gontaro-okazaki','food-yamamoto-menzou']);
});
