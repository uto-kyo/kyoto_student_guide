import test from 'node:test';
import assert from 'node:assert/strict';
import {options} from '../assets/model.js';
import {byId,lines,sources} from '../data/stations.js';

test('清水五条は京阪停車種別を指定し、バスと京阪の実運賃を足す',()=>{
 const id='kiyomizu-gojo';
 const [r]=options(id);
 assert.equal(byId[id].code,'KH38');
 assert.ok(lines.find(l=>l.name==='京阪').ids.includes(id));
 assert.deepEqual(r.path,['matsu','demachi','sanjo','gion',id]);
 assert.deepEqual([r.cost,r.round,r.ride,r.transfer],[530,1060,23,1]);
 assert.match(r.note,/特急は通過/);
 assert.match(r.note,/準急11分の例/);
 assert.equal(sources.kiyomizuKeihanFare[1],'https://www.keihan.co.jp/traffic/station/assets/pdf/fare/161.pdf');
 assert.ok(r.refs.includes('kiyomizuKeihan'));
});
