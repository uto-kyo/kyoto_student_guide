import test from 'node:test';
import assert from 'node:assert/strict';
import {checkFoodTransit} from './check-food-transit.mjs';
import {foodTransit,services} from '../data/food-transit.js';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {matches} from '../assets/food.js';
import {accessFor,accessSummary,transitDetail} from '../assets/food-transit.js';

const meals=places.filter(p=>p.category==='食事').map(p=>({...p,...prices[p.id]}));
const found=(p,find,filters={})=>matches(p,{scope:'all',find,...filters},'matsu');
test('全食事と降車地点は一対一。未登録の追加、誤系統、出典欠落、不明徒歩の0分化を拒否',()=>{
  checkFoodTransit(places);
  const id='food-kamo-mitarashi';
  assert.throws(()=>checkFoodTransit([...places,{...meals[0],id:'food-new'}]),assert.AssertionError);
  for(const bad of [{service:5},{stop:'松ヶ崎'},{minutes:0},{source:'http://example.org/'},{fare:0}]){
    assert.throws(()=>checkFoodTransit(places,{...foodTransit,[id]:{...foodTransit[id],...bad}}),assert.AssertionError);
  }
  assert.throws(()=>checkFoodTransit(places,foodTransit,{...services,4:{...services[4],number:5}}),assert.AssertionError);
});
test('各店の店名・乗車路線・降車地点を検索でき、駅の代用や運賃の補完をしない',()=>{
  for(const p of meals){
    const a=accessFor(p);
    for(const q of [p.name,a.service.line,a.stop,a.service.operator])assert.ok(found(p,q),p.id+' '+q);
    const summary=accessSummary(p);
    for(const label of [a.service.operator,a.service.line,a.stop])assert.ok(summary.includes(label),p.id);
    assert.doesNotMatch(summary,/\d[\d,]*\s*円|\d+:\d+/);
    const html=transitDetail(p);
    assert.ok(html.includes(a.service.source.replaceAll('&','&#38;'))&&html.includes(a.source.replaceAll('&','&#38;')),p.id);
    const url=new URL(html.match(/href="([^"]+)"/)[1].replaceAll('&#38;','&'));
    assert.ok(url.searchParams.get('origin').includes(a.stop),p.id);
    assert.ok(url.searchParams.get('destination').includes(p.address),p.id);
    assert.equal(url.searchParams.get('travelmode'),'walking');
  }
});
test('系統番号を区別し、路線絞り込みでも過去額を採用しない',()=>{
  for(const n of [4,5,9,32,201,202,203,204,205,206]){
    for(const term of [String(n),n+'系統','市バス'+n+'号系統']){
      assert.deepEqual(meals.filter(p=>found(p,term)).map(p=>p.id),
        meals.filter(p=>foodTransit[p.id].service===n||foodTransit[p.id].also?.includes(n)||(term==='9'&&p.id==='food-yoshinoya-rakusainakayama')).map(p=>p.id),term);
    }
  }
  const tea=meals.find(p=>p.id==='food-kamo-mitarashi');
  assert.ok(found(tea,'４号系統'));
  assert.equal(found(tea,'下鴨神社前',{includeReference:true,budget:'800'}),false);
});
test('岡崎の新規店舗と5号系統の停留所を一緒に確認',()=>{
  const cafe=meals.find(p=>p.id==='food-momak-505');
  const a=accessFor(cafe);
  assert.equal(a.service.number,5);
  assert.equal(a.stop,'岡崎公園 美術館・平安神宮前');
  assert.equal(a.walk,'');
  for(const term of ['505','cafe de 505','カフェ・ド・ゴマルゴ','5号系統 平安神宮前','京都国立近代美術館']){
    assert.ok(found(cafe,term),term);
  }
  assert.equal(cafe.evidence.amount,1180);
  assert.equal(found(cafe,'5号系統',{budget:'1500',includeReference:true}),false);
});
