import test from 'node:test';
import assert from 'node:assert/strict';
import {byId,lines} from '../data/stations.js';
import {xy} from '../assets/city.js';
import {options} from '../assets/model.js';
import {places} from '../data/places.js';
import {foodContext,hasFareAnchor,accessFor} from '../assets/food-transit.js';

test('烏丸線南の公式4駅は乗換なしで九条・十条・くいな橋・竹田の順に停車',()=>{
 const fixtures=[['karasuma-kujo','K12',290,19],['karasuma-jujo','K13',290,21],['kuinabashi','K14',330,23],['karasuma-takeda','K15',330,24]];
 assert.deepEqual(lines[0].ids.slice(-4),fixtures.map(([id])=>id));
 fixtures.forEach(([id,code,yen,mins],i)=>{
   const [r]=options(id);
   assert.deepEqual([byId[id].code,r.cost,r.round,r.ride,r.transfer],[code,yen,yen*2,mins,0]);
   assert.deepEqual(r.path.slice(9),['kyoto',...fixtures.slice(0,i+1).map(([id])=>id)]);
   assert.ok(xy[id].length===2);
 });
 assert.match(options('karasuma-jujo')[0].note,/近鉄の十条とは別/);
 assert.match(options('karasuma-takeda')[0].note,/追加運賃は含みません/);
});
test('烏丸線の真正な降車駅だけに新店舗6店を紐付けて比較',()=>{
 for(const [key,id,name] of [['yoshinoya-takedakubo','kuinabashi','くいな橋'],['sukiya-ryudai','kuinabashi','くいな橋'],['ohsho-fukakusa-takeda','kuinabashi','くいな橋'],['sato-takeda','karasuma-takeda','竹田'],['ramenfuji-honten','karasuma-jujo','十条'],['soba-takumiya-kamitoba','karasuma-jujo','十条']]){
   const p=places.find(p=>p.id==='food-'+key);
   assert.equal(foodContext(p,'matsu'),id);assert.ok(hasFareAnchor(p));assert.equal(accessFor(p).stop,name+'駅');assert.equal(p.walk,null);
 }
});
