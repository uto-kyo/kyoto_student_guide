import test from 'node:test';
import assert from 'node:assert/strict';
import {unavailable,useTime,options,score,total} from '../assets/model.js';
import {coverage} from '../assets/coverage.js';
import {prices} from '../data/prices.js';
import {places} from '../data/places.js';
import {footpaths} from '../data/footpaths.js';
import {stations} from '../data/stations.js';

const rail=options('kawara').find(x=>x.base);
for(const id of ['jankara-kawa','jankara-kyoto']){
  const p={...places.find(x=>x.id===id),...prices[id]};
  test(id+' 開始・終了、曜日、全30分、料金区分と不正値',()=>{
    for(const at of ['2026-12-14T11:00','2026-12-15T13:00','2026-12-16T15:20','2026-12-17T18:30']){
      assert.equal(unavailable(p,at),'');
      for(const k of ['member','price','regular'])assert.equal(total(p,rail,k,10,at),rail.round+p[k]+10);
      assert.ok(score(p,at)>0);
    }
    for(const at of ['2026-12-13T12:00','2026-12-14T10:59','2026-12-17T18:31','2026-12-17T19:00',
      '2026-12-18T11:00','2026-12-31T12:00','','2026-12-17','2026-02-29T13:00','2026-12-16T24:10']){
      assert.ok(unavailable(p,at),at);
      assert.equal(score(p,at),null);
      for(const k of ['member','price','regular'])assert.equal(total(p,rail,k,0,at),null);
    }
    for(const day of [18,19,20])assert.equal(unavailable({...p,validUntil:'2026-12-24'},'2026-12-'+day+'T12:00'),'曜日対象外');
  });
}
test('端末のタイムゾーンに依存せず日本時間を使う',()=>{
  assert.equal(useTime(new Date('2026-12-13T15:00:00Z')),'2026-12-14T00:00');
  assert.equal(useTime(new Date('2026-12-17T09:30:00Z')),'2026-12-17T18:30');
});
test('地上は記録された歩道の距離と速度を使い地下道の値と混ぜない',()=>{
  const trail=footpaths.find(f=>f.id==='east');
  for(const speed of [60,75,90])for(const signal of [0,2,5]){
    const f={speed,signal,time:480,connection:8};
    const find=surface=>options('kawara',{},{...f,surface}).find(r=>r.id==='kawara-shijo');
    const street=find(true),tunnel=find(false);
    assert.equal(street.meters,trail.meters);
    assert.equal(street.outside,Math.ceil(trail.meters/speed));
    assert.equal(street.minutes,18+street.outside+signal);
    assert.equal(street.extra,street.minutes-32);
    assert.equal(tunnel.signal,0);
    assert.equal(tunnel.meters,1000);
  }
});
test('全駅で未観測の混雑に評価点を付けない',()=>{
  for(const s of stations)for(const season of ['busy','festival','normal']){
    const ids=order=>options(s.id,{},{time:480,season,order}).map(o=>o.id);
    assert.deepEqual(ids('crowd'),ids('balance'));
  }
});
test('全駅の調査状況に未登録・未確認を含める',()=>{
  assert.deepEqual(coverage.map(c=>c.id),stations.map(s=>s.id));
  assert.equal(coverage.filter(c=>!c.exits).length,42);
  assert.equal(coverage.flatMap(c=>c.missing).length,4);
  for(const s of stations){
    const area=places.filter(p=>p.area===s.id);
    assert.deepEqual(coverage.find(c=>c.id===s.id).prices,area.filter(p=>prices[p.id].price==null).map(p=>p.name),s.id);
  }
  assert.equal(coverage.reduce((n,c)=>n+c.paths,0),footpaths.length);
});
