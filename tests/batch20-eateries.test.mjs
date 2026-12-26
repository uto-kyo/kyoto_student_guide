import test from 'node:test';
import assert from 'node:assert/strict';
import {shops20,prices20} from '../data/food-20.js';
import {foodTransit,services} from '../data/food-transit.js';

test('北白川と浄土寺の3店には個店資料、税込一食、実在の降車地点がある',()=>{
  assert.deepEqual(shops20.map(x=>prices20[x.id].price),[950,890,1300]);
  for(const store of shops20) {
    assert.ok(store.positionSource.startsWith('https://'));
    const t=foodTransit[store.id];
    assert.ok(services[t.service].stops.includes(t.stop));
  }
  assert.deepEqual(shops20.map(x=>foodTransit[x.id].minutes),[null,null,5]);
  assert.deepEqual(prices20['food-sansan-jodoji'].items[0].service,[{days:[0,3,4,5,6],opens:1080,closes:1320}]);
});