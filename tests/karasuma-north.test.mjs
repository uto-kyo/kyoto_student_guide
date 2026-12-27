import test from 'node:test';
import assert from 'node:assert/strict';
import {byId,lines,sources} from '../data/stations.js';
import {options} from '../assets/model.js';
import {places} from '../data/places.js';
import {foodContext,hasFareAnchor} from '../assets/food-transit.js';

test('北行だけを追加し、南行に逆向き前置きを加えない',()=>{
  const id='kokusaikaikan';
  assert.deepEqual(lines[0].ids.slice(0,2),[id,'matsu']);
  assert.equal(byId[id].code,'K01');
  const [r]=options(id,{}, {time:496,day:1});
  assert.deepEqual(r.path,['matsu',id]);
  assert.deepEqual([r.cost,r.round,r.ride,r.transfer,r.depart],[220,440,2,0,498]);
  assert.equal(options(id,{}, {time:496,day:0})[0].depart,501);
  assert.equal(options(id,{}, {time:1320,day:0})[0].depart,null);
  assert.equal(options(id,{}, {time:352,day:0})[0].depart,360);
  assert.ok(r.refs.includes('matsuNorthTimetable'));
  assert.match(sources[id][1],/\.city\.kyoto\.lg\.jp\//);
  assert.ok(r.refs.includes(id));
  assert.deepEqual(options('kitayama')[0].path,['matsu','kitayama']);
  assert.equal(options('east')[0].path[0],'matsu');
  assert.ok(!options('east')[0].path.includes(id));
});
test('国際会館の4店は出発地でなく実際の降車駅につながる',()=>{
  for(const shop of ['food-junsai-iwakura','food-grill-takara-iwakura','food-ohsho-takaragaike','food-dorf']){
    const p=places.find(x=>x.id===shop);
    assert.equal(p.area,'kokusaikaikan');
    assert.ok(hasFareAnchor(p));
    assert.equal(foodContext(p,'matsu'),'kokusaikaikan');
  }
  assert.equal(places.find(x=>x.id==='food-dorf').walk,null);
});