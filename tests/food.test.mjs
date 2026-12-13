import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {benefits,matches,mealPrice} from '../assets/food.js';
import {total,options} from '../assets/model.js';
const all=places.map(p=>({...p,...prices[p.id]}));
const find=f=>all.filter(p=>matches(p,{scope:'all',...f},'kawara'));
test('店舗の一食価格だけで上限を判定し、参考・条件付き価格を除外',()=>{
  assert.equal(find({}).length,30);
  assert.deepEqual(find({budget:'500'}).map(p=>p.id),['food-marugame-kyoto']);
  assert.equal(find({budget:'800'}).length,4);
  assert.equal(find({budget:'1000'}).length,4);
  assert.equal(find({budget:'unknown'}).length,26);
  assert.equal(find({budget:'800',genre:'弁当'}).length,1);
  assert.equal(find({budget:'500',genre:'丼'}).length,0);
  assert.equal(find({genre:'食べ放題',budget:'1000'}).length,0);
  for(const p of find({}).filter(p=>p.reference||p.historical)){
    assert.equal(mealPrice(p),null);
    assert.equal(total(p,{round:0}),null);
  }
});
test('特典・配布期間・利用期間と駅別の検索',()=>{
  assert.equal(find({perk:'おかわり'}).length,3);
  assert.equal(find({perk:'大盛無料'}).length,3);
  assert.equal(find({perk:'student',genre:'うどん'}).length,0);
  assert.equal(find({find:'松 屋'}).length,2);
  assert.equal(find({genre:'学食'}).length,6);
  assert.equal(find({find:'百万遍',perk:'おかわり'}).length,1);
  assert.equal(all.filter(p=>matches(p,{genre:'弁当'},'kawara')).length,0);
  const card=prices['food-kairiki-nijo'],vera=prices['food-vera'];
  assert.deepEqual(benefits(card,'2027-03-31'),['学割']);
  assert.deepEqual(benefits(card,'2027-04-01'),[]);
  assert.equal(card.validUntil,undefined);
  assert.deepEqual(benefits(vera,'2026-12-07'),['大学限定']);
  assert.deepEqual(benefits(vera,'2026-12-25'),[]);
});
test('同一条件の通常ラーメンを比較し、別商品の学割を差し引かない',()=>{
  const group=find({}).filter(p=>p.group==='asahi');
  assert.equal(group.length,2);
  for(const p of group){
    const r=options(p.area).find(r=>r.base);
    assert.equal(total(p,r),r.round+780);
    assert.equal(p.discount,undefined);
  }
});
