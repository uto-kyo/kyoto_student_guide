import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {foodNotes,matches,matchingMeal,priceInfo,budgetPrice} from '../assets/food.js';
import {accessFor} from '../assets/food-transit.js';
import {total} from '../assets/model.js';

const shop=key=>{
  const id='food-'+key;
  return {...places.find(p=>p.id===id),...prices[id]};
};
const find=(p,find,f={})=>matches(p,{scope:'all',find,...f},'matsu');
test('下鴨・高野の代表点を収録済みのOSM建物と照合。停留所と館内の徒歩を区別',()=>{
  for(const [key,stop,walk] of [['minamoto','植物園前','徒歩約1分'],['shiomi-tonton','下鴨東本町',''],['maru-rakuhoku','高野橋東詰','']]){
    const p=shop(key),a=accessFor(p);
    const y=Math.floor(p.lat*100),x=Math.floor(p.lng*100);
    const data=JSON.parse(readFileSync(new URL(`../data/geo/${y}-${x}.json`,import.meta.url)));
    const [,,,xy]=data.find(([w,k])=>'w'+w===p.osmId&&k==='building');
    const mid=(base,i)=>{
      const values=xy.filter((_,j)=>j%2===i);
      return (base*100000+(Math.min(...values)+Math.max(...values))/2)/1e7;
    };
    assert.deepEqual([p.lat,p.lng],[mid(y,0),mid(x,1)]);
    assert.deepEqual([a.stop,a.walk,p.walk,p.perks],[stop,walk,null,[]]);
    assert.deepEqual(a.lines.map(l=>l.number),[206,204]);
    for(const q of [p.name,p.address,stop,'市バス２０４号系統 '+stop,'206系統'+stop])assert.ok(find(p,q),q);
    assert.equal(find(p,'204系統熊野神社前'),false);
  }
  assert.match(accessFor(shop('maru-rakuhoku')).via,/施設まで.*館内は別/);
});
test('価格不明・資料間の相違・過去メニューは商品名検索や利用資格で通常額に変わらない',()=>{
  for(const [key,term,label] of [
    ['minamoto','衣笠丼','価格未確認'],['shiomi-tonton','天津飯','資料間で相違'],
    ['shiomi-tonton','ヤキメシ','資料間で相違'],['hiryu','中華そば','過去の掲載'],
    ['hiryu','フライングドラゴン','過去の掲載'],['hiryu','つけめん','過去の掲載']
  ]){
    const p=shop(key);
    assert.ok(find(p,term,{budget:'unknown'}));
    for(const audience of ['','student','kyotoCoop']){
      const f={audience,find:term,includeReference:true,budget:'1000'};
      const row=matchingMeal(p,f);
      assert.ok(row.unit.includes(term),term);
      assert.equal(priceInfo(row).label,label);
      assert.equal(budgetPrice(row,true),null);
      assert.equal(find(p,term,f),false);
      assert.equal(total(row,{round:520}),null);
    }
  }
  const p=shop('shiomi-tonton');
  assert.equal(p.evidence.amount,770);
  assert.ok(foodNotes(p).includes(p.evidence.alternate));
  assert.equal(find(p,'天津飯',{budget:'500to800',includeReference:true}),false);
});
test('洛北は支店メニューで並590円を確認、通常時に予算と合計を照合',()=>{
  const p={...shop('maru-rakuhoku'),closure:null};
  assert.equal(p.reference,undefined);
  assert.equal(budgetPrice(p),590);
  for(const budget of ['589','590','500to800']){
    for(const includeReference of [true,false]){
      assert.equal(find(p,'きつねうどん',{budget,includeReference}),budget!=='589');
    }
  }
  assert.equal(total(p,{round:0}),590);
});
