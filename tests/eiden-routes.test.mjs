import test from 'node:test';
import assert from 'node:assert/strict';
import {stations,byId,lines,sources,eidenFromDemachiFare} from '../data/stations.js';
import {options} from '../assets/model.js';
import {xy} from '../assets/city.js';

test('叡山電鉄の4駅が路線・図上座標・緯度経度に登録され検索可能', () => {
  const eiden = lines.find(l => l.name === '叡山電鉄');
  assert.ok(eiden);
  for (const id of ['mototanaka', 'chayama', 'ichijoji', 'shugakuin']) {
    assert.ok(byId[id], id);
    assert.ok(eiden.ids.includes(id), id);
    assert.ok(Array.isArray(xy[id]) && xy[id].length === 2, id);
    assert.ok(stations.some(s => s.id === id && s.kana.includes('えいざんでんてつ')), id);
  }
});

test('叡山電鉄各駅と市バス北8号の経路比較が計算できる', () => {
  const moto = options('mototanaka');
  assert.equal(moto.length, 1);
  assert.equal(moto[0].cost, 450);
  assert.equal(moto[0].ride, 15);

  const chayama = options('chayama');
  assert.equal(chayama[0].cost, 450);
  assert.equal(chayama[0].ride, 17);

  const ichi = options('ichijoji');
  assert.equal(ichi[0].cost, 450);
  assert.equal(ichi[0].ride, 19);

  const shuga = options('shugakuin');
  assert.equal(shuga.length, 2);
  const bus = shuga.find(r => r.id === 'shugakuin-base');
  const eiden = shuga.find(r => r.id === 'shugakuin-eiden');
  assert.equal(bus.cost, 230);
  assert.equal(eiden.cost, 450);
  assert.equal(eiden.savedRound, -440);
});

test('出町柳発の4駅は公式普通運賃220円で、市バス4号と合わせ片道450円',()=>{
  assert.equal(sources.eidenFare[1],'https://eizandensha.co.jp/guide/fare/');
  assert.deepEqual(eidenFromDemachiFare,{mototanaka:220,chayama:220,ichijoji:220,shugakuin:220});
  for(const id of Object.keys(eidenFromDemachiFare)){
    const r=options(id).find(record=>record.title.includes('叡山電鉄'));
    assert.ok(r,id);
    assert.equal(r.cost,450,id);
    assert.equal(r.round,900,id);
    assert.equal(r.transfer,1,id);
    assert.ok(r.note.includes('220円'),id);
  }
  assert.equal(options('shugakuin').find(r=>r.id==='shugakuin-base').round,460);
});
