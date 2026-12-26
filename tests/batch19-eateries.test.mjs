import test from 'node:test';
import assert from 'node:assert/strict';
import {shops19,prices19} from '../data/food-19.js';
import {foodTransit,services} from '../data/food-transit.js';

test('鹿ヶ谷・浄土寺の2店に公式の位置、税込食事と実在停留所がある',()=>{
  assert.deepEqual(shops19.map(x=>x.id),['food-gonta-shishigatani','food-kitchen-nakao']);
  for(const shop of shops19){
    assert.ok(shop.positionSource.startsWith('https://'));
    assert.ok(prices19[shop.id].price<1500);
    const t=foodTransit[shop.id];
    assert.equal(t.minutes,2);
    assert.ok(services[t.service].stops.includes(t.stop));
  }
  assert.equal(foodTransit['food-gonta-shishigatani'].stop,'東天王町');
  assert.equal(foodTransit['food-kitchen-nakao'].stop,'錦林車庫前');
});
