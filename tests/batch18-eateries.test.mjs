import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {shops18} from '../data/food-18.js';
import {options,total} from '../assets/model.js';
import {matches,mealPrice,priceInfo,matchingMeal} from '../assets/food.js';
import {accessFor,accessSummary,transitDetail} from '../assets/food-transit.js';

const all=places.map(p=>({...p,...prices[p.id]}));
const shop=id=>all.find(p=>p.id===id);

test('Batch 18 の個人店17店が重複なく登録され、全店が経路検索と降車案内へ繋がる',()=>{
  assert.equal(shops18.length,17);
  assert.equal(all.filter(p=>p.category==='食事').length,142);
  for(const s of shops18){
    const p=shop(s.id);
    assert.ok(p,s.id);
    assert.match(p.osmId,/^[nw][1-9]\d*$/,s.id);
    const routes=options(p.area);
    assert.ok(routes.length>0,s.id+' has routes for area '+p.area);
    const a=accessFor(p);
    assert.ok(a&&a.service&&a.stop,s.id);
    assert.ok(accessSummary(p).includes(a.stop),s.id);
    assert.ok(transitDetail(p).includes('travelmode=walking'),s.id);
  }
});

test('叡電沿線の新店を選択すると松ヶ崎からの叡電・北8号経路と一食合計が計算できる',()=>{
  const dhaulagiri=shop('food-dhaulagiri-ichijoji');
  assert.equal(dhaulagiri.area,'ichijoji');
  const ichijojiRoutes=options(dhaulagiri.area);
  assert.ok(ichijojiRoutes.some(r=>r.id==='ichijoji-base'&&r.cost===510&&r.round===1020));
  const lunch=matchingMeal(dhaulagiri,{mealDay:'1',mealTime:'12:00',budget:'800'});
  assert.equal(mealPrice(lunch),700);
  assert.equal(total(lunch,ichijojiRoutes.find(r=>r.id==='ichijoji-base')),1720);

  const golira=shop('food-golira');
  assert.equal(golira.area,'mototanaka');
  const motoRoutes=options(golira.area);
  assert.ok(motoRoutes.some(r=>r.id==='mototanaka-base'&&r.cost===450&&r.round===900));
  assert.equal(mealPrice(golira),900);

  const kobayashiya=shop('food-kobayashiya');
  assert.equal(kobayashiya.area,'shugakuin');
  const shugakuinRoutes=options(kobayashiya.area);
  assert.ok(shugakuinRoutes.some(r=>r.id==='shugakuin-base'&&r.cost===230&&r.round===460));
  assert.ok(shugakuinRoutes.some(r=>r.id==='shugakuin-eiden'&&r.cost===510&&r.round===1020));
  assert.equal(total(kobayashiya,shugakuinRoutes[0]),null);
});

test('百万遍 大力餅の公式通常価格と、取材・過去価格店の予算分離',()=>{
  const dairiki=shop('food-dairiki-hyaku');
  assert.equal(priceInfo(dairiki).kind,'verified');
  assert.equal(mealPrice(dairiki),570);
  assert.ok(matches(dairiki,{scope:'all',budget:'500to800',mealDay:'1',mealTime:'12:00'},'matsu'));
  assert.equal(matches(dairiki,{scope:'all',budget:'500to800',mealDay:'0',mealTime:'12:00'},'matsu'),false);

  for(const id of ['food-tengu-mototanaka','food-sennari','food-tatsuki','food-kitaoji-curry','food-ryujin']){
    const p=shop(id);
    assert.equal(mealPrice(p),null,id);
    assert.equal(matches(p,{scope:'all',budget:'1000',includeReference:true},'matsu'),false,id);
  }
});
