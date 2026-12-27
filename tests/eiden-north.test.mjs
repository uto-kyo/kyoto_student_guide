import test from 'node:test';
import assert from 'node:assert/strict';
import {routes} from '../data/routes.js';
import {byId,lines,sources} from '../data/stations.js';
import {options} from '../assets/model.js';
import {xy} from '../assets/city.js';
const newStops=[["takaragaike",280,9],["hachiman",280,11],["iwakura",280,13],["kino",350,15],["seika",350,17]];
test('鞍馬方面5駅は公式の駅順・運賃・昼間標準時分で到達可能',()=>{
 const main=['matsu','demachi','mototanaka','chayama','ichijoji','shugakuin'];
 for(const [id,railFare,railTime] of newStops){
   main.push(id);
   const [only]=options(id);
   assert.equal(only.base,true,id);assert.equal(only.cost,railFare+230,id);
   assert.equal(only.round,(railFare+230)*2,id);assert.equal(only.ride,railTime+12,id);
   assert.equal(only.transfer,1,id);assert.deepEqual(only.path,main,id);
   assert.ok(only.refs.includes('eidenNorthFare'));assert.ok(only.refs.includes('eidenNorthTime'));
   assert.match(sources['eiden_'+id][1],/^https:\/\/eizandensha\.co\.jp\/guide\/station\//);
   assert.ok(byId[id].lat>35.05&&byId[id].lng>135.76&&xy[id].length===2);
   assert.ok(only.note.includes('宝ケ池での乗換は不要'));
 }
 assert.equal(routes.length,74);
 assert.deepEqual(newStops.filter(([id])=>byId[id].localMap===false).map(([id])=>id),['iwakura','kino','seika']);
 assert.deepEqual(lines.find(l=>l.id==='R').ids.slice(-5),newStops.map(x=>x[0]));
});

test('松ヶ崎大黒天は松ヶ崎駅前から公式北8号の直接経路として検索',()=>{
 const [r]=options('daikoku-bus',{},{day:0,time:10*60});
 assert.deepEqual([r.fare,r.ride,r.transfer,r.depart],[230,2,0,629]);
 assert.deepEqual(r.path,['matsu','daikoku-bus']);
 assert.match(r.note,/10:29発→松ヶ崎大黒天10:31着/);
 assert.match(sources.busKita8DaikokuWest[1],/83720002/);
 assert.deepEqual(lines.find(l=>l.id==='BK8').ids,['matsu','daikoku-bus','shugakuin']);
 assert.deepEqual(routes.find(x=>x.id==='shugakuin-base').path,lines.find(x=>x.id==='BK8').ids);
 assert.equal(byId['daikoku-bus'].localMap,undefined);
});


test('紫野泉堂町は松ヶ崎の逆向き北8号に乗り換え不要で到達',()=>{
  const [r]=options('sendo-bus',{},{day:0,time:10*60});
  assert.deepEqual(r.path,['matsu','kitayama','sendo-bus']);
  assert.equal(r.transfer,0);
  assert.equal(r.cost,230);
  assert.equal(r.ride,15);
  assert.equal(r.depart,619);
  assert.equal(r.scheduleKey,'busNorth8West');
  assert.equal(byId['sendo-bus'].localMap,undefined);
  assert.ok(r.refs.includes('busSendoReturn'));
});
