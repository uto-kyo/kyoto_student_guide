import assert from 'node:assert/strict';
import {test} from 'node:test';
import {options} from '../assets/model.js';
import {routeFlow} from '../assets/route-flow.js';

test('route flow keeps the ride, actual alighting station and walk separate',()=>{
  const r=options('kawara').find(x=>x.id==='kawara-shijo');
  const flow=routeFlow(r);
  assert.deepEqual(flow.map(x=>x.value),['松ヶ崎','烏丸線','四条・烏丸','京都河原町まで','京都河原町']);
  assert.equal(flow[1].minutes,r.ride);
  assert.equal(flow[3].minutes,r.outside);
});

test('route flow shows a confirmed transfer instead of inventing a walking leg',()=>{
  const r=options('kawara').find(x=>x.base);
  assert.deepEqual(routeFlow(r).map(x=>x.value),['松ヶ崎','烏丸線・阪急','四条・烏丸','京都河原町']);
  const other=options('uzumasa-tenjingawa').find(x=>x.base);
  assert.equal(routeFlow(other).find(x=>x.label==='乗換').value,'烏丸御池');
});

test('route flow is empty without an actual route, and does not misplace bus walks',()=>{
  assert.deepEqual(routeFlow(null),[]);
  const r=options('kawara').find(x=>x.mode==='bus');
  assert.equal(routeFlow(r).find(x=>x.label==='徒歩').value,'乗降前後の合計');
});
