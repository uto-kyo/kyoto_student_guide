import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {prices} from '../data/prices.js';
import {places} from '../data/places.js';
import {accessFor,transitDetail} from '../assets/food-transit.js';
import {matches,matchingMeal,mealPrice,priceInfo,foodNotes} from '../assets/food.js';
import {total,today} from '../assets/model.js';

const meals=places.filter(p=>p.category==='食事').map(p=>({...p,...prices[p.id]}));
const shop=id=>meals.find(p=>p.id==='food-'+id);
const k=shop('kiran-demachi');
const noon={scope:'all',budget:'500to800',mealDay:'1',mealTime:'12:00',timedOnly:true};
const match=(p,f)=>matches(p,{...noon,...f},'demachi');
test('田中関田町の公式地図指定点が入る建物。京阪の出口から実際の店名と番地へ案内',()=>{
  const cells=JSON.parse(readFileSync(new URL('../data/geo/3502-13577.json',import.meta.url)));
  const [,,,xy]=cells.find(([w,type])=>'w'+w===k.osmId&&type==='building');
  const x=51576,y=82980; // 35.028298, 135.7751576
  let inside=false;
  for(let i=0,j=xy.length-2;i<xy.length;j=i,i+=2){
    if((xy[i]>y)!==(xy[j]>y)&&x<(xy[j+1]-xy[i+1])*(y-xy[i])/(xy[j]-xy[i])+xy[i+1])inside=!inside;
  }
  assert.ok(inside);
  const mid=(i,base)=>{
    const p=xy.filter((_,j)=>j%2===i);
    return (base*1e5+(Math.min(...p)+Math.max(...p))/2)/1e7;
  };
  assert.deepEqual([k.lat,k.lng,k.walk],[mid(0,3502),mid(1,13577),null]);
  const a=accessFor(k);
  assert.deepEqual([a.route,a.stop,a.via,a.walk],['京阪電気鉄道 鴨東線','出町柳駅','2番出口','徒歩約5分']);
  const walk=new URL(transitDetail(k).match(/href="([^"]+)"/)[1].replaceAll('&#38;','&'));
  assert.equal(walk.searchParams.get('destination'),k.name+' '+k.address);
  for(const find of ['キラン','田中関田町26-20','鴨東線','出町柳駅','カレーライス'])assert.ok(match(k,{find}),find);
});
test('店の掲載価格と併記資料の更新日を分離。時限割引・お子様・単品・持ち帰りは不採用',()=>{
  assert.equal(k.priceSource,'https://kirankiran.owst.jp/');
  assert.deepEqual([k.checked,k.menuRecord.asOf],['2026-12-26','2023-09-20']);
  assert.match(foodNotes(k),/併記メニュー更新日 2023-09-20/);
  assert.deepEqual(k.items.map(i=>[i.key,i.regular,i.student]),[
    ['rice',790,null],['set-a',890,null],['set-b',990,null],['student',null,790]]);
  for(const find of ['お子様','カレー単品','チキンカレー','ナンカレーセット'])assert.equal(match(k,{find}),false);
  for(let mealDay=0;mealDay<7;mealDay++){
    for(const [mealTime,ok] of [['10:59',false],['11:00',true],['12:00',true],['14:59',true],['15:00',false],['18:00',false]]){
      const f={...noon,mealDay,mealTime};
      assert.equal(match(k,f),ok);
      assert.equal(match(k,{...f,timedOnly:false}),ok);
      assert.equal(total(matchingMeal(k,f),{round:520}),ok?1310:null);
      assert.equal(match(k,{...f,find:'Aランチ'}),false);
      assert.equal(match(k,{...f,find:'Bランチ',budget:'1000'}),ok);
    }
  }
});
test('学生限定ランチは資格選択時だけ。通常のカレーライスは資格にかかわらず同額',()=>{
  for(const audience of ['','student','kyotoCoop']){
    const f={...noon,audience,find:'学生ランチ'};
    const row=matchingMeal(k,f);
    assert.equal(match(k,f),audience==='student');
    assert.equal(mealPrice(row),audience==='student'?790:null);
    assert.equal(match(k,{...f,mealTime:'15:00'}),false);
    assert.equal(match(k,{...f,budget:'789'}),false);
    const rice=matchingMeal(k,{...f,find:'カレーライス'});
    assert.deepEqual([rice.selected,priceInfo(rice).kind,mealPrice(rice)],['rice','verified',790]);
  }
});
test('提供時間ありの条件は商品に適用。未確認、施設のみ、共通参考、夕食のみの混入を防ぐ',()=>{
  for(const [id,find] of [['meien','キムチチャーハン'],['seikatei','五目やきめし'],['maru-rakuhoku','きつねうどん'],['hiryu','中華そば'],['hotto-sai','から揚弁当']]){
    assert.equal(match(shop(id),{find,includeReference:true,budget:'1000'}),false,id);
  }
  const mix={...k,items:[{...k.items[0],key:'undated',unit:'時刻不明',service:undefined,regular:500},...k.items]};
  assert.equal(matchingMeal(mix,noon).selected,'rice');
  assert.equal(match(mix,{find:'時刻不明'}),false);
  assert.equal(match(mix,{find:'時刻不明',timedOnly:false}),true);
  const zenRegular=today()<'2026-12-31'||today()>'2027-01-05';
  for(const mealDay of [1,2,3,4,5]){
    const f={...noon,mealDay};
    const rows=meals.filter(p=>match(p,f));
    const iyasakaRegular=[4,5].includes(mealDay);
    const sakaiYokojiRegular=today()!=='2027-01-01';
    assert.ok(!rows.some(p=>p.id==='food-sakai-yokoji'));
    assert.equal(match(shop('sakai-yokoji'),{...f,budget:'1188'}),sakaiYokojiRegular);
    const gangaLunch=today()!=='2027-01-01';
    assert.equal(rows.some(p=>p.id==='food-ganga-tambabashi'),gangaLunch);
    assert.ok(rows.some(p=>p.id==='food-hide-hanare-oike'));
    assert.ok(rows.some(p=>p.id==='food-kokon-fujiya-kibune'));
    assert.equal(rows.some(p=>p.id==='food-iyasaka-senbon-imadegawa'),iyasakaRegular);
    const iwakuraOpen=today()<'2027-01-01'||today()>'2027-01-03';
    assert.ok(rows.some(p=>p.id==='food-lighthouse-wakuwaku-suzaku'));
    assert.equal(rows.some(p=>p.id==='food-nakamuraya-cafe-iwakura'),iwakuraOpen);
    const fukusenrouOpen=![2,3].includes(mealDay);
    assert.ok(rows.some(p=>p.id==='food-ponzuji-fukakusa'));
    assert.equal(rows.some(p=>p.id==='food-fukusenrou-kitashirakawa'),fukusenrouOpen);
    const annapurnaConfirmed=mealDay!==2;
    assert.equal(rows.some(p=>p.id==='food-annapurna-fukakusa'),annapurnaConfirmed);
    const osandoRegular=today()<'2026-12-30'||(today()>'2027-01-04'&&today()<='2027-01-09');
    assert.equal(rows.some(p=>p.id==='food-osando-tokiwa'),osandoRegular);
    assert.ok(rows.some(p=>p.id==='food-gen-kawaramaru'));
    const manpukuStopped=mealDay!==1&&today()>='2026-12-31'&&today()<='2027-01-04';
    assert.equal(rows.some(p=>p.id==='food-manpuku-uzumasa'),mealDay!==1&&!manpukuStopped);
    const kisshoin=today()<'2026-12-31'||today()>'2027-01-03';
    const yamashina=today()<'2026-12-30'||today()>'2027-01-03';
    assert.equal(rows.some(p=>p.id==='food-gohanya-kisshoin'),kisshoin);
    assert.equal(rows.some(p=>p.id==='food-gohanya-yamashina'),yamashina);
    const kobo=mealDay!==1;
    const kiraku=[1,3,5].includes(mealDay);
    assert.equal(rows.some(p=>p.id==='food-yoshoku-kobo-omiya'),kobo);
    assert.equal(rows.some(p=>p.id==='food-kiraku-mibu-sai'),kiraku);
    const daimin=![1,3].includes(mealDay);
    assert.equal(rows.some(p=>p.id==='food-daimin-fushimi-azumacho'),daimin);
    const otesuji=mealDay!==3;
    assert.equal(rows.some(p=>p.id==='food-fuji-otesuji'),otesuji);
    for(const key of ['shorai-gojo','kinyasu-maru']){
      assert.ok(!rows.some(p=>p.id==='food-'+key),key);
    }
    assert.ok(rows.some(p=>p.id==='food-annapurna-jujo'));
    const cocoOpen=today()<'2026-12-28'||today()>'2027-01-04';
    assert.ok(rows.some(p=>p.id==='food-shimotaya-yamashina'));
    assert.equal(rows.some(p=>p.id==='food-coco-kokocafe-fushimi'),cocoOpen);
    const fuchoOpen=today()<'2026-12-29'||today()>'2027-01-03';
    assert.equal(rows.some(p=>p.id==='food-fucho'),fuchoOpen);
    assert.ok(!rows.some(p=>p.id==='food-elfa-cafe'));
    assert.equal(rows.length,2+Number(cocoOpen)-Number(mealDay===2)+Number(otesuji)+Number(daimin)+Number(kobo)+Number(kiraku)+Number(kisshoin)+Number(yamashina)+1-Number(manpukuStopped)+Number(annapurnaConfirmed)+1+Number(fukusenrouOpen)+1+Number(iwakuraOpen)+[34,39,39,39,40][mealDay-1]+Number([1,2,3,5].includes(mealDay))+Number(today()<'2026-12-25'||today()>'2027-01-06')+Number(fuchoOpen)+Number(mealDay!==3)+Number(mealDay!==1)+Number(mealDay!==4)+Number(zenRegular)+2+Number(osandoRegular)+Number(iyasakaRegular)+1+Number(gangaLunch)+5+Number(![2,3].includes(mealDay))+Number(mealDay!==3&&(today()<'2027-01-01'||today()>'2027-01-03'))+6+Number([1,5].includes(mealDay)&&(today()<'2026-12-26'||today()>'2027-01-14'))+1);
    assert.ok(rows.some(p=>p.id==='food-yoshi-demachi'));
    assert.ok(rows.some(p=>p.id==='food-kitada-kumano'));
    assert.ok(rows.some(p=>p.id==='food-yashima-udon-higashiyama'));
    assert.equal(rows.some(p=>p.id==='food-myoshin-sobaya-taishogun'),![2,3].includes(mealDay));
    assert.ok(!rows.some(p=>p.id==='food-amazon-hyakumanben')); // Item-specific service time is unconfirmed.
    assert.equal(rows.some(p=>p.id==='food-nuu-kuinabashi'),mealDay!==1);
    assert.ok(rows.some(p=>p.id==='food-kawama-shokudo-kiyomizu'));
    assert.ok(rows.some(p=>p.id==='food-hotheart-nishiojioike')); // Branch menu confirms the weekday 680 yen curry.
    assert.ok(rows.some(p=>p.id==='food-udon-ikkyu-kamitobaguchi'));
    assert.equal(rows.some(p=>p.id==='food-zen-kyoto-eminence'),zenRegular);
    assert.equal(rows.some(p=>p.id==='food-dana-choga-shichiku'),mealDay!==3);
    assert.ok(!rows.some(p=>p.id==='food-chabana-kitaoji-horikawa'));
    assert.equal(rows.some(p=>p.id==='food-pizzeria-otto-utano'),[2,5].includes(mealDay));
    assert.ok(rows.some(p=>p.id==='food-brownie-higashino')&&rows.some(p=>p.id==='food-maha-sagaarashiyama'));
    assert.equal(rows.some(p=>p.id==='food-torisei-yodo'),mealDay!==1);
    assert.ok(!rows.some(p=>p.id==='food-yakiya-tanbaguchi'));
    assert.equal(match(shop('yakiya-tanbaguchi'),{...f,budget:'1000'}),mealDay!==1);
    assert.ok(rows.some(p=>p.id==='food-everest-shijo'));
    assert.equal(rows.some(p=>p.id==='food-cafe-manoir-saiin'),mealDay!==2); // 個店の平日ランチのみ。
    for(const p of rows){
      const chosen=matchingMeal(p,f);
      const i=chosen.items.find(i=>i.key===chosen.selected);
      assert.ok(i.service.some(w=>w.days.includes(mealDay)&&w.opens<=720&&720<w.closes),p.id);
      assert.ok(i.regular>=500&&i.regular<=800&&mealPrice(chosen)===i.regular);
    }
  }
  const campus=shop('ku-650113'),coop={audience:'kyotoCoop',affiliation:'visitor',find:'油そば'};
  assert.equal(match(campus,{...coop,timedOnly:false}),false);
  assert.equal(match(campus,{...coop,affiliation:'kyoto',timedOnly:false}),true);
  assert.equal(match(campus,{...coop,affiliation:'kyoto'}),false);
});

test('Zen remains searchable without a budget during its special-menu period',t=>{
  t.mock.timers.enable({apis:['Date']});
  const zen=shop('zen-kyoto-eminence');
  assert.ok(zen);
  for(const [utc,include] of [
    ['2026-12-30T03:00:00Z',true],['2026-12-31T03:00:00Z',false],
    ['2027-01-05T03:00:00Z',false],['2027-01-06T03:00:00Z',true],
  ]){
    t.mock.timers.setTime(Date.parse(utc));
    const f={...noon,find:zen.name};
    assert.equal(matches(zen,f,'demachi'),include,utc);
    assert.ok(matches(zen,{...f,budget:'',timedOnly:false},'demachi'),utc);
  }
});
