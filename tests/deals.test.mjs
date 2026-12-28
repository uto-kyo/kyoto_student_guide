import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';

const get = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const page=get('deals.html');
const records=[...page.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)].map(([,attrs,body])=>{
 const data=Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([,k,v])=>[k,v]));
 return {data,body,querySelectorAll:()=>[...body.matchAll(/<(?:h[234]|p class="deal-area"|p class="deal-benefit"|span class="deal-badge")>([^<]*)</g)].map(m=>({textContent:m[1]})),dataset:{area:data['data-area'],kind:data['data-kind'],review:data['data-review'],visibleFrom:data['data-visible-from'],visibleThrough:data['data-visible-through']},hidden:false};
});

const groups=[...page.matchAll(/<section class="deal-chain"[^>]*>([\s\S]*?)<\/section>/g)].map(([,body])=>({
  hidden:false, body,
  querySelectorAll:()=>records.filter(r=>body.includes(`id="${r.data.id}"`))
}));
test('only explicit eligible chains receive group headings and keep their individual linked offers',()=>{
 const data=JSON.parse(get('data/deals-expansion.json'));
 const chains=Object.entries(data.brands).filter(([,b])=>b.chainLabel);
 assert.equal(groups.length,chains.length);
 for(const [key,brand] of chains){
   const group=groups.find(g=>g.body.includes(`>${brand.chainLabel}</h3>`));
   assert.ok(group);
   assert.deepEqual(group.querySelectorAll().map(r=>r.data.id),data.stores.filter(s=>s.brand===key).map(s=>s.id));
 }
 assert.ok(groups.every(g=>g.querySelectorAll().length>1));
});
test('Pages navigation, original headings and self-contained deal cards',()=>{
 for(const file of ['index.html','tools/index.template.html']) assert.match(get(file),/href="\.\/deals\.html"/);
 assert.match(page,/href="\.\/index\.html"/);
 assert.match(page,/<html lang="ja">/);
 assert.doesNotMatch(page,/<script\b[^>]*\bsrc=|<iframe\b|<img\b|innerHTML|DEAL_CARDS/i);
 assert.equal(new Set(records.map(r=>r.data.id)).size,records.length);
 const expansion=JSON.parse(get('data/deals-expansion.json'));
 assert.equal(expansion.stores.length,119);
 assert.equal(records.length,123);
 assert.equal(expansion.stores.filter(s=>expansion.brands[s.brand].kind==='student').length,69);
 assert.equal(new Set(expansion.stores.map(s=>s.url)).size,119);
 const areas=new Set(['kitaoji','matsugasaki','ichijoji','takano','hyakumanben','kyoto','center','west','campus','south','higashiyama']);
 for(const {data,body,dataset} of records){
  assert.equal(data.class,'deal-card');
  assert.ok(areas.has(dataset.area));
  assert.ok(['student','coupon','age'].includes(dataset.kind));
  for(const css of ['deal-benefit','deal-conditions','deal-checked','deal-links']) assert.ok(body.includes(css));
  assert.match(body,/<a href="https:\/\//);
  if(dataset.review==='true') assert.match(body,/撮影日不明/);
  else assert.match(body,/20\d\d-\d\d-\d\d/);
 }
 assert.equal(records.filter(x=>x.dataset.review==='true').length,2);
 assert.match(page,/id="filter-form" hidden/);
});

test('area, offer type, and unverified filters combine, reset, and show empty state',()=>{
 const ids=['deal-list','filter-form','filter-area','filter-kind','filter-review','filter-query','deal-count','no-results','filter-clear','empty-clear'];
 const el=Object.fromEntries(ids.map(id=>[id,{value:'',hidden:true,checked:false,events:{},
   addEventListener(k,f){this.events[k]=f;}}]));
 el['deal-list'].querySelectorAll=selector=>selector==="article.deal-card"?records:groups;
 el['filter-area'].options=[{value:'matsugasaki',textContent:'松ヶ崎・北山・京都北部'}];
 const DateForTest=class extends Date {static now(){return Date.parse('2027-01-01T00:00:00+09:00');}};
 runInNewContext(page.match(/<script>([\s\S]*?)<\/script>/)[1],{Date:DateForTest,document:{getElementById:id=>el[id]}});
 const visible=()=>records.filter(r=>!r.hidden);
 const set=(id,value)=>{el[id][id==='filter-review'?'checked':'value']=value;el[id].events.change();};
 assert.equal(el['filter-form'].hidden,false);
 assert.equal(visible().length,116);
 set('filter-area','higashiyama');
 assert.deepEqual(visible().map(r=>r.data.id).sort(),['deal-crafts-museum-kyodent','deal-kyocera-collections','deal-kyoto-zoo-campus','deal-sen-oku-kyoto']);
 set('filter-area','matsugasaki');
 assert.ok(visible().some(r=>r.data.id==='life-matsugasaki'));
 assert.ok(visible().every(r=>r.dataset.area==='matsugasaki'));
 set('filter-kind','student');
 assert.ok(visible().some(r=>r.data.id==='kairikiya-kitayama'));
  assert.ok(visible().some(r=>r.data.id==='deal-suba-kitayama-student'));
 assert.ok(visible().every(r=>r.dataset.area==='matsugasaki'&&r.dataset.kind==='student'));
 set('filter-kind','age');
 assert.equal(visible().length,0);
 set('filter-kind','student');
 set('filter-review',true);
 assert.equal(visible().length,0);
 assert.equal(el['no-results'].hidden,false);
 el['empty-clear'].events.click();
 assert.equal(visible().length,116);
 assert.equal(el['no-results'].hidden,true);
 set('filter-kind','age');
 assert.deepEqual(visible().map(r=>r.data.id),['deal-demachiza']);
 set('filter-kind','');
 set('filter-review',true);
 assert.deepEqual(visible().map(r=>r.data.id).sort(),['roman-hyakumanben','vivace']);
 el['filter-clear'].events.click();
 assert.equal(visible().length,116);
 el['filter-query'].value='マクドナルド　百万遍'; el['filter-query'].events.input();
 assert.deepEqual(visible().map(r=>r.data.id),['deal-mcd-26537']);
 el['filter-query'].value='まくどなるど　百万遍'; el['filter-query'].events.input();
 assert.deepEqual(visible().map(r=>r.data.id),['deal-mcd-26537']);
 el['filter-query'].value='https://'; el['filter-query'].events.input();
 assert.equal(visible().length,0);
 el['empty-clear'].events.click();
 assert.equal(visible().length,116);
});

test('JST date window excludes expired and future coupons without affecting undated records',()=>{
 const ids=['deal-list','filter-form','filter-area','filter-kind','filter-review','filter-query','deal-count','no-results','filter-clear','empty-clear'];
 const el=Object.fromEntries(ids.map(id=>[id,{value:'',hidden:true,checked:false,addEventListener(){}}]));
 el['deal-list'].querySelectorAll=selector=>selector==="article.deal-card"?records:groups; el['filter-area'].options=[];
 let ms;
 const Clock=class extends Date {static now(){return ms;}};
 for(const [instant,n] of [['2026-12-26T14:59:59.999Z',0],['2026-12-26T15:00:00Z',6],['2026-12-31T14:59:59.999Z',6],['2026-12-31T15:00:00Z',0]]){
  ms=Date.parse(instant);
  runInNewContext(page.match(/<script>([\s\S]*?)<\/script>/)[1],{Date:Clock,document:{getElementById:id=>el[id]}});
  assert.equal(records.filter(r=>r.dataset.visibleThrough&&!r.hidden).length,n,instant);
  assert.equal(records.filter(r=>!r.dataset.visibleThrough&&!r.hidden).length,116,instant);
 }
 assert.match(page,/data-visible-through="2026-12-31" hidden>/);
});

test('age rates remain distinct and railway price dates are explicit',()=>{
 assert.deepEqual(records.filter(r=>r.dataset.kind==='age').map(r=>r.data.id),['deal-demachiza']);
 const card=records.find(r=>r.data.id==='deal-railway-museum');
 assert.equal(card.dataset.kind,'student');
 assert.match(card.body,/2027年2月28日まで1,300円、3月1日以降1,400円/);
});

test('facility benefits distinguish enrollment from student ID only',()=>{
 for(const id of ['deal-shimogamo-mitsui','deal-murin-an']){
  const r=records.find(x=>x.data.id===id);
  assert.match(r.body,/100円/);
  assert.match(r.body,/携帯会員証と学生証/);
 }
 const museum=records.find(x=>x.data.id==='deal-kyoto-university-museum');
 assert.match(museum.body,/在籍する学生は観覧無料/);
 assert.match(museum.body,/KYO-DENT登録は不要/);
});

test('Daikoku coupon is a source notice, not a verified branch discount',()=>{ const r=records.find(r=>r.data.id==='deal-daikoku-coupon'); assert.equal(r.dataset.kind,'coupon'); assert.match(r.body,/100円/); assert.match(r.body,/明記されていません/); assert.doesNotMatch(r.body,/伏見桃山|東福寺/); assert.ok(!groups.some(g=>g.body.includes('deal-daikoku-coupon'))); });

test('Kairikiya has one initially closed group and the historic branches live inside it',()=>{
 const group=groups.find(g=>g.body.includes('id="chain-kai"'));
 assert.ok(group);
 assert.match(group.body, /150円[\s\S]*<details><summary>店舗を見る<\/summary>/);
 assert.ok(group.querySelectorAll().some(r=>r.data.id==='kairikiya-honten'));
 assert.ok(group.querySelectorAll().some(r=>r.data.id==='kairikiya-kitayama'));
});

test('one compact chain list follows filters and count and precedes all individual cards',()=>{
 const individual=page.indexOf('id="individual-deals"'),chains=page.indexOf('id="chain-deals"');
 assert.ok(page.indexOf('id="filter-form"') < page.indexOf('id="deal-count"'));
 assert.ok(page.indexOf('id="deal-count"') < chains && chains < individual);
 assert.equal((page.match(/id="chain-deals-heading"/g)||[]).length,1);
 assert.doesNotMatch(page.slice(individual),/class="deal-chain"/);
 assert.equal((page.slice(chains,individual).match(/class="deal-chain"/g)||[]).length,groups.length);
 assert.match(page.slice(chains,individual),/アプリクーポン/);
 assert.match(page.slice(individual),/id="chinyu-honten"/);
});


test('衣笠の会計時学割と、里乃家・将月の団体コースを適用条件のまま掲載',()=>{
  const a=records.find(r=>r.data.id==='deal-tunanuts-kinugasa');
  const b=records.find(r=>r.data.id==='deal-satonoya-tanaka');
  const c=records.find(r=>r.data.id==='deal-shogetsu-fukakusa');
  assert.ok([a,b,c].every(r=>r?.dataset.kind==='student'&&!r.dataset.visibleThrough));
  assert.match(a.body,/1,000円以上.*学生証/);
  assert.match(b.body,/3,800円.*4,600円/);
  assert.match(b.body,/2名以上/);
  assert.match(c.body,/2,200円/);
  assert.match(c.body,/4名以上.*17:30/);
  assert.match(c.body,/併用不可/);
});

test('Kawaramachi seat discount and Imadegawa student-only set retain eligibility and scope',()=>{
 const seat=records.find(r=>r.data.id==='deal-jiqoo-next-kawaramachi'),meal=records.find(r=>r.data.id==='deal-indigo-imadegawa');
 for(const r of [seat,meal]){assert.equal(r.dataset.kind,'student');assert.ok(!r.dataset.visibleThrough);assert.ok(!groups.some(g=>g.body.includes(r.data.id)));}
 assert.match(seat.body,/席料金20%OFF/);
 assert.match(seat.body,/会員証と学生証.*遠隔スタッフ.*Web予約は対象外/);
 assert.match(seat.body,/特別料金との併用は確認できていません/);
 assert.match(meal.body,/1,050円（税込）/);
 assert.match(meal.body,/学生限定の別メニュー.*通常セットの値引きではありません.*提示を求められる場合あり/);
 assert.doesNotMatch(meal.body,/割引率|20%/);
 for(const src of ['data/places.js','data/prices.js','data/food-transit.js']) for(const id of [seat.data.id,meal.data.id]) assert.ok(!get(src).includes(id));
});

test('culture offers preserve ordinary prices and incompatible eligibility',()=>{
 const cs=Object.fromEntries(records.filter(r=>['deal-kyoto-national-museum-campus','deal-museum-of-kyoto','deal-sen-oku-kyoto','deal-kyocera-collections','deal-kyoto-manga-museum'].includes(r.data.id)).map(r=>[r.data.id,r]));
 assert.equal(Object.keys(cs).length,5);
 for(const [id,r] of Object.entries(cs)){
  assert.equal(r.dataset.kind,'student');
  assert.ok(!r.dataset.visibleThrough);
  assert.ok(!groups.some(g=>g.body.includes(id)));
  for(const path of ['data/places.js','data/prices.js','data/food-transit.js']) assert.ok(!get(path).includes(id));
 }
 assert.match(cs['deal-kyoto-national-museum-campus'].body,/加盟校の学生は無料.*大学生350円/);
 assert.match(cs['deal-museum-of-kyoto'].body,/大学生等400円.*一般600円/);
 assert.match(cs['deal-sen-oku-kyoto'].body,/学生600円.*学生800円/);
 for(const id of ['deal-kyocera-collections','deal-kyoto-manga-museum']) assert.match(cs[id].body,/携帯会員証と学生証/);
 assert.match(cs['deal-kyocera-collections'].body,/コレクションルーム100円/);
 assert.match(cs['deal-kyoto-manga-museum'].body,/通常入館960円.*大人1,200円/);
 assert.doesNotMatch(cs['deal-kyoto-manga-museum'].body,/100円/);
});

test('Kyoto Family Kasei is a student-offer card, not an unrestricted or priced meal',()=>{
 const card=records.find(r=>r.data.id==='deal-kasei-kyoto-family');
 assert.equal(card.dataset.kind,'student');
 assert.equal(card.dataset.area,'west');
 assert.match(card.body,/ドリンク1杯無料/);
 assert.match(card.body,/学生証の提示が必須/);
 assert.match(card.body,/併用不可/);
 assert.match(card.body,/購入条件・対象ドリンク・終了日の記載はありません/);
});

test('Bouldering student prices keep the first-visit rate, rentals and booking distinct',()=>{
 const rocher=records.find(r=>r.data.id==='deal-rocher-momoyama'),push=records.find(r=>r.data.id==='deal-push-the-limit-kuze');
 assert.equal(rocher.dataset.kind,'student'); assert.equal(push.dataset.kind,'student');
 assert.match(rocher.body,/学生|大学生/); assert.match(rocher.body,/貸靴350円は別/); assert.match(rocher.body,/一般2,500円/);
 assert.match(push.body,/初回90分/); assert.match(push.body,/学生2,800円/); assert.match(push.body,/要予約/); assert.match(push.body,/初回レンタル用品無料/);
});

test('new student offers keep student and admission conditions explicit',()=>{
 const entries=JSON.parse(get('data/deals-expansion.json'));
 const b=entries.brands;
 assert.match(b['jun-marutamachi'].conditions,/SNS.*明記なし/);
 assert.match(b['movix-kyoto-student'].benefit,/1,600円.*2,100円/);
 assert.match(b['kyoto-zoo-campus'].conditions,/会員証と学生証/);
 assert.match(b['nijo-castle-campus'].conditions,/本丸.*事前予約必須/);
 });

test('Tokutoku Rakusai future paper coupon appears only on its JST redemption dates',()=>{
 const card=records.find(r=>r.data.id==='deal-tokutoku-rakusai-paper-202701');
 assert.equal(card.dataset.visibleFrom,'2027-01-09');
 assert.equal(card.dataset.visibleThrough,'2027-01-31');
 assert.match(card.body,/税込700円以上/);
 const ids=['deal-list','filter-form','filter-area','filter-kind','filter-review','filter-query','deal-count','no-results','filter-clear','empty-clear'];
 const el=Object.fromEntries(ids.map(id=>[id,{value:'',hidden:true,checked:false,addEventListener(){}}]));
 el['deal-list'].querySelectorAll=selector=>selector==="article.deal-card"?records:groups; el['filter-area'].options=[];
 let ms; const Clock=class extends Date {static now(){return ms;}};
 for(const [iso,expected] of [['2027-01-08T14:59:59.999Z',false],['2027-01-08T15:00:00Z',true],['2027-01-31T14:59:59.999Z',true],['2027-01-31T15:00:00Z',false]]){
  ms=Date.parse(iso);runInNewContext(page.match(/<script>([\s\S]*?)<\/script>/)[1],{Date:Clock,document:{getElementById:id=>el[id]}});
  assert.equal(!card.hidden,expected,iso);
 }
});

test('New leisure student offers preserve branch identity, price basis and period conditions',()=>{
 const entry=id=>records.find(r=>r.data.id==='deal-'+id);
 const g=groups.find(x=>x.body.includes('id="chain-kaikatsu-club"'));
 const r=groups.find(x=>x.body.includes('id="chain-round1-bowling"'));
 assert.deepEqual(g.querySelectorAll().map(x=>x.data.id),['deal-kaikatsu-kawaramachi','deal-kaikatsu-kawaramachi-2','deal-kaikatsu-saiin']);
 assert.deepEqual(r.querySelectorAll().map(x=>x.data.id),['deal-round1-kawaramachi-bowling','deal-round1-fushimi-bowling']);
 assert.match(g.body,/席料20%引き.*?食品・販売品・Webマネー・ゲスト/s);
 assert.match(g.body,/4月1日.*4月2日/);
 assert.match(r.body,/貸靴440円.*特別営業期間/);
 assert.match(entry('bg-kawaramachi').body,/2,400円.*1ドリンク.*18:00.*22:00.*3時間保障/s);
 assert.match(entry('parque-kamigamo-karaoke').body,/カラオケ・ビリヤード.*10%引き.*卓球は対象として確認されていません/s);
 assert.match(entry('parque-kamigamo-futsal').body,/1,000円引き.*6,500円.*TACPO.*併用不可/s);
 assert.match(entry('round1-fushimi-spocha').body,/高校生・大学生・専門学生.*学生証.*併用不可/s);
 assert.ok(!r.querySelectorAll().includes(entry('round1-fushimi-spocha')));
});

test('Two KYO-DENT museum admissions stay separate from regular fees, transport and experiences',()=>{
 const school=records.find(r=>r.data.id==='deal-school-history-kyodent');
 const craft=records.find(r=>r.data.id==='deal-crafts-museum-kyodent');
 assert.equal(school.dataset.kind,'student');
 assert.equal(craft.dataset.kind,'student');
 assert.equal(school.dataset.area,'center');
 assert.equal(craft.dataset.area,'higashiyama');
 for(const card of [school,craft]){
  assert.match(card.body,/大学コンソーシアム京都加盟の大学・短大/);
  assert.match(card.body,/携帯会員証と学生証の両方/);
  assert.equal(card.dataset.visibleThrough,undefined);
 }
 assert.match(school.body,/150円.*300円/s);
 assert.match(school.body,/企画展・特別展.*1日券の240円とは別.*12月28日〜1月4日/s);
 assert.match(craft.body,/入館100円.*一般・大学生500円/s);
 assert.match(craft.body,/東山駅1番出口.*体験料金.*100円引きとは別.*1月4日10:00再開/s);
});

test('BIG ECHO confirms only two Kyoto branches under one student offer with separately dated comparison prices',()=>{
 const g=groups.find(x=>x.body.includes('id="chain-big-echo-kyoto-student"'));
 assert.deepEqual(g.querySelectorAll().map(x=>x.data.id),['deal-big-echo-kyoto-karasuma','deal-big-echo-kyoto-ekimae']);
 assert.match(g.body,/学生証.*12月18日〜2027年1月3日.*学割480円／会員560円／一般800円.*1月4日以降.*学割210円／会員210円／一般300円/s);
 assert.match(g.body,/ドリンクバー込み.*別途有料の1ドリンク.*ひとりカラオケ/s);
});

test('資料館の非会員料金と無料対象、および西院の学生専用ランチを分ける',()=>{
 const kit=records.find(r=>r.data.id==='deal-kit-museum-student');
 const sh=records.find(r=>r.data.id==='deal-shorai-saiin-student');
 for(const row of [kit,sh]) assert.equal(row.dataset.kind,'student');
 assert.match(kit.body,/一般の通常入館は200円、大学生150円.*学生証を提示すると無料.*1月5日は休館/s);
 assert.match(sh.body,/950円（税込）.*通常Aランチは税込1,000円.*同じセットの値引きではありません.*五条店への適用は未確認/s);
});

test('Shubha Bihani City Hall student menu stays distinct from general curry rice',()=>{
 const card=records.find(r=>r.data.id==='deal-suba-shiyakusho-student');
 assert.equal(card.dataset.kind,'student');
 assert.equal(card.dataset.area,'center');
 assert.match(card.body,/学生ランチ 890円（税込）/);
 assert.match(card.body,/通常のカレーライスランチは同価格で別内容/);
 assert.match(card.body,/学生証の提示要否・対象の学校種別・終了日の記載はありません/);
 assert.match(card.body,/strJ003984463\/lunch\//);
});

test('Nishijin noodle upgrade and Demachiyanagi group menu keep their different terms',()=>{
 const ramen=records.find(r=>r.data.id==='deal-dekitaizo-student');
 const group=records.find(r=>r.data.id==='deal-emifuku-demachi-student');
 assert.equal(ramen.dataset.kind,'student');
 assert.equal(group.dataset.kind,'student');
 assert.match(ramen.body,/注文時に学生証.*並の料金で大盛/);
 assert.match(group.body,/1人3,500円（税込）/);
 assert.match(group.body,/4名以上、来店前日23時までに予約、現金払い/);
 assert.match(group.body,/通常の単品食事とは別/);
});

test('北山店の学生ランチと上賀茂の麺大盛無料は別の特典',()=>{
  const expansion=JSON.parse(get('data/deals-expansion.json'));
  const a=expansion.brands['kokeshi-misonobashi-student'],b=expansion.brands['suba-kitayama-student'];
  assert.equal(a.kind,'student');
  assert.match(a.conditions,/並900円／大1,000円/);
  assert.match(a.conditions,/学生証の提示要否.*記載はありません/);
  assert.match(b.benefit,/890円/);
  assert.match(b.conditions,/学生証の提示が必要/);
  assert.match(b.conditions,/カレーライスランチは同じ890円で別内容/);
  assert.ok(['deal-kokeshi-misonobashi-student','deal-suba-kitayama-student'].every(id=>records.find(r=>r.data.id===id)?.dataset.kind==='student'));
});

test('松ヶ崎のうしまけたは金額値引きではなく対象の明記がない大盛サービス',()=>{
  const expansion=JSON.parse(get('data/deals-expansion.json'));
  const benefit=expansion.brands['ushimaketa-student'];
  assert.equal(benefit.kind,'student');
  assert.match(benefit.benefit,/大盛サービス/);
  assert.match(benefit.conditions,/現金値引きではありません/);
  assert.match(benefit.conditions,/学生証の提示要否.*記載なし/);
  const rendered=records.find(r=>r.data.id==='deal-ushimaketa-student');
  assert.equal(rendered?.dataset.area,'matsugasaki');
  assert.equal(rendered?.dataset.kind,'student');
});
