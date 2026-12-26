import test from 'node:test';
import assert from 'node:assert/strict';
import {shops17,prices17} from '../data/food-17.js';
import {foodTransit,services} from '../data/food-transit.js';
import {matches,matchingMeal,mealPrice,budgetPrice} from '../assets/food.js';
import {total} from '../assets/model.js';

const [rice,roku,dorf]=shops17.map(p=>({...p,...prices17[p.id]}));
const noon={scope:'all',mealDay:4,mealTime:'12:00'};
const hit=(p,f)=>matches(p,{...noon,...f},'matsu');
test('上高野の単品は700円以下。営業時間を商品の提供時間にしない',()=>{
  const f={budget:'700'};
  for(const [find,yen] of [['チャーハン',530],['クッパ',580]]){
    assert.ok(hit(rice,{find,...f}));
    assert.equal(mealPrice(matchingMeal(rice,{...noon,find})),yen);
    for(const extra of [{mealDay:1},{mealTime:'11:29'},{mealTime:'22:30'},{timedOnly:true},{perk:'student'},{budget:'500'}])
      assert.equal(hit(rice,{find,...f,...extra}),false);
  }
});
test('麓は価格不明。参考額を含めても予算・合計に入れない',()=>{
  assert.ok(hit(roku,{budget:'unknown'}));
  assert.equal(hit(roku,{budget:'700',includeReference:true}),false);
  assert.equal(budgetPrice(roku,true),null);
  assert.equal(total(roku,{round:520}),null);
});
test('ドルフの昼食は通常の月火木金土、14時終了。700円以下と区別',()=>{
  for(const mealDay of [0,1,2,3,4,5,6])for(const mealTime of ['10:59','11:00','13:59','14:00']){
    assert.equal(hit(dorf,{mealDay,mealTime,timedOnly:true}),![0,3].includes(mealDay)&&mealTime>='11:00'&&mealTime<'14:00');
  }
  assert.equal(hit(dorf,{budget:'700'}),false);
  assert.equal(mealPrice(dorf),1400);
});
test('町域ピンから徒歩経路を作らず、降車地点名と路線で検索できる',()=>{
  for(const [p,stop,minutes,route] of [[rice,'宝ケ池',5,'叡山本線'],[roku,'修学院道',8,'京都市バス 5号系統'],[dorf,'国際会館',null,'地下鉄烏丸線']]){
    const t=foodTransit[p.id];
    assert.deepEqual([t.stop,t.minutes,services[t.service].line],[stop,minutes,route]);
    assert.ok(services[t.service].stops.includes(stop));
    assert.ok(p.areaOnly&&p.walk===null);
    for(const find of [stop,route,p.name])assert.ok(hit(p,{find}),find);
  }
});
