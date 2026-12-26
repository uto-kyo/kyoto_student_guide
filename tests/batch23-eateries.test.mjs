import test from 'node:test';
import assert from 'node:assert/strict';
import {shops23,prices23} from '../data/food-23.js';
import {foodTransit,services} from '../data/food-transit.js';

test('第23便10店は重複なし、各店の確認済み税込一食・地図根拠・実在の降車地点がある',()=>{
  assert.deepEqual(shops23.map(p=>prices23[p.id].price),[880,1150,989,1100,660,730,1090,1140,1290,1000]);
  assert.equal(new Set(shops23.map(p=>p.address)).size,10);
  for (const p of shops23){
    assert.match(p.positionSource,/^https:\/\//);
    const t=foodTransit[p.id];
    assert.ok(services[t.service].stops.includes(t.stop),p.id);
  }
  assert.deepEqual(prices23['food-speak-easy-shugakuin'].items[0].service[0],{days:[0,1,2,3,5,6],opens:540,closes:690});
  assert.match(prices23['food-matsutaro-shichiku'].basis,/税抜.*税込換算/);
});
