import assert from 'node:assert/strict';
import {services,foodTransit,transitChecked} from '../data/food-transit.js';

// 店を追加する時に必ず対応表も更新する。運賃・ダイヤはこの表では扱わない。
export function checkFoodTransit(places,entries=foodTransit,lines=services){
  const meals=places.filter(p=>p.category==='食事');
  assert.deepEqual(Object.keys(entries).sort(),meals.map(p=>p.id).sort(),'食事と降車地点の対応');
  assert.equal(new Date(transitChecked).toISOString().slice(0,10),transitChecked);
  const url=(value,id)=>assert.equal(new URL(value).protocol,'https:',id);
  for(const [key,s] of Object.entries(lines)){
    assert.ok(s.operator.trim()&&s.line.trim()&&s.stops.length>=2,key);
    assert.equal(new Set(s.stops).size,s.stops.length,key);
    assert.ok(s.stops.every(stop=>stop.trim()),key);
    url(s.source,key);
    if(/^\d+$/.test(key)){
      assert.equal(s.number,Number(key));
      assert.equal(s.line,'京都市バス '+key+'号系統');
      assert.equal(s.source,'https://www2.city.kyoto.lg.jp/kotsu/busdia/keitou/kto/'+key.padStart(3,'0')+'00.htm');
    }else {
      assert.equal(s.number,undefined,key);
      if(s.busCode) assert.deepEqual([key,s.busCode,s.line,s.source],['kita8','北8','京都市バス 北8号系統','https://www2.city.kyoto.lg.jp/kotsu/busdia/keitou/kto/N0080.htm']);
    }
    assert.ok(Object.values(entries).some(e=>[e.service,...(e.also||[])].map(String).includes(key)),key+' は未使用');
  }
  for(const p of meals){
    const e=entries[p.id],s=lines[e.service];
    assert.deepEqual(Object.keys(e).filter(k=>k!=='also').sort(),['minutes','service','source','stop','via'],p.id);
    assert.ok(s?.stops.includes(e.stop),p.id+' '+e.stop);
    if(e.also){
      assert.ok(s.number&&Array.isArray(e.also)&&e.also.length,p.id);
      assert.equal(new Set([e.service,...e.also]).size,1+e.also.length,p.id);
      for(const n of e.also){
        assert.ok(Number.isInteger(n)&&lines[n]?.operator===s.operator&&lines[n].stops.includes(e.stop),p.id);
      }
    }
    assert.ok(e.minutes===null||Number.isInteger(e.minutes)&&e.minutes>0,p.id);
    assert.ok(p.address.trim()&&Number.isFinite(p.lat)&&Number.isFinite(p.lng),p.id);
    url(e.source??p.accessSource??p.source,p.id);
    if(e.minutes&&!e.source)assert.ok(p.access.includes(e.minutes+'分'),p.id);
  }
}
