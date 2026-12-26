import test from 'node:test';
import assert from 'node:assert/strict';
import {shops24,prices24} from '../data/food-24.js';
import {foodTransit,services} from '../data/food-transit.js';

test('第24便10店の店舗別価格と実在する降車地点を確認する',()=>{
  assert.deepEqual(shops24.map(p=>prices24[p.id].price),[730,1000,1100,1000,1000,650,1300,1300,900,900]);
  assert.equal(new Set(shops24.map(p=>p.address)).size,10);
  for(const p of shops24){
    assert.match(p.positionSource,/^https:\/\//);
    const t=foodTransit[p.id];
    assert.ok(services[t.service].stops.includes(t.stop),p.id);
  }
  assert.equal(prices24['food-wonton70-mototanaka'].items[0].service.length,2);
  assert.match(prices24['food-tocchan-jodoji'].basis,/取材/);
});
