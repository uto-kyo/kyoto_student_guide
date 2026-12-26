import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {foodTransit,services} from '../data/food-transit.js';

test('なかなか一乗寺店は店内税込792円、公式店地図と実在の叡電駅がある',()=>{
  const id='food-nakanaka-ichijoji',store=places.find(x=>x.id===id),t=foodTransit[id];
  assert.equal(store.positionSource,'https://nakanaka-ichijoji.owst.jp/map');
  assert.equal(prices[id].price,792);
  assert.equal(prices[id].items[0].service[0].opens,1020);
  assert.equal(t.minutes,6);
  assert.equal(t.stop,'茶山・京都芸術大学');
  assert.ok(services[t.service].stops.includes(t.stop));
});

test('北白川みな川は御池店や昼膳ではなく、税込1100円の単品のみ予算算入',()=>{
  const id='food-minagawa-kitashirakawa',p=prices[id],t=foodTransit[id];
  assert.equal(p.priceSource,'https://soba-minagawa-shirakawa.com/menu/');
  assert.deepEqual(p.items.map(x=>x.regular),[1100,1100]);
  assert.equal(t.minutes,10);
  assert.ok(services[t.service].stops.includes(t.stop));
});
