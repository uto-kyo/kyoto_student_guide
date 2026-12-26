import test from 'node:test';
import assert from 'node:assert/strict';
import {shops16,prices16} from '../data/food-16.js';
import {matches,matchingMeal,priceInfo,foodNotes,foodFilters} from '../assets/food.js';
import {accessFor,comparisonNote,transitDetail} from '../assets/food-transit.js';
import {total,unavailable} from '../assets/model.js';

const rows=shops16.map(p=>({...p,...prices16[p.id]}));
const [lower,east,station,box]=rows;
const noon={scope:'all',mealDay:1,mealTime:'12:00',budget:'700'};
test('北大路通の3支店は別の店舗番号。基本カレーは全国統一額で、一般も学生も同じ',()=>{
  assert.equal(new Set(rows.map(p=>p.address)).size,4);
  assert.match(foodFilters(noon),/yen700/);
  for(const [i,p] of [lower,east,station].entries()){
    assert.equal(p.source,'https://tenpo.ichibanya.co.jp/map/'+[1075,2761,1341][i]+'/');
    for(const url of [p.priceSource,p.pricingPolicy,p.exceptions])assert.ok(foodNotes(p).includes(url));
    for(const audience of ['','student','kyotoCoop']){
      const record=matchingMeal(p,{...noon,audience});
      assert.equal(record.price,646);
      assert.equal(record.applied,undefined);
      assert.equal(total(record,{round:440},'price',20),1106);
      assert.equal(matches(p,{...noon,audience,perk:'student'}),false);
    }
    assert.equal(matches(p,{...noon,budget:'645'}),false);
    assert.equal(matches(p,{...noon,budget:'646'}),true);
  }
});
test('通常営業と商品の提供時刻は別。提供時間限定検索に入れない',()=>{
  for(const p of rows){
    for(const mealDay of [1,2,3,4,5]){
      const f={...noon,mealDay,budget:'1000'};
      assert.equal(matches(p,f),true);
      assert.match(priceInfo(matchingMeal(p,f)).label,/提供時刻未確認/);
      assert.equal(matches(p,{...f,timedOnly:true}),false);
      assert.equal(matches(p,{...f,mealTime:'10:59'}),false);
      assert.equal(matches(p,{...f,mealTime:'11:00'}),true);
      assert.equal(matches(p,{...f,mealTime:'24:00'}),false);
    }
    assert.equal(p.closure,undefined);
    assert.match(p.hours,/年末年始.*未確認/);
    const end=p===box?'17:00':p===lower?'22:00':'23:00';
    const late=matchingMeal(p,{...noon,mealTime:end});
    assert.equal(unavailable(late),'通常営業時間外');
    assert.equal(total(late,{round:0}),null);
  }
});
test('上賀茂は値上げ後の持ち帰りだけ。旧価格・休止品・イートインを予算に入れない',()=>{
  assert.deepEqual(box.items.map(i=>i.regular),[900,900]);
  assert.match(box.conditions,/12月1日改定/);
  assert.match(box.conditions,/売り切れ次第終了/);
  assert.ok(foodNotes(box).includes(box.eatInSource));
  for(const budget of ['700','500to800','899'])assert.equal(matches(box,{...noon,budget}),false);
  for(const mealDay of [6,0])assert.equal(matches(box,{...noon,budget:'1000',mealDay}),false);
  const nori=matchingMeal(box,{...noon,find:'のり弁当',audience:'student'});
  assert.equal(nori.selected,'nori');
  assert.equal(total(nori,{round:440}),1340);
});
test('市バスと鉄道の徒歩根拠を分け、町中心を徒歩の目的座標に使わない',()=>{
  for(const [p,find,stop,walk] of [[lower,'２０４系統洛北高校前','洛北高校前',''],[east,'市バス5号系統一乗寺木ノ本町','一乗寺木ノ本町',''],[station,'地下鉄烏丸線北大路駅','北大路駅','徒歩約1分'],[box,'地下鉄烏丸線北山駅','北山駅','徒歩約10分']]){
    const a=accessFor(p);
    assert.equal(a.service.operator,'京都市交通局');
    assert.equal(a.stop,stop);
    assert.equal(a.walk,walk);
    assert.equal(matches(p,{scope:'all',find}),true);
    assert.equal(p.walk,null);
    assert.ok(p.areaOnly&&!p.osmId&&p.pinName);
    assert.ok(transitDetail(p).includes(encodeURIComponent(p.address)));
    assert.ok(!transitDetail(p).includes(String(p.lat)));
    if(!walk)assert.match(comparisonNote(p),/別途乗車分/);
  }
  assert.equal(matches(lower,{...noon,find:'京都バス204系統洛北高校前'}),false);
});
