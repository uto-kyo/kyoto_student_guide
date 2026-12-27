import test from 'node:test';
import assert from 'node:assert/strict';
import {options,routeModeName} from '../assets/model.js';
import {byId,sources} from '../data/stations.js';
import {places} from '../data/places.js';
import {foodTransit} from '../data/food-transit.js';

test('丸太町七本松まで地下鉄と実在する204号で検索し、初乗り時刻には烏丸線を用いる',()=>{
  const id='maru-seven'; const [r]=options(id,{}, {day:0,time:12*60});
  assert.deepEqual(r.path,['matsu','kitayama','kita','kura','ima','maru',id]);
  assert.deepEqual([r.cost,r.round,r.ride,r.transfer,r.outside,r.connection],[490,980,21,1,3,8]);
  assert.equal(r.depart,options('maru',{}, {day:0,time:12*60})[0].depart);
  assert.equal(routeModeName(r),'地下鉄烏丸線＋市バス204号');
  assert.match(r.note,/13:36発→13:47/);
  assert.match(r.note,/ポイント.*差し引きません/);
  assert.ok(byId[id].localMap!==false);
  assert.match(sources.bus204Seven[1],/25120004\.htm$/);
  assert.equal(places.find(p=>p.id==='food-butagorira-honten').area,id);
  assert.deepEqual([foodTransit['food-butagorira-honten'].stop,foodTransit['food-butagorira-honten'].service],['丸太町七本松',204]);
});
