import test from 'node:test';
import assert from 'node:assert/strict';
import {routes} from '../data/routes.js';
import {prices} from '../data/prices.js';
import {options,total,expired} from '../assets/model.js';
const kawara=options('kawara');
const find=(id,passes={})=>options(routes.find(r=>r.id===id)?.end,passes).find(r=>r.id===id);
test('四条地下道と阪急で乗車・構内・待ちを区別',()=>{
  const r=find('kawara-shijo'),h=find('kawara-base');
  assert.deepEqual([h.cost,h.round,h.minutes,h.wait,h.inside],[430,860,32,8,8]);
  assert.deepEqual([r.save,r.savedRound,r.minutes,r.extra,r.outside],[170,340,35,3,13]);
});
test('区界と同額',()=>{
  assert.equal(find('ima-kura').save,40);
  for(const id of ['kyoto-gojo','oike-maru','kita-kitayama'])assert.equal(find(id).save,0);
  assert.equal(find('kyoto-gojo').optimal,false);
  assert.equal(find('sanjo-city').save,30);
});
test('独立した徒歩・追加時間条件',()=>{
  for(const n of [5,10,20]){
    assert.equal(options('kawara',{}, {walk:n}).some(r=>r.via==='shijo'),n>=13);
    assert.equal(options('kawara',{}, {extra:n}).some(r=>r.via==='shijo'),true);
  }
  assert.deepEqual(options('kawara',{}, {walk:5,extra:5}).map(r=>r.id),['kawara-base']);
});
test('実負担・並び順・パレート判定',()=>{
  assert.equal(options('kawara',{}, {order:'cheap'})[0].mode,'bus');
  assert.equal(options('kawara',{}, {order:'fast'})[0].base,true);
  assert.equal(kawara[0].via,'shijo');
  assert.equal(options('kawara',{}, {order:'crowd'})[0].via,'shijo');
  assert.equal(find('kawara-shijo',{'kawara-base':0}).savedRound,-520);
  assert.equal(options('kawara',{'kawara-base':0},{pareto:true}).length,1);
});
test('自転車の駐輪は当日1回',()=>{
  const r=find('demachi-bike');
  assert.deepEqual([r.cost,r.round,r.savedRound],[0,150,310]);
  assert.equal(total(prices.demachiza,r),1150);
});
test('同条件料金・追加額・不明・期限',()=>{
  const p=prices['jankara-kawa'],h=find('kawara-base'),d='2026-12-17T12:00';
  assert.equal(total(p,h,'price',0,d),1020);
  assert.equal(total(p,find('kawara-shijo'),'member',50,d),700);
  assert.equal(total(prices['jankara-kyoto'],find('kyoto-base'),'regular',0,d),950);
  assert.equal(expired(p,d.slice(0,10)),false);
  assert.equal(total(p,h,'price',0,'2026-12-18T12:00'),null);
  assert.equal(total({...p,surcharge:null},h,'price',0,d),null);
  assert.equal(total(prices['saiz-kawa'],h),null);
});
test('全経路の合計と差額の整合性',()=>{
  for(const {id,end} of routes){
    const r=find(id),base=options(end).find(x=>x.base);
    assert.equal(r.minutes,r.ride+r.inside+r.outside+r.wait);
    assert.equal(r.round,2*r.cost+(r.parking||0));
    assert.equal(r.round+r.savedRound,base.round);
    assert.equal(r.minutes-r.extra,base.minutes);
  }
});
