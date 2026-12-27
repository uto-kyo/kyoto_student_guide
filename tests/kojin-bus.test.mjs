import test from 'node:test';
import assert from 'node:assert/strict';
import {options} from '../assets/model.js';
import {sources,byId} from '../data/stations.js';
import {places} from '../data/places.js';
import {foodTransit} from '../data/food-transit.js';

test('松ヶ崎発の市バス4号で府立医大病院前と荒神口までを直接検索',()=>{
 const a=options('fuidai-bus',{}, {day:0,time:12*60})[0], b=options('kojin-bus',{}, {day:0,time:12*60})[0];
 assert.deepEqual([a.fare,a.ride,a.transfer,a.depart],[230,17,0,742]);
 assert.deepEqual([b.fare,b.ride,b.transfer,b.depart],[230,19,0,742]);
 assert.deepEqual(b.path,['matsu','ipponmatsu-bus','demachi','fuidai-bus','kojin-bus']);
 assert.match(b.note,/12:22発→12:41/);
 assert.match(b.note,/時刻表の括弧印/);
 assert.match(sources.bus4KojinReturn[1],/90240002/);
 assert.equal(byId['fuidai-bus'].name,'府立医大病院前');
 assert.equal(places.find(p=>p.id==='food-crie-fuidaibyo').area,'fuidai-bus');
 assert.equal(places.find(p=>p.id==='food-shinpuku-fuidai').area,'kojin-bus');
 assert.equal(foodTransit['food-shinpuku-fuidai'].service,4);
});

test('下鴨の一本松は市バス4号で直接到達し、京都駅方面と松ヶ崎経由の帰路を区別',()=>{
  const [r]=options('ipponmatsu-bus',{}, {day:0,time:12*60});
  assert.deepEqual([r.fare,r.ride,r.transfer,r.depart],[230,8,0,742]);
  assert.deepEqual(r.path,['matsu','ipponmatsu-bus']);
  assert.match(r.note,/12:22発→12:30着/);
  assert.match(r.note,/括弧印/);
  assert.match(sources.bus4IpponReturn[1],/01340002/);
  assert.notEqual(byId['ipponmatsu-bus'].localMap,false);
  assert.equal(foodTransit['food-shimogamo-tantan-ipponmatsu'].minutes,1);
  assert.equal(places.find(p=>p.id==='food-shimogamo-tantan-ipponmatsu').area,'ipponmatsu-bus');
});
