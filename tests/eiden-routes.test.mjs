import test from 'node:test';
import assert from 'node:assert/strict';
import {stations,byId,lines} from '../data/stations.js';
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
  assert.equal(ichi[0].cost, 510);
  assert.equal(ichi[0].ride, 19);

  const shuga = options('shugakuin');
  assert.equal(shuga.length, 2);
  const bus = shuga.find(r => r.id === 'shugakuin-base');
  const eiden = shuga.find(r => r.id === 'shugakuin-eiden');
  assert.equal(bus.cost, 230);
  assert.equal(eiden.cost, 510);
  assert.equal(eiden.savedRound, -560);
});
