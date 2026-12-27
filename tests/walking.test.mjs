import test from 'node:test';
import assert from 'node:assert/strict';
import {departure,options,crowdNote} from '../assets/model.js';
import {footpaths} from '../data/footpaths.js';
import {toDoor,explore} from '../assets/explore.js';
import {routes} from '../data/routes.js';
const one=(id,f)=>options(id.split('-')[0],{},f).find(r=>r.id===id);
test('平日8時の初乗り、土休ダイヤ、乗換待ちと構内時間',()=>{
  assert.equal(departure('rail',0,482),482);
  assert.equal(departure('rail',1,482),483);
  assert.equal(departure('bus',2,484),501);
  assert.equal(departure('bus',0,503),532);
  const a=one('kawara-base',{time:'480',connection:'8'});
  assert.deepEqual([a.initialWait,a.connection,a.inside,a.minutes],[0,8,8,32]);
  assert.equal(one('kawara-bus',{time:'480'}).initialWait,18);
});
test('地下道の信号は加えず、地上の歩速・待ち・乗車差を分離',()=>{
  const f={time:'480',speed:'60',signal:'2'};
  const a=one('ima-kura',f);
  assert.deepEqual([a.outside,a.signal,a.minutes,a.extra],[15,2,27,15]);
  assert.equal(one('kawara-shijo',f).signal,0);
  assert.equal(one('ima-kura',{...f,speed:'90'}).outside,10);
  assert.equal(one('kawara-bus',{time:'495',speed:'60'}).initialWait,2);
});
test('注意情報は条件に依存し、方向の異なる混雑を転用しない',()=>{
  const bus=one('kawara-bus',{}),rail=one('kawara-base',{});
  assert.equal(crowdNote(bus,{time:'480'}).status,'注意情報あり');
  assert.equal(crowdNote(bus,{time:'720'}).status,'混雑未確認');
  assert.equal(crowdNote(rail,{time:'480'}).status,'混雑未確認');
});
test('57経路に拡張後も、既存と重ならない手前駅案に絞る',()=>{
  assert.equal(routes.length,57);
  const k=explore('kyoto');
  assert.ok(k.some(r=>r.title.includes('烏丸御池')&&r.cost===260));
  assert.ok(k.every(r=>!r.title.startsWith('地下鉄で四条')));
  assert.equal(explore('kyoto',{},{walk:5}).length,0);
  assert.ok(explore('kawara').some(r=>r.title.includes('烏丸御池')));
});
test('時刻の選択範囲で初乗りの時刻表が尽きない',()=>{
  for(let time=420;time<1200;time+=15)for(const day of [0,1,2]){
    for(const mode of ['rail','bus'])assert.ok(departure(mode,day,time+5)>=time+5);
  }
});
test('地上の実形状が同じ出口に接続するときだけ店舗まで合算する',()=>{
  const shop=footpaths.find(f=>f.id==='kawa');
  const rows=toDoor('kawara',shop,{},{signal:'2'});
  assert.deepEqual(rows.map(r=>[r.cost,r.meters,r.minutes]),[[430,102,36],[260,995,38]]);
  assert.equal(toDoor('kawara',footpaths.find(f=>f.id==='kawa-alt'),{},{}).length,1);
});
