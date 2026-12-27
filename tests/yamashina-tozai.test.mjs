import test from 'node:test';
import assert from 'node:assert/strict';
import {byId,lines,sources} from '../data/stations.js';
import {xy} from '../assets/city.js';
import {options} from '../assets/model.js';
import {places} from '../data/places.js';
import {accessFor,comparisonNote,foodContext,hasFareAnchor} from '../assets/food-transit.js';

test('東西線東側6駅の停車順・京都市公式普通片道運賃と標準乗車時間',()=>{
  const fixtures=[['keage',290,19],['misasagi',290,22],['yamashina',330,25],['higashino',330,27],['nagitsuji',330,29],['ono',360,31]];
  assert.deepEqual(lines[1].ids.slice(-6),fixtures.map(([id])=>id));
  for(const [i,[id,cost,ride]] of fixtures.entries()){
    const [r]=options(id);
    assert.equal(byId[id].localMap,i===0?undefined:false);assert.ok(xy[id].length===2);
    assert.deepEqual(r.path,['matsu','kitayama','kita','kura','ima','maru','oike','city','sanjo','east',...fixtures.slice(0,i+1).map(([id])=>id)]);
    assert.deepEqual([r.cost,r.round,r.ride,r.transfer],[cost,cost*2,ride,1]);
    assert.match(r.note,/待ち時間・構内移動は別/);assert.ok(r.refs.includes('tozaiRokujizo'));
    if(i>=2){assert.match(r.title,/六地蔵行/);assert.match(r.note,/この駅には停まりません/);}
  }
  assert.ok(sources.tozaiRokujizo[1].includes('city.kyoto.lg.jp'));
});

test('山科の新規8店が実際に比較可能な最寄駅に接続される',()=>{
 const table={'obeboku-misasagi':'misasagi','tokumasa-yamashina':'yamashina','zuzu-yamashina':'yamashina','fujimura-nagitsuji':'nagitsuji','dairikitei-higashino':'higashino','yonekyu-higashino':'higashino','kaen-higashino':'higashino','ginji-yamashina':'yamashina'};
 for(const [key,id] of Object.entries(table)){
   const p=places.find(p=>p.id==='food-'+key);
   assert.equal(foodContext(p,'matsu'),id);assert.ok(hasFareAnchor(p));
   assert.equal(accessFor(p).stop,byId[id].name+'駅');assert.equal(comparisonNote(p),'');
   assert.equal(p.walk,null);
 }
});

test('小野は松ヶ崎から普通大人360円・標準乗車31分で、4店を正しい到着駅へ接続',()=>{
 const [r]=options('ono');
 assert.deepEqual([byId.ono.code,r.cost,r.round,r.ride],['T04',360,720,31]);
 assert.deepEqual(r.path.slice(-2),['nagitsuji','ono']);
 assert.match(r.note,/烏丸線12分＋東西線19分/);
 for(const key of ['taisho-ono','hiro-kanshuji','hotto-kanshuji','nakau-daigo-ono']){
   const p=places.find(p=>p.id==='food-'+key);
   assert.equal(foodContext(p,'matsu'),'ono');assert.ok(hasFareAnchor(p));assert.equal(accessFor(p).stop,'小野駅');
 }
});
