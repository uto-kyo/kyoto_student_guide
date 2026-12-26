import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {shops14,prices14} from '../data/food-14.js';
import {accessFor,transitDetail} from '../assets/food-transit.js';
import {matches,matchingMeal,foodNotes,benefits} from '../assets/food.js';
import {unavailable,total} from '../assets/model.js';

const [campus,udon,curry,pasta]=shops14.map(p=>({...p,...prices14[p.id]}));
const meal=(p,mealDay,mealTime,find)=>matchingMeal(p,{mealDay,mealTime,find});
const price=(p,at='2027-01-07T12:00')=>total(p,{round:0},'price',0,at);
test('寒梅館の平日800円と時限の休業。学割・特別企画は加算しない',()=>{
  assert.equal(campus.priceSource,'https://hamac-de-paradis-kanbaikan.jp/restaurant/lunch_w.pdf');
  assert.match(campus.conditions,/一般の方も利用可/);
  for(const url of [campus.facilitySource,campus.closure.source]){
    assert.equal(new URL(url).hostname,'www.doshisha.ac.jp');
    assert.ok(foodNotes(campus).includes(url));
  }
  for(const d of [1,2,3,4,5]){
    assert.deepEqual(['10:59','11:00','15:29','15:30'].map(t=>price(meal(campus,d,t))),[null,800,800,null]);
  }
  for(const d of [6,0])assert.equal(price(meal(campus,d,'12:00')),null);
  const p=meal(campus,4,'12:00');
  for(const [date,value] of [['2026-12-24T12:00',800],['2026-12-25T00:00',null],
    ['2027-01-06T23:59',null],['2027-01-07T00:00',800]]){
    assert.equal(price(p,date),value);
    assert.equal(price(prices14[campus.id],date),value);
    assert.equal(unavailable(p,date),value?'':'2027-01-06まで休業');
  }
  assert.equal(campus.items.length,1);
  assert.deepEqual(benefits(campus,'2026-12-15'),[]);
});
test('出町柳に移転したごん蔵は昼の主食のみ。休業日・夜・追加料金を除外',()=>{
  assert.equal(udon.address,'京都市上京区青龍町229-3');
  assert.equal(udon.priceSource,'https://gonzo-kyoto.com/lunch/');
  for(const find of ['京きざみ揚げうどん','特製玉子とじうどん']){
    for(const d of [0,1,2,3,4,5,6]){
      const values=['11:29','11:30','14:59','15:00','18:00'].map(t=>price(meal(udon,d,t,find)));
      assert.deepEqual(values,d===2?Array(5).fill(null):[null,950,950,null,null]);
    }
  }
  assert.ok(!matches(udon,{scope:'all',budget:'500to800'},'demachi'));
});
test('共通メニューは参考のみ。単品の昼提供が不明なら曜日か時刻の片方でも除外',()=>{
  assert.equal(curry.reference.amount,869);
  assert.equal(price(curry),null);
  const f={scope:'all',budget:'1000',includeReference:true};
  assert.ok(matches(curry,f,'kita'));
  assert.ok(!matches(curry,{...f,includeReference:false},'kita'));
  assert.ok(!matches(curry,{...f,timedOnly:true},'kita'));
  for(const i of pasta.items){
    assert.equal(price(meal(pasta,'','',i.unit)),1100);
    for(const [day,time] of [[1,''],['','12:00'],[3,'12:00']])assert.equal(price(meal(pasta,day,time,i.unit)),null);
  }
});
test('4店の出典・路線・最終区間・検索。町域中心を徒歩目的地にしない',()=>{
  for(const [p,host,stop,line,min,code] of [
    [campus,'hamac-de-paradis-kanbaikan.jp','今出川駅','地下鉄烏丸線',1,'26102010015'],
    [udon,'gonzo-kyoto.com','出町柳駅','鴨東線',6,'26102011028'],
    [curry,'earth-cafe.net','北大路駅','地下鉄烏丸線',3,'26101012008'],
    [pasta,'rinya-hyakumanbenten.owst.jp','出町柳駅','鴨東線',8]
  ]){
    const a=accessFor(p);
    assert.deepEqual([p.checked,p.located,p.walk,p.perks],['2026-12-27','2026-12-27',null,[]]);
    assert.deepEqual([a.stop,a.service.line,a.walk],[stop,line,'徒歩約'+min+'分']);
    for(const src of [p.source,a.source,p.priceSource||p.reference.source])assert.equal(new URL(src).hostname,host);
    assert.equal(new URL(a.service.source).hostname,line==='鴨東線'?'www.keihan.co.jp':'www2.city.kyoto.lg.jp');
    if(code)assert.ok(p.areaOnly&&!p.osmId&&p.positionSource.endsWith('/'+code+'.html'));
    const url=new URL(transitDetail(p).match(/href="([^"]+)"/)[1].replaceAll('&#38;','&'));
    assert.equal(url.searchParams.get('destination'),p.name+' '+p.address);
    for(const find of [stop,line,p.name,p.address])assert.ok(matches(p,{scope:'all',find},'ima'),find);
  }
});
test('凜屋の店舗地図の指定点と建物の代表点を同一の輪郭で照合',()=>{
  const data=JSON.parse(readFileSync(new URL('../data/geo/3502-13577.json',import.meta.url)));
  const [,,,xy]=data.find(([id,type])=>'w'+id===pasta.osmId&&type==='building');
  for(const [x,y] of [[96300,92415],[(pasta.lng-135.77)*1e7,(pasta.lat-35.02)*1e7]]){
    let inside=false;
    for(let i=0,j=xy.length-2;i<xy.length;j=i,i+=2){
      if((xy[i]>y)!==(xy[j]>y)&&x<(xy[j+1]-xy[i+1])*(y-xy[i])/(xy[j]-xy[i])+xy[i+1])inside=!inside;
    }
    assert.ok(inside);
  }
});
