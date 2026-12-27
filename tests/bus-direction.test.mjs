import test from 'node:test';
import assert from 'node:assert/strict';
import {options,routeModeName} from '../assets/model.js';
import {sources} from '../data/stations.js';
test('修学院直通の北8号は市バス4号の時刻・案内を再利用しない',()=>{
 const base=(end,day)=>options(end,{}, {time:480,day}).find(r=>r.base);
 const direct=base('shugakuin',0);
 assert.deepEqual([direct.depart,direct.ride,direct.cost,direct.transfer],[489,5,230,0]);
 assert.equal(base('shugakuin',1).depart,520);
 assert.equal(base('shugakuin',2).depart,520);
 assert.equal(routeModeName(direct),'市バス北8号');
 const via=options('shugakuin',{},{time:480,day:0}).find(r=>!r.base);
 assert.equal(routeModeName(via),'市バス4号＋叡山電鉄');
 assert.notEqual(via.depart,direct.depart);
 assert.equal(via.transfer,1);
 assert.match(sources.busKita8[1],/70410002\.htm$/);
 assert.equal(routeModeName(base('demachi',0)),'市バス4号');
});