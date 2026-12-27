import {shops58} from '../data/food-58.js';
import {shops57} from '../data/food-57.js';
import {shops56} from '../data/food-56.js';
import {shops55} from '../data/food-55.js';
import {shops54} from '../data/food-54.js';
import {shops53} from '../data/food-53.js';
import {shops52} from '../data/food-52.js';
import {shops51} from '../data/food-51.js';
import {shops50} from '../data/food-50.js';
import {shops49} from '../data/food-49.js';
import {shops48} from '../data/food-48.js';
import {shops47} from '../data/food-47.js';
import {shops46} from '../data/food-46.js';
import {shops45} from '../data/food-45.js';
import {shops44} from '../data/food-44.js';
import {shops43} from '../data/food-43.js';
import {shops42} from '../data/food-42.js';
import {shops41} from '../data/food-41.js';
import {shops40} from '../data/food-40.js';
import {shops39} from '../data/food-39.js';
import {shops38} from '../data/food-38.js';
import {shops37} from '../data/food-37.js';
import {shops36} from '../data/food-36.js';
import {shops35} from '../data/food-35.js';
import {shops34} from '../data/food-34.js';
import {shops33} from '../data/food-33.js';
import {shops32} from '../data/food-32.js';
import {shops31} from '../data/food-31.js';
import {shops30} from '../data/food-30.js';
import {shops29} from '../data/food-29.js';
import {shops28} from '../data/food-28.js';
import {shops27} from '../data/food-27.js';
import {shops26} from '../data/food-26.js';
import {shops25} from '../data/food-25.js';
import {shops24} from '../data/food-24.js';
import {shops23} from '../data/food-23.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {benefits,matches,mealPrice,budgetPrice,priceInfo,selectMeal,matchingMeal} from '../assets/food.js';
import {total,options,fareChoices,today} from '../assets/model.js';
const openFucho=Number(today()<'2026-12-29'||today()>'2027-01-03');
const openHamac=Number(today()<'2026-12-25'||today()>'2027-01-06');
const all=places.map(p=>({...p,...prices[p.id]}));
const find=f=>all.filter(p=>matches(p,{scope:'all',...f},'kawara'));
const shop=id=>all.find(p=>p.id==='food-'+id);
test('食事台帳の同住所・同座標は別店舗を確認した施設だけ',()=>{
  const meals=all.filter(p=>p.category==='食事');
  const duplicates=key=>Object.values(Object.groupBy(meals,key))
    .filter(group=>group.length>1).map(group=>group.map(p=>p.id).sort());
  const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  assert.deepEqual(duplicates(p=>p.id),[]);
  assert.deepEqual(duplicates(p=>norm(p.name)),[]);
  assert.deepEqual(duplicates(p=>norm(p.address)),[['food-hana-nijo','food-odu-bivi-nijo','food-takabashi-bivi-nijo'],['food-ogiso','food-otoya']]);
  const shared=[['food-ars','food-veritas']];
  assert.deepEqual(duplicates(p=>[p.lat,p.lng].join(',')),[...shared,['food-maru-rakuhoku','food-meat-hiro-rakuhoku'],['food-gyukaku-gojo','food-marugame-aeon-gojo']]);
  assert.deepEqual(duplicates(p=>p.osmId||p.id),shared);
  assert.deepEqual(meals.filter(p=>!p.osmId).map(p=>p.id).sort(),
    ['food-coco-ichijoji','food-coco-kita','food-coco-shimogamo','food-dorf','food-earth-kita','food-fucho','food-fujiyoshi-kitashirakawa','food-gonta-shishigatani','food-gonzo','food-kanbaikan','food-karky','food-katsukura-ginkakuji','food-kitchen-nakao','food-kutsurogi','food-kyoya','food-meien','food-minagawa-kitashirakawa','food-nakanaka-ichijoji','food-purukogi','food-roku','food-sansan-jodoji','food-seikatei','ortus','saiz-hyaku','saiz-kawa','saiz-kita','saiz-shijo',...shops23.map(p=>p.id),...shops24.map(p=>p.id),...shops25.map(p=>p.id),...shops26.map(p=>p.id),...shops27.map(p=>p.id),...shops28.map(p=>p.id),...shops29.map(p=>p.id),...shops30.map(p=>p.id),...shops31.map(p=>p.id),...shops32.map(p=>p.id),...shops33.map(p=>p.id),...shops34.map(p=>p.id),...shops35.map(p=>p.id),...shops36.map(p=>p.id),...shops37.map(p=>p.id),...shops38.map(p=>p.id),...shops39.map(p=>p.id),...shops40.map(p=>p.id),...shops41.map(p=>p.id),...shops42.map(p=>p.id),...shops43.map(p=>p.id),...shops44.map(p=>p.id),...shops45.map(p=>p.id),...shops46.map(p=>p.id),...shops47.map(p=>p.id),...shops48.map(p=>p.id),...shops49.map(p=>p.id),...shops50.map(p=>p.id),...shops51.map(p=>p.id),...shops52.map(p=>p.id),...shops53.map(p=>p.id),...shops54.map(p=>p.id),...shops55.map(p=>p.id),...shops56.map(p=>p.id),...shops57.map(p=>p.id),...shops58.map(p=>p.id)].sort());
});
test('全食事の価格根拠と予算・合計への算入を照合',()=>{
  for(const p of all.filter(p=>p.category==='食事')){
    const sources=[p.reference,p.historical,p.evidence].filter(Boolean);
    assert.ok(sources.length+Number(!!p.meal)<=1,p.id);
    if(p.meal){
      assert.equal(new URL(p.priceSource).protocol,'https:',p.id);
      assert.ok(p.items.length>0,p.id);
      for(const i of p.items.filter(i=>i.regular!=null)){
        assert.ok(Number.isSafeInteger(i.regular)&&i.regular>0,p.id);
        assert.ok(Number.isSafeInteger(i.surcharge)&&i.surcharge>=0,p.id);
      }
      continue;
    }
    for(const source of sources){
      assert.ok(Number.isSafeInteger(source.amount)&&source.amount>0,p.id);
      if(source.kind!=='board'||source.source)assert.equal(new URL(source.source).protocol,'https:',p.id);
    }
    assert.deepEqual([p.price,p.regular,p.surcharge],[null,null,null],p.id);
    assert.equal(mealPrice(p),null,p.id);
    assert.equal(total(p,{round:520}),null,p.id);
    assert.equal(budgetPrice(p),null,p.id);
    assert.equal(budgetPrice(p,true),p.reference&&!p.reference.minimum?p.reference.amount:null,p.id);
  }
});
test('岡崎・下鴨の店名、住所、アクセス、商品と過去額の扱い',()=>{
  for(const [id,area,osm,amount,date,terms] of [
    ['yamamoto-menzou','east','n5010320834',1100,'2024-03-28',['山元 麺蔵','岡崎南御所町','東山駅１番出口','京カレーうどん']],
    ['kamo-mitarashi','kura','w525380787',750,'2026-02-13',['加茂みたらし茶屋','下鴨松ノ木町','下鴨神社前','みそ雑煮']]
  ]){
    const p=shop(id);
    assert.deepEqual([p.area,p.osmId,p.walk,p.historical.amount,p.historical.asOf],[area,osm,null,amount,date]);
    for(const term of terms){
      const expected=term==='東山駅１番出口'?[p.id,'food-momak-505']:[p.id];
      assert.deepEqual(find({find:term,budget:'unknown'}).map(s=>s.id),expected,term);
      for(const budget of ['500to800','800','1000','1500']){
        const ids=find({find:term,budget,includeReference:true}).map(s=>s.id);
        assert.deepEqual(ids,term==='岡崎南御所町'&&Number(budget)>=1000?['food-gontaro-okazaki']:['下鴨松ノ木町','下鴨神社前'].includes(term)&&Number(budget)>=1000?['food-deli-shimogamo']:[],term);
      }
    }
  }
});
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
  assert.equal(find({}).length,486);
  assert.deepEqual(find({budget:'500'}).map(p=>p.id),['food-nakau-kita','food-nakau-kyoto','food-marugame-kyoto','food-maru-city','food-hotto-sai','food-hotto-nana','food-marugame-aeon-gojo','food-nakau-nishikyogoku','food-nomidokoro-ai','food-nakau-ryudai-fukakusa','food-mos-kitayama','food-kamadoya-rakuhoku','food-nakau-katabira']);
  assert.equal(find({budget:'800'}).length,145+openHamac+openFucho);
  assert.equal(find({budget:'1000'}).length,297+openHamac+openFucho);
  assert.equal(find({budget:'unknown'}).length,94);
  assert.equal(find({budget:'800',genre:'弁当'}).length,15);
  assert.equal(find({budget:'500',genre:'丼'}).length,5);
  assert.equal(find({genre:'食べ放題',budget:'1000'}).length,0);
  for(const p of find({}).filter(p=>p.reference||p.historical)){
    assert.equal(mealPrice(p),null);
    assert.equal(total(p,{round:0}),null);
  }
});
test('特典・配布期間・利用期間と駅別の検索',()=>{
  assert.equal(find({perk:'おかわり'}).length,5);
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
  assert.equal(items.length,513);
  assert.equal(items.filter(i=>i.regular>=500&&i.regular<=800).length,203);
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
  for(const [budget,count] of [['500',23],['800',165+openHamac+openFucho],['1000',318+openHamac+openFucho],['unknown',94]]){
    assert.equal(find({budget,includeReference:true}).length,count);
  }
  assert.equal(find({find:'松屋',budget:'500',includeReference:true}).length,3);
  assert.equal(find({budget:'500',genre:'うどん',includeReference:true}).length,3);
  assert.equal(find({budget:'500',genre:'定食',includeReference:true}).length,1);
  assert.equal(find({budget:'500',genre:'丼',includeReference:true}).length,15);
  assert.equal(find({find:'サイゼリヤ',budget:'500',includeReference:true}).length,0);
  assert.equal(find({find:'ハイカラ',budget:'800',includeReference:true}).length,0);
  assert.deepEqual(['verified','reference','past','conditional','unknown','outside'].map(k=>meals.filter(p=>priceInfo(p).kind===k).length),[390+openHamac+openFucho,25,23,18,28,2-openHamac-openFucho]);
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
  assert.equal(find(range).length,139+openHamac+openFucho);
  assert.equal(find({...range,includeReference:true}).length,149+openHamac+openFucho);
  assert.equal(find({...range,find:'のり弁当'}).length,3); // しゃけのり弁当は範囲内
  assert.equal(find({...range,find:'釜玉うどん'}).length,2); // 明太釜玉うどん
  assert.equal(find({...range,find:'ぶっかけ'}).length,1);
  assert.equal(find({budget:'500',find:'ロースかつ丼'}).length,0);
  assert.equal(find({genre:'弁当',find:'ロースかつ丼'}).length,0);
  assert.equal(find({genre:'中華',budget:'800'}).length,11);
  assert.equal(find({genre:'中華',budget:'800',includeReference:true}).length,16);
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
test('神宮丸太町周辺の2店の検索と価格の区別',()=>{
  assert.ok(find({find:'神宮丸太町'}).some(p=>p.id==='food-hiryu'));
  assert.ok(find({find:'熊野神社前'}).some(p=>p.id==='food-spicy-kumano'));
  assert.ok(find({find:'206系統'}).some(p=>p.id==='food-spicy-kumano'));
  const ramen=shop('hiryu'),curry=shop('spicy-kumano');
  assert.deepEqual([ramen.checked,ramen.evidence.asOf],['2026-12-26','2025-02-17']);
  assert.equal(ramen.evidence.kind,'archive');
  assert.deepEqual([ramen.evidence.amount,...ramen.evidence.more.map(row=>row[1])],[980,980,980]);
  for(const mealTime of ['11:29','11:30','14:29','14:30','17:59','18:00','23:59','00:00']){
    const item=matchingMeal(ramen,{mealDay:1,mealTime});
    assert.equal(mealPrice(item),null,mealTime);
    assert.equal(budgetPrice(item,true),null);
    assert.equal(total(item,{round:520}),null);
  }
  assert.equal(curry.evidence.amount,980);
  assert.equal(curry.evidence.kind,'article');
  assert.equal(budgetPrice(curry,true),null);
  assert.equal(total(curry,{round:520}),null);
});

test('下鴨・一乗寺・聖護院・御所東の8店は店頭での一食と実在するアクセスを掲載',()=>{
  const want=[1000,900,660,1026,1300,600,680,990];
  assert.deepEqual(shops25.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),want);
  assert.ok(find({find:'神宮丸太町'}).some(p=>p.id==='food-futaba-kojin'));
  assert.ok(find({find:'洛北高校前'}).some(p=>p.id==='food-koko-shimogamo'));
  assert.ok(find({find:'一乗寺'}).some(p=>p.id==='food-sainotsuno-ichijoji'));
  assert.match(shop('souzaicafe-demachi').address,/三芳町162/);
  assert.match(shop('souzaicafe-demachi').conditions,/団体用メニューは別/);
});

test('岡崎・東山と北東側の9店は現行の明示価格から検索し、店別アクセスを表示',()=>{
  const want=[1050,880,980,1120,780,990,1100,900,1150];
  assert.deepEqual(shops26.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),want);
  assert.ok(find({find:'岡崎公園 動物園前'}).some(p=>p.id==='food-kodakara-okazaki'));
  assert.ok(find({find:'熊野神社前'}).some(p=>p.id==='food-shichifuku-shogoin'));
  assert.match(shop('gen-kawaramaru').conditions,/かつとじ丼820円と区別/);
  assert.match(shop('nishimura-furukawa').address,/東山区古川町545/);
});

test('下鴨・衣笠・市街の10店は明示税込メニューと対応する駅・停留所を持つ',()=>{
  assert.deepEqual(shops27.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1000,950,1200,880,1000,1200,830,1000,780,990]);
  assert.ok(find({find:'下鴨神社前'}).some(p=>p.id==='food-deli-shimogamo'));
  assert.ok(find({find:'金閣寺道'}).some(p=>p.id==='food-trombo-kinugasa'));
  assert.ok(find({find:'二条城前'}).some(p=>p.id==='food-gihando-sanjo'));
  assert.equal(mealPrice(matchingMeal(shop('minmin-sanjoo'),{mealDay:1,mealTime:'12:30'})),830);
  assert.equal(mealPrice(matchingMeal(shop('minmin-sanjoo'),{mealDay:0,mealTime:'12:30'})),null);
  assert.equal(mealPrice(matchingMeal(shop('enishi-oike'),{mealDay:1,mealTime:'15:00'})),null);
});

test('北山・東山・二条の14店を、追加料金なしの具体的な一食で検索',()=>{
  assert.deepEqual(shops28.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1000,690,900,750,700,850,1080,1100,950,850,1050,800,850]);
  assert.ok(find({find:'東山駅',budget:'800'}).some(p=>p.id==='food-kyoyama-furukawa'));
  assert.ok(find({find:'二条',budget:'800'}).some(p=>p.id==='food-ban-nijo'));
  assert.equal(mealPrice(matchingMeal(shop('moriko-gion-east'),{mealDay:3,mealTime:'12:30'})),null);
  assert.equal(mealPrice(matchingMeal(shop('moriko-gion-east'),{mealDay:4,mealTime:'12:30'})),1000);
});

test('上賀茂・下鴨と円町西側の11店は持ち帰り・店内を分け、公式最寄りを検索',()=>{
  assert.deepEqual(shops29.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[980,1000,1100,930,1000,950,790,690,1320,1100,890]);
  assert.ok(find({find:'上賀茂神社前'}).some(p=>p.id==='food-imai-kamigamo'));
  assert.ok(find({find:'嵯峨野線'}).some(p=>p.id==='food-thali-nishishichijo'));
  assert.match(shop('imai-kamigamo').items[0].unit,/持ち帰り/);
  assert.equal(mealPrice(matchingMeal(shop('rin-kujo'),{mealDay:2,mealTime:'14:15'})),null);
});

test('今出川・鞍馬口・衣笠の11店に通常一食の価格とアクセスを保持',()=>{
  assert.deepEqual(shops30.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,1000,780,650,850,750,650,1000,890,980,700]);
  assert.ok(find({find:'上七軒'}).some(p=>p.id==='food-charming-kamishichiken'));
  assert.ok(find({find:'京大農学部前'}).some(p=>p.id==='food-menmaru-yoshida'));
  assert.match(shop('minatoya-kita').conditions,/ごはん小で50円引き/);
});

test('西院・花園・北野の13店を店舗の通常税込額と交通で照合',()=>{
  assert.deepEqual(shops31.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,800,990,780,670,1188,750,913,1050,600,900,900,979]);
  assert.ok(find({find:'太秦広隆寺'}).some(p=>p.id==='food-manpuku-uzumasa'));
  assert.ok(find({find:'花園駅'}).some(p=>p.id==='food-hanagokoro-hanazono'));
  assert.equal(mealPrice(matchingMeal(shop('manpuku-uzumasa'),{mealDay:1,mealTime:'12:00'})),null);
});

test('西大路・四条大宮・松ヶ崎と左京の11店に食事・アクセスの根拠を保持',()=>{
  assert.deepEqual(shops32.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[650,990,920,950,990,800,950,880,780,1300,900]);
  assert.ok(find({find:'西大路駅'}).some(p=>p.id==='food-mog-nishioji'));
  assert.ok(find({find:'西京極'}).some(p=>p.id==='food-nananumber-nishikyogoku'));
  assert.equal(mealPrice(matchingMeal(shop('gyuumeshi-gojo'),{mealDay:0,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('hoen-mototanaka'),{mealDay:2,mealTime:'12:00'})),null);
});

test('田中・浄土寺と四条の10店で一食の価格を個店に紐付ける',()=>{
  assert.deepEqual(shops33.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1050,770,1100,1300,850,750,780,1100,825,780]);
  assert.ok(find({find:'浄土寺',budget:'800'}).some(p=>p.id==='food-daimonji-jodoji'));
  assert.ok(find({find:'銀閣寺道'}).some(p=>p.id==='food-ginfuku-ginkakuji'));
  assert.ok(find({find:'冨美家',budget:'800'}).some(p=>p.id==='food-fumiya-nishiki'));
});

test('今出川・高野・二条の10店は通常の一食と駅で検索できる',()=>{
  assert.deepEqual(shops34.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1200,1000,980,800,950,850,1200,900,600,390]);
  assert.ok(find({find:'二条',budget:'800'}).some(p=>p.id==='food-fushimiya-nijo'));
  assert.ok(find({find:'国際会館'}).some(p=>p.id==='food-grill-takara-iwakura'));
});

test('吉田・北白川の食事と別支店の値段・時間帯を区別する',()=>{
  assert.deepEqual(shops35.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[570,800,950,1000,880,980,800,930,480,748]);
  assert.match(shop('onigiri-demachiyanagi').items[0].unit,/持ち帰り/);
  assert.equal(mealPrice(matchingMeal(shop('mogura-yoshida'),{mealDay:6,mealTime:'12:15'})),null);
  assert.equal(mealPrice(matchingMeal(shop('nakau-nishikyogoku'),{mealDay:2,mealTime:'22:15'})),null);
  assert.ok(find({find:'北白川別当町'}).some(p=>p.id==='food-uokane-bettou'));
});

test('二条・千本丸太町と出町柳の14店を加えた当時の店舗群を維持',()=>{
  assert.deepEqual(shops36.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,1150,850,1000,1150,800,800,600,900,990,1000,820,550,1300]);
  assert.equal(all.filter(p=>p.category==='食事').length,486);
  assert.ok(find({find:'千本丸太町'}).some(p=>p.id==='food-kawano-senbon'));
  assert.ok(find({find:'出町柳',budget:'800'}).some(p=>p.id==='food-inoue-gyoza-demachi'));
});

test('下鴨と二条の追加4店は個店の一食と最寄りを保持',()=>{
assert.deepEqual(shops37.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1000,500,1300]);
assert.ok(find({find:'呑み処 愛',budget:'500'}).some(p=>p.id==='food-nomidokoro-ai'));
});

test('一乗寺と高野の8店は支店別・料理別の価格と交通を保持',()=>{
assert.deepEqual(shops38.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[800,1000,1100,950,1200,850,1150,1200]);
assert.ok(find({find:'高嶋',budget:'800'}).some(p=>p.id==='food-takashima-ichijoji'));
assert.ok(find({find:'一乗寺駅'}).some(p=>p.id==='food-ikedaya-ichijoji'));
});

test('北山・北大路の7店と西賀茂で実在する停車地点を検索できる',()=>{
assert.deepEqual(shops39.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[950,1100,800,900,1200,700,700]);
assert.ok(find({find:'山ノ前町',budget:'800'}).some(p=>p.id==='food-tonyado-omiyanishigamo'));
});

test('百万遍・北白川・出町柳の7店を実際の一食と交通で照合',()=>{
assert.deepEqual(shops40.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[750,649,980,1300,1400,550,950]);
assert.ok(find({find:'百万遍',budget:'800'}).some(p=>p.id==='food-rikka-hyakumanben'));
assert.ok(find({find:'茶山・京都芸術大学'}).some(p=>p.id==='food-nagata-kitashirakawa'));
});

test('紫野と下鴨の6店を価格・佛教大学前のアクセスで検索',()=>{
assert.deepEqual(shops41.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[750,1100,1000,1050,950,1200]);
assert.ok(find({find:'佛教大学前',budget:'1000'}).some(p=>p.id==='food-tanpopo-bukkyo'));
});

test('左京区の追加10店は実在店舗に価格と駅・停留所を紐付ける',()=>{
assert.deepEqual(shops42.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1050,1400,850,880,880,1200,640,970,950,1300]);
assert.ok(find({find:'銀閣寺道',budget:'700'}).some(p=>p.id==='food-bambi-jodoji'));
});

test('下鴨・紫野・吉田の朝食と定食6店に正味の価格を保持',()=>{
assert.deepEqual(shops43.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[1210,800,1250,1000,780,650]);
assert.ok(find({find:'まんゆう軒',budget:'650'}).some(p=>p.id==='food-manyuken-yoshida'));
});

test('Additional real meals around Kitashirakawa and Shogoin retain their verified access and prices',()=>{
  const ids=["food-ofuku-higashiyama","food-soan-jodoji","food-sadashichi-kuramaguchi","food-yuwa-kitashirakawa","food-river-kita","food-matsunosuke-kitashirakawa","food-souzen-ichijoji","food-taichan-kitano","food-icho-kitano","food-aketemo-nishijin","food-hatoya-shogoin","food-sarashina-shogoin"];
  assert.equal(shops44.length,12);
  assert.deepEqual(shops44.map(p=>p.id),ids);
  for(const p of shops44){assert.match(p.positionSource,/^https:\/\//);assert.ok(p.lat>=35&&p.lng>=135);assert.ok(p.access.includes('駅')||p.access.includes('系統'));}
});

test('Official menu examples distinguish the arts campus from other chain locations',()=>{
  assert.deepEqual(shops45.map(p=>p.id),['food-rokka-higashiyama','food-shinshindo-kyoto-art','food-cafe-jingumichi']);
  assert.match(shops45[1].address,/京都芸術大学/);
  assert.match(shops45[1].access,/市バス5号系統/);
});

test('More neighborhood meals preserve exact branch and public transport evidence',()=>{
  assert.equal(shops46.length,8);
  for(const p of shops46){assert.match(p.positionSource,/^https:\/\//);assert.ok(p.lat>=35&&p.lng>=135);assert.ok(p.access.includes('駅')||p.access.includes('系統'));}
});

test('New student neighborhoods retain verified station names without invented trip fares',()=>{
  assert.equal(shops47.length,17);
  assert.equal(shops47.filter(p=>p.area.startsWith('foodarea-')).length,16);
  assert.ok(shops47.some(p=>p.access==='東福寺駅から徒歩約1分（店舗掲載）。'));
  assert.ok(shops47.some(p=>p.access==='墨染駅。徒歩分数は未確認。'));
});

test('Disambiguate same-name venue prices and keep after-hours surcharges out of the ordinary bowl',()=>{
  const n=all.find(p=>p.id==='food-nakau-ryudai-fukakusa');
  assert.equal(n.items[0].regular,480);
  assert.equal(n.items[0].service[0].opens,300);
  assert.equal(n.items[0].service[0].closes,1320);
  assert.ok(n.conditions.includes('7％'));
  assert.ok(shops48.some(p=>p.positionSource.includes('26002462')));
});

test('Local shop wave has distinct premises and preserves its stated conditions',()=>{
  assert.equal(shops49.length,10);
  const meal=key=>all.find(p=>p.id==='food-'+key);
  assert.equal(mealPrice(matchingMeal(meal('goma-umekoji'),{mealDay:2,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(meal('goma-umekoji'),{mealDay:2,mealTime:'08:00'})),540);
  assert.equal(meal('ichibanboshi-okazaki').items[0].regular,950);
  assert.equal(meal('kyoto-raken-toji').items[0].regular,700);
  assert.equal(meal('ichibanboshi-okazaki').area,'foodarea-okazaki-hill');
});

test('South and northern adds distinguish lunch pricing and named meal sets',()=>{
 assert.equal(shops50.length,6);
 const a=all.find(p=>p.id==='food-teppan-hiroshi-toji');
 assert.equal(mealPrice(matchingMeal(a,{mealDay:2,mealTime:'13:00'})),1200);
 assert.equal(mealPrice(matchingMeal(a,{mealDay:2,mealTime:'18:00'})),null);
 assert.equal(all.find(p=>p.id==='food-machigatta-kyoto').items[0].regular,650);
});

test('Verified campus and western corridor batch distinguishes normal price and physical premises',()=>{
 assert.equal(shops51.length,12);
 const spot=id=>all.find(p=>p.id===id);
 assert.equal(spot('food-yoshoku-kobo-omiya').items[0].regular,715);
 assert.equal(spot('food-meat-hiro-rakuhoku').items[0].regular,1167);
 assert.match(spot('food-meat-hiro-rakuhoku').address,/B1/);
 assert.match(spot('food-maru-rakuhoku').address,/2階/);
 assert.match(spot('food-meat-hiro-rakuhoku').position,/館内/);
 assert.equal(spot('food-samjhana-takano').items[0].regular,1000);
});

test('西ノ京・上七軒・修学院の食事と必須ドリンクを込みで検索',()=>{
  assert.deepEqual(shops52.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[650,750,880,1300,950,1050,1000,1100,1000]);
  assert.ok(find({find:'西大路御池駅',budget:'800'}).some(p=>p.id==='food-gohanbiyori-nishioji'));
  assert.equal(mealPrice(selectMeal(shop('shiga-coffee'),'meal')),950);
  assert.ok(find({find:'千本中立売',budget:'1000'}).some(p=>p.id==='food-tempura-hafu'));
});

test('北山・千本丸太町・西七条に価格改定と時間を分けた実店舗を追加',()=>{
  assert.deepEqual(shops53.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[700,1200,625,490,460,550,680,1300,1200,780,1100]);
  assert.ok(find({find:'丸太町智恵光院',budget:'800'}).some(p=>p.id==='food-shibahan-marutamachi'));
  const chicken=shop('kfc-rakuhoku');
  assert.equal(mealPrice(matchingMeal(chicken,{mealDay:1,mealTime:'14:55'})),550);
  assert.equal(mealPrice(matchingMeal(chicken,{mealDay:1,mealTime:'15:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('coco-horikawa-marutamachi'),{mealDay:2,mealTime:'22:00'})),null);
});

test('伏見桃山・御所南・大宮周辺は新価格と店別の交通根拠だけを表示する',()=>{
  assert.deepEqual(shops54.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,820,850,1200,800,880,880,550,638,730,1000,830,800,800]);
  assert.ok(find({find:'伏見桃山駅',budget:'800'}).some(p=>p.id==='food-daikoku-fushimi'));
  assert.equal(mealPrice(matchingMeal(shop('jyoty-fushimi'),{mealDay:2,mealTime:'14:30'})),null);
  assert.ok(find({find:'千本北大路',budget:'1000'}).some(p=>p.id==='food-ramen-kimura-senkita'));
});

test('太秦・山ノ内の食事は食事価格・最寄りを確認し、検索経路未収録の駅と混同しない',()=>{
  assert.deepEqual(shops55.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[745,800,850,600,638,480,1000]);
  assert.ok(find({find:'太秦天神川駅',budget:'800'}).some(p=>p.id==='food-arrows-tenjingawa'));
  assert.equal(mealPrice(matchingMeal(shop('kokoto-katsura'),{mealDay:6,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('arrows-tenjingawa'),{mealDay:2,mealTime:'15:00'})),null);
});

test('紫竹の北8号系統は数字の8号とは区別し、遠い地下鉄駅に自動で結び付けない',()=>{
  assert.deepEqual(shops56.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[600,682,1100,1050,1000]);
  const by=a=>find({find:a,budget:'800'}).map(x=>x.id);
  assert.ok(by('北8号系統 下緑町').includes('food-sennari-shichiku'));
  assert.ok(by('北8号系統 下緑町').includes('food-katsuya-kitayama'));
  assert.ok(!by('市バス8号系統 下緑町').includes('food-sennari-shichiku'));
});

test('市場・東九条・岡崎・西陣の価格更新は旧店舗、限定価格、同名店を取り違えない',()=>{
  assert.deepEqual(shops57.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[780,900,980,850,1280,1250,650,600,880,930]);
  assert.ok(!all.some(p=>p.id==='food-kiyomi-market'));
  assert.ok(find({find:'東山二条・岡崎公園口',budget:'850'}).some(p=>p.id==='food-torihisa-okazaki'));
  assert.equal(mealPrice(matchingMeal(shop('hajimariya-kujo'),{mealDay:3,mealTime:'12:00'})),null);
  assert.equal(mealPrice(matchingMeal(shop('hajimariya-kujo'),{mealDay:4,mealTime:'12:00'})),780);
});

test('清水五条の食事予算・公式アクセスと未成年向け保留の独立性を確認する',()=>{
  assert.deepEqual(shops58.map(p=>mealPrice(selectMeal(all.find(a=>a.id===p.id),'meal'))),[700,1000,1300,1100,850,1150,1050,1100,715]);
  assert.ok(find({find:'河原町正面',budget:'800'}).some(p=>p.id==='food-pia-hitomachi'));
  assert.ok(find({find:'清水五条駅',budget:'1000'}).some(p=>p.id==='food-kitagaki-chikara'));
  assert.ok(!all.some(p=>['food-daichu-fushimi','food-kiyomi-market'].includes(p.id)));
});
