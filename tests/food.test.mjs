import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {benefits,matches,mealPrice,budgetPrice,priceInfo,selectMeal,matchingMeal} from '../assets/food.js';
import {total,options,fareChoices} from '../assets/model.js';
const all=places.map(p=>({...p,...prices[p.id]}));
const find=f=>all.filter(p=>matches(p,{scope:'all',...f},'kawara'));
const shop=id=>all.find(p=>p.id==='food-'+id);
test('持ち帰りの容器代・深夜加算・曜日別受取枠と松ヶ崎の徒歩予算',()=>{
  const cost=(id,mealDay,mealTime)=>mealPrice(matchingMeal(shop(id),{mealDay,mealTime}));
  for(const id of ['nakau-kita','nakau-kyoto']){
    assert.deepEqual(['04:59','05:00','21:59','22:00'].map(t=>cost(id,1,t)),[null,480,480,null]);
  }
  assert.equal(cost('ohsho-sanjo',0,'21:30'),null);
  assert.equal(cost('ohsho-sanjo',1,'21:30'),636);
  assert.equal(cost('ohsho-sai',5,'22:30'),636);
  assert.equal(cost('ohsho-sai',4,'22:30'),null);
  assert.equal(find({find:'大盛炒飯',budget:'800'}).length,0);
  assert.equal(find({find:'大盛炒飯',budget:'809'}).length,3);
  assert.equal(total(shop('kura-kitayama'),fareChoices('matsu')[0]),625);
  assert.equal(cost('gonbe',4,'12:00'),null);
  assert.equal(cost('motokame',5,'15:00'),null);
});
test('注文時間は開始を含み終了を含まない。時刻なしは限定表示、時間外は総額なし',()=>{
  for(const [id,before,start,last,end] of [
    ['shin-kita','07:29','07:30','10:59','11:00'],['shin-oike','07:29','07:30','10:59','11:00'],
    ['tanaka','11:29','11:30','13:59','14:00']]){
    const p=shop(id);
    assert.match(priceInfo(matchingMeal(p,{})).label,/時間限定/);
    for(const i of p.items)for(const mealTime of [before,start,last,end,'','25:00']){
      const f={mealTime,find:i.unit,budget:'2000',scope:'all',mealDay:'0'};
      const ok=[start,last,''].includes(mealTime);
      assert.equal(matches(p,f),ok);
      assert.equal(total(matchingMeal(p,f),{round:420}),ok?i.regular+420:null);
    }
  }
  const p=shop('shin-kita');
  const mixed={...p,items:[{...p.items[0],service:[{days:[1],opens:450,closes:660}]},
    {key:'all',unit:'通常',regular:800,surcharge:0}]};
  for(const [mealDay,mealTime,expected] of [['1','09:00',750],['0','09:00',800],['1','11:00',800]])
    assert.equal(mealPrice(matchingMeal(mixed,{mealDay,mealTime,budget:'800'})),expected);
  assert.equal(find({find:'得弁',mealTime:'18:00',budget:'800'}).length,2);
});
test('京大の所属と組合員価格を独立して判定',()=>{
  const p=shop('ku-650113');
  for(const affiliation of ['','visitor','kyoto'])for(const audience of ['','student','kyotoCoop']){
    for(const mealTime of ['10:59','11:00','11:29','11:30','12:59','13:00','13:59','14:00']){
      const f={mealDay:'6',mealTime,affiliation,audience,budget:'800',scope:'all'};
      const ok=audience==='kyotoCoop'&&mealTime>='11:00'&&mealTime<'14:00'&&
        (affiliation==='kyoto'||mealTime<'11:30'||mealTime>='13:00');
      assert.equal(matches(p,f),ok);
      assert.equal(total(matchingMeal(p,f),{round:0}),ok?616:null);
    }
  }
  assert.equal(find({mealDay:'0',audience:'kyotoCoop',genre:'学食',budget:'800'}).length,0);
  const q=shop('asahi-shijo');
  assert.match(priceInfo(matchingMeal(q,{audience:'student'})).label,/条件付き試算/);
  assert.equal(mealPrice(matchingMeal(q,{})),780);
});
test('食事の資格の相互排他、予算境界、組合員の別商品と往復額',()=>{
  for(const audience of [undefined,'student','kyotoCoop','other']){
    const member=audience==='kyotoCoop',student=audience==='student';
    const f={audience,budget:'550',find:'油そば'};
    assert.equal(find(f).length,member?1:0);
    assert.equal(find({...f,budget:'549'}).length,0);
    assert.equal(find({audience,genre:'学食',budget:'800'}).length,member?4:0);
    const ramen={audience,find:'学割ラーメン',budget:'830'};
    assert.equal(find(ramen).length,student?2:0);
    assert.equal(find({...ramen,budget:'829'}).length,0);
    const shop=id=>all.find(p=>p.id==='food-'+id);
    assert.equal(total(matchingMeal(shop('ku-650113'),f),{round:520}),member?1070:null);
    assert.equal(total(matchingMeal(shop('asahi-shijo'),ramen),{round:520}),student?1350:null);
    assert.equal(total(matchingMeal(shop('halina'),f),{round:0}),null);
  }
});
test('店舗の一食価格だけで上限を判定し、参考・条件付き価格を除外',()=>{
  assert.equal(find({}).length,99);
  assert.deepEqual(find({budget:'500'}).map(p=>p.id),['food-nakau-kita','food-nakau-kyoto','food-marugame-kyoto','food-maru-city','food-hotto-sai','food-hotto-nana']);
  assert.equal(find({budget:'800'}).length,20);
  assert.equal(find({budget:'1000'}).length,28);
  assert.equal(find({budget:'unknown'}).length,70);
  assert.equal(find({budget:'800',genre:'弁当'}).length,4);
  assert.equal(find({budget:'500',genre:'丼'}).length,2);
  assert.equal(find({genre:'食べ放題',budget:'1000'}).length,0);
  for(const p of find({}).filter(p=>p.reference||p.historical)){
    assert.equal(mealPrice(p),null);
    assert.equal(total(p,{round:0}),null);
  }
});
test('特典・配布期間・利用期間と駅別の検索',()=>{
  assert.equal(find({perk:'おかわり'}).length,4);
  assert.equal(find({perk:'大盛無料'}).length,9);
  assert.equal(find({perk:'student',genre:'うどん'}).length,0);
  assert.equal(find({find:'松 屋'}).length,3);
  assert.equal(find({genre:'学食'}).length,10);
  assert.equal(find({find:'百万遍',perk:'おかわり'}).length,1);
  assert.equal(all.filter(p=>matches(p,{genre:'弁当'},'kawara')).length,0);
  const card=prices['food-kairiki-nijo'],vera=prices['food-vera'];
  assert.deepEqual(benefits(card,'2027-03-31'),['学割','大盛無料']);
  assert.deepEqual(benefits(card,'2027-04-01'),['大盛無料']);
  assert.equal(card.validUntil,undefined);
  assert.deepEqual(benefits(vera,'2026-12-07'),['大学限定']);
  assert.deepEqual(benefits(vera,'2026-12-25'),[]);
});
test('期間外でも白飯の増量は有効。ざるの価格はかけ・ぶっかけから流用しない',()=>{
  assert.deepEqual(benefits(shop('kairiki-kita'),'2026-09-30'),['大盛無料']);
  const p=shop('ogiso');
  for(const f of [{find:'ざる'},{perk:'大盛無料'}]){
    const s=matchingMeal(p,f);
    assert.equal(s.selected,'zaru');
    assert.equal(priceInfo(s).kind,'unknown');
    assert.equal(total(s,{round:520}),null);
    assert.equal(matches(p,{...f,scope:'all',budget:'800',includeReference:true}),false);
  }
  assert.equal(total(matchingMeal(p,{find:'かけそば'}),{round:520}),1200);
});
test('500〜800円の実額と注文締切。店数、商品数、800円以下の店舗数を別に確認',()=>{
  const items=find({}).flatMap(p=>p.items||[]).filter(i=>i.regular!=null);
  assert.equal(items.length,118);
  assert.equal(items.filter(i=>i.regular>=500&&i.regular<=800).length,72);
  const cost=(id,day,time)=>total(matchingMeal(shop(id),{mealDay:day,mealTime:time}),{round:0});
  assert.equal(cost('akky',3,'14:29'),700);
  assert.equal(cost('akky',3,'14:30'),null);
  assert.equal(cost('akky',1,'12:00'),null);
  assert.equal(cost('akky',0,'08:00'),700);
  assert.equal(cost('miyabi',1,'15:59'),630);
  assert.equal(cost('miyabi',1,'16:00'),null);
  assert.equal(cost('miyabi',6,'12:00'),null);
  assert.equal(cost('ogiso',0,'20:14'),680);
  assert.equal(cost('ogiso',0,'20:15'),null);
});
test('支店の価格差と定食追加料金。税区分未確認・共通額・過去価格は合計に使わない',()=>{
  const group=find({}).filter(p=>p.group==='kairiki');
  assert.equal(group.length,5);
  for(const p of group){
    const amount=p.id==='food-kairiki-kyoto'?935:869;
    assert.equal(total(p,{round:520}),amount+520);
    assert.equal(matchingMeal(p,{perk:'大盛無料'}).regular,amount+319);
  }
  for(const key of ['shinpuku','koanosuke','kamadoya','marushin','kitchen-papa']){
    assert.equal(total(shop(key),{round:520}),null);
  }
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
test('参考額は希望時の予算検索に限定し、最低額・旧価格は除く',()=>{
  const meals=find({});
  for(const [budget,count] of [['500',16],['800',39],['1000',47],['unknown',70]]){
    assert.equal(find({budget,includeReference:true}).length,count);
  }
  assert.equal(find({find:'松屋',budget:'500',includeReference:true}).length,3);
  assert.equal(find({budget:'500',genre:'うどん',includeReference:true}).length,2);
  assert.equal(find({budget:'500',genre:'定食',includeReference:true}).length,0);
  assert.equal(find({budget:'500',genre:'丼',includeReference:true}).length,12);
  assert.equal(find({find:'サイゼリヤ',budget:'500',includeReference:true}).length,0);
  assert.equal(find({find:'ハイカラ',budget:'800',includeReference:true}).length,0);
  assert.deepEqual(['verified','reference','past','conditional','unknown'].map(k=>meals.filter(p=>priceInfo(p).kind===k).length),[29,23,15,13,19]);
  for(const p of meals.filter(p=>p.reference||p.historical)){
    assert.equal(budgetPrice(p),null);
    const mock={...p,price:480,regular:480,surcharge:0,meal:true};
    for(const k of ['price','regular','reference','historical'])assert.equal(total(mock,{round:520},k),null);
  }
});
test('松ヶ崎発の徒歩を往復0円とし、未知の店代や経路を0円にしない',()=>{
  const [walk]=fareChoices('matsu');
  assert.equal(walk.round,0);
  assert.equal(total(prices['food-yushoku-kita'],walk,'price',40),796);
  assert.equal(total(prices['food-ars'],walk),null);
  assert.deepEqual(fareChoices('unknown'),[]);
  assert.equal(total(prices['food-yushoku-kita'],{}),null);
});
test('同じ店舗でも注文商品・学割条件を分ける',()=>{
  const p=all.find(x=>x.id==='food-marugame-kyoto');
  assert.equal(mealPrice(p),390);
  assert.equal(mealPrice(selectMeal(p,'bukkake')),440);
  const shijo=all.find(x=>x.id==='food-asahi-shijo');
  assert.equal(mealPrice(selectMeal(shijo,'standard')),980);
  assert.equal(total(selectMeal(shijo,'student'),{round:520}),null);
  assert.equal(find({find:'学割ラーメン',budget:'800'}).length,0);
  assert.equal(find({find:'洋風腹八分目弁当',budget:'800'}).length,1);
});
test('範囲・料理・商品名を同じ一食に適用する',()=>{
  const range={budget:'500to800'};
  assert.equal(find(range).length,20);
  assert.equal(find({...range,includeReference:true}).length,29);
  assert.equal(find({...range,find:'のり弁当'}).length,3); // しゃけのり弁当は範囲内
  assert.equal(find({...range,find:'釜玉うどん'}).length,2); // 明太釜玉うどん
  assert.equal(find({...range,find:'ぶっかけ'}).length,1);
  assert.equal(find({budget:'500',find:'ロースかつ丼'}).length,0);
  assert.equal(find({genre:'弁当',find:'ロースかつ丼'}).length,0);
  assert.equal(find({genre:'中華',budget:'800'}).length,3);
  assert.equal(find({genre:'中華',budget:'800',includeReference:true}).length,8);
  const p=find({find:'ほっともっと'})[0];
  assert.equal(mealPrice(matchingMeal(p,range)),550);
  assert.equal(mealPrice(matchingMeal(p,{...range,genre:'丼'})),690);
  assert.equal(mealPrice(matchingMeal(p,{...range,find:'から揚弁当'})),640);
  assert.equal(find({...range,perk:'大盛無料',find:'丸亀'}).length,0);
  for(const n of [499,500,800,801]){
    const item={...p.items[0],regular:n};
    assert.equal(matches({...p,items:[item]},{...range,scope:'all'}),n===500||n===800);
  }
});
test('店舗SNS・店頭・取材・生協の記録は通常価格や総費用に使わない',()=>{
  for(const kind of ['sns','board','article','cooperative','shop']){
    const p={...prices['food-hotto-sai'],evidence:{kind,amount:550}};
    assert.equal(total(p,{round:0}),null);
    assert.equal(budgetPrice(p,true),null);
    assert.equal(priceInfo(p).kind,'conditional');
  }
  assert.equal(priceInfo(matchingMeal(find({find:'油そば'})[0],{find:'油そば'})).value,'550円');
  assert.equal(find({find:'油そば',budget:'800',includeReference:true}).length,0);
});
test('叡山電鉄の路線名・各駅名で沿線店舗を検索できる',()=>{
  assert.ok(find({find:'叡山電鉄'}).length>=6);
  assert.ok(find({find:'元田中'}).some(p=>p.id==='food-hiraganakan'));
  assert.ok(find({find:'茶山'}).some(p=>p.id==='food-tonryu-kitashirakawa'));
  assert.ok(find({find:'修学院'}).some(p=>p.id==='food-wanpu'));
  assert.ok(find({find:'一乗寺'}).some(p=>p.id==='food-ohsho-kitashirakawa'));
});
