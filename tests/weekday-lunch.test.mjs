import {test} from 'node:test';
import assert from 'node:assert/strict';
import {shops15,prices15} from '../data/food-15.js';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {accessFor,transitDetail,comparisonNote} from '../assets/food-transit.js';
import {matches,matchingMeal,benefits,foodNotes,priceInfo} from '../assets/food.js';
import {total,unavailable,fareChoices} from '../assets/model.js';

const p={...shops15[0],...prices15['food-fucho']};
const filter={scope:'all',mealDay:1,mealTime:'12:00',budget:'500to800',timedOnly:true};
const choose=(f={})=>matchingMeal(p,{...filter,...f});
const cost=(item,at='2026-12-28T12:00')=>total(item,{round:0},'price',0,at);
const fix=(t,now)=>t.mock.timers.enable({apis:['Date'],now:new Date(now)});
test('府庁食堂の一般料金は税込組合員価格の110％。一般・学生・京大生協で同額',t=>{
  fix(t,'2026-12-28T03:00:00Z');
  assert.equal(p.id,'food-fucho');
  assert.equal(p.source,'https://fucho.u-coop.net/service/restaurant/');
  assert.equal(p.priceSource,p.source);
  assert.deepEqual([p.items.length,p.checked,p.located],[3,'2026-12-27','2026-12-27']);
  assert.ok(foodNotes(p).includes(p.facilitySource));
  assert.ok(foodNotes(p).includes(p.closure.source));
  assert.deepEqual(benefits(p),[]);
  for(const [find,member] of [['普通のカレー',480],['カツカレー（中',600],['カツカレー（大',700]]){
    for(const audience of ['','student','kyotoCoop']){
      const meal=choose({find,audience,affiliation:'visitor'});
      assert.equal(meal.applied,undefined);
      assert.equal(meal.surcharge,0);
      assert.equal(cost(meal)*10,member*11);
      assert.match(priceInfo(meal).label,/一般価格・計算額.*11:30〜13:30/);
    }
  }
});
test('通常週の昼のみ。時刻の端点・土日を予算と往復試算の両方で検証',t=>{
  fix(t,'2027-01-07T03:00:00Z');
  for(const mealDay of [0,1,2,3,4,5,6]){
    for(const mealTime of ['11:29','11:30','12:00','13:29','13:30','17:30']){
      const ok=mealDay>=1&&mealDay<=5&&mealTime>='11:30'&&mealTime<'13:30';
      const f={...filter,mealDay,mealTime};
      assert.equal(matches(p,f,'maru'),ok);
      for(const via of fareChoices('maru')){
        assert.equal(total(choose(f),via),ok?1048:null);
        assert.equal(total(choose({...f,find:'カツカレー（大'}),via,'price',20),ok?1310:null);
      }
    }
  }
});
test('府庁と寒梅館の休業境界は別。日本の日付が変わると一覧と合計も切り替わる',t=>{
  fix(t,'2026-12-24T03:00:00Z');
  const h={...places.find(x=>x.id==='food-kanbaikan'),...prices['food-kanbaikan']};
  for(const [utc,expected] of [
    ['2026-12-24T14:59:59Z',[528,800]],['2026-12-24T15:00:00Z',[528,null]],
    ['2026-12-28T14:59:59Z',[528,null]],['2026-12-28T15:00:00Z',[null,null]],
    ['2027-01-03T14:59:59Z',[null,null]],['2027-01-03T15:00:00Z',[528,null]],
    ['2027-01-06T15:00:00Z',[528,800]]
  ]){
    t.mock.timers.setTime(Date.parse(utc));
    for(const [idx,shop] of [p,h].entries()){
      const sel=matchingMeal(shop,filter);
      assert.equal(matches(shop,filter,'maru'),expected[idx]!==null,utc);
      assert.equal(total(sel,{round:0}),expected[idx],utc);
      assert.equal(Boolean(unavailable(sel)),expected[idx]===null,utc);
      if(expected[idx]===null)assert.equal(priceInfo(sel).value,'');
    }
  }
});
test('204号系統の降車地点と徒歩リンク。府庁までの時間を食堂までと解釈しない',()=>{
  const a=accessFor(p);
  assert.deepEqual([a.route,a.stop,a.walk],['京都市交通局 京都市バス 204号系統','文化庁前・府庁前','']);
  assert.equal(a.via,'府庁まで徒歩約5分・構内は別');
  assert.ok(a.service.stops.includes('丸太町京阪前'));
  assert.equal(a.source,'https://www.pref.kyoto.jp/access.html');
  assert.equal(a.service.source,'https://www2.city.kyoto.lg.jp/kotsu/busdia/keitou/kto/20400.htm');
  assert.match(comparisonNote(p),/丸太町駅.*別途乗車分は含みません/);
  assert.ok(p.areaOnly&&!p.osmId&&p.positionSource.endsWith('/26102013016.html'));
  assert.deepEqual([p.lat,p.lng,p.walk],[35.021369,135.75565,null]);
  const url=new URL(transitDetail(p).match(/href="([^"]+)"/)[1].replaceAll('&#38;','&'));
  assert.equal(url.searchParams.get('destination'),p.name+' '+p.address);
  const search=find=>matches(p,{scope:'all',find},'maru');
  for(const query of ['グリーンスポット','府庁生協','カツカレー','文化庁前・府庁前','２０４号系統文化庁前','地下鉄烏丸線 丸太町駅'])assert.ok(search(query),query);
  for(const query of ['京都バス文化庁前','206系統文化庁前','高野橋東詰'])assert.ok(!search(query),query);
});
