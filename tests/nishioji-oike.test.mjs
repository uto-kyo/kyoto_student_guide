import test from 'node:test';
import assert from 'node:assert/strict';
import {byId,lines,sources} from '../data/stations.js';
import {options} from '../assets/model.js';
import {places} from '../data/places.js';
import {foodContext,hasFareAnchor} from '../assets/food-transit.js';

test('西大路御池は烏丸御池から西向き、普通大人片道290円で乗車18分',()=>{
  const id='nishioji-oike';
  assert.deepEqual(lines[1].ids.slice(1,5),[id,'nijo','castle','oike']);
  assert.equal(byId[id].code,'T16');
  const [route]=options(id);
  assert.deepEqual(route.path,['matsu','kitayama','kita','kura','ima','maru','oike','castle','nijo',id]);
  assert.deepEqual([route.cost,route.round,route.ride,route.transfer],[290,580,18,1]);
  assert.equal(route.refs.includes('nishiojiOike'),true);
  assert.match(sources.nishiojiOike[1],/\.city\.kyoto\.lg\.jp\//);
  assert.equal(options('nijo')[0].path.includes(id),false);
  assert.equal(options('east')[0].path.includes(id),false);
});

test('西大路御池駅利用の3店はアクセス表示だけでなく正式な経路の終点に紐付く',()=>{
  for(const key of ['gohanbiyori-nishioji','hokusai-nishioji','halesola-nishioji']){
    const p=places.find(x=>x.id==='food-'+key);
    assert.equal(p.area,'nishioji-oike');
    assert.ok(hasFareAnchor(p));
    assert.equal(foodContext(p,'matsu'),'nishioji-oike');
    assert.equal(p.walk,null);
  }
});

test('太秦天神川駅までの標準片道を検索し、地図未収録でも公式案内を提供する',()=>{
  const id='uzumasa-tenjingawa';
  const [route]=options(id);
  assert.equal(lines[1].ids[0],id);
  assert.equal(byId[id].code,'T17');
  assert.equal(byId[id].localMap,false);
  assert.deepEqual(route.path,['matsu','kitayama','kita','kura','ima','maru','oike','castle','nijo','nishioji-oike',id]);
  assert.deepEqual([route.cost,route.round,route.ride,route.transfer],[290,580,20,1]);
  assert.match(route.note,/待ち時間/);
  assert.ok(route.refs.includes('uzumasaTenjingawa'));
  assert.equal(options('nishioji-oike')[0].path.includes(id),false);
  assert.equal(sources.uzumasaTenjingawa[1],'https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0139.htm');
});
