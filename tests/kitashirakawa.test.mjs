import test from 'node:test';
import assert from 'node:assert/strict';
import {shops12,prices12} from '../data/food-12.js';
import {prices} from '../data/prices.js';
import {places} from '../data/places.js';
import {priceInfo,matchingMeal,matches,foodNotes} from '../assets/food.js';
import {accessFor,transitDetail,matchesAccess} from '../assets/food-transit.js';
import {total} from '../assets/model.js';

const [meien,kyoya]=shops12.map(p=>({...p,...prices12[p.id]}));
const search=(p,opts)=>matches(p,{scope:'all',...opts},'demachi');
const amount=(p,opts)=>total(matchingMeal(p,opts),{round:0});
test('通常の炒飯2品は1店。昼の提供を明記した定食の曜日・時刻を転用しない',()=>{
  for(const [find,yen] of [['ガーリックチャーハン',680],['キムチチャーハン',780]]){
    assert.equal(amount(meien,{find}),yen);
    assert.match(priceInfo(matchingMeal(meien,{find})).label,/提供日時未確認/);
    assert.ok(search(meien,{find,budget:'500to800'}));
    for(const opts of [{mealDay:0},{mealDay:'1'},{mealTime:'12:00'},{mealDay:'5',mealTime:'18:00'}]){
      assert.equal(amount(meien,{find,...opts}),null);
      assert.equal(search(meien,{find,...opts,budget:'500to800',includeReference:true}),false);
    }
  }
  assert.equal(search(meien,{genre:'定食',budget:'800'}),false);
  for(let mealDay=0;mealDay<7;mealDay++){
    const lunch={mealDay,mealTime:'12:00'};
    assert.equal(search(meien,{...lunch,budget:'800'}),false);
    assert.equal(amount(meien,lunch),1080);
    assert.equal(amount(meien,{...lunch,find:'ガーリック'}),null);
    assert.deepEqual(['10:59','11:00','13:59','14:00','16:59','17:00','21:59','22:00']
      .map(mealTime=>amount(meien,{mealDay,mealTime})),[null,1080,1080,null,null,1080,1080,null]);
  }
});
test('京焚は水〜日。小うどんや小丼の価格を数えず、異なる注文締切は早い時刻まで',()=>{
  for(const [find,yen] of [['かけうどん',910],['ざるうどん',960]]){
    assert.deepEqual([0,1,2,3,4,5,6].map(mealDay=>amount(kyoya,{mealDay,mealTime:'12:00',find})),[yen,null,null,yen,yen,yen,yen]);
    assert.deepEqual(['10:59','11:00','18:59','19:00'].map(mealTime=>amount(kyoya,{mealDay:3,mealTime,find})),[null,yen,yen,null]);
  }
  assert.equal(search(kyoya,{budget:'800'}),false);
});
test('町域の中心と店舗住所を区別し、価格資料の日付と照合日を併記',()=>{
  for(const [p,date,code,minutes] of [[meien,'2026-04-20','26103012009',3],[kyoya,'2026-07-27','26103012010',2]]){
    assert.equal(places.filter(q=>p.id===q.id).length,1);
    assert.equal(prices[p.id],prices12[p.id]);
    assert.equal(p.checked,p===kyoya?'2026-12-29':'2026-12-26');
    assert.equal(p.menuRecord.asOf,date);
    assert.ok(foodNotes(p).includes(date)&&foodNotes(p).includes(p.menuRecord.source));
    assert.ok(p.areaOnly&&!p.osmId&&p.positionSource.endsWith('/'+code+'.html'));
    assert.deepEqual([p.walk,p.perks,accessFor(p).walk],[null,[],'徒歩約'+minutes+'分']);
    for(const find of [p.name,p.address,'京都市バス２０３号系統 銀閣寺道'])assert.ok(search(p,{find}));
    const walk=new URL(transitDetail(p).match(/href="([^"]+)"/)[1].replaceAll('&#38;','&'));
    assert.equal(walk.searchParams.get('destination'),p.name+' '+p.address);
    assert.equal(walk.searchParams.get('origin'),'京都市バス 銀閣寺道 バス停 京都市');
  }
});
test('高野橋東詰は市バス204・206。京都バスおよび高野の時刻表へ誘導しない',()=>{
  const p=places.find(p=>p.id==='food-maru-rakuhoku');
  const html=transitDetail(p);
  assert.match(html,/京都市バス 高野橋東詰の行先を選ぶ/);
  assert.match(html,/hyperdia\/menu446\.htm/);
  assert.doesNotMatch(html,/kyotobus\.jp|menu445|のりば|行き/);
  for(const n of [204,206]){
    assert.ok(html.includes('/'+n+'00.htm'));
    for(const prefix of ['京都市バス','市バス','京都市交通局'])assert.ok(search(p,{find:prefix+n+'系統高野橋東詰'}));
    for(const find of ['京都バス'+n,'京都バス'+n+'系統高野橋東詰',n+'号高野','市バス高野','京都バス高野橋東詰'])assert.equal(search(p,{find}),false,find);
  }
  assert.equal(matchesAccess(p,'高野'),false);
  assert.ok(search(p,{find:'高野西開町'}));
});
