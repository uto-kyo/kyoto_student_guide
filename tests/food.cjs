// Public navigation only. No requests to shops or Issue submissions.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
(async()=>{
 const {places}=await import('../data/places.js');
 const {prices}=await import('../data/prices.js');
 const added=places.filter(p=>p.id.startsWith('food-'));
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const width of [360,1280]){
   const p=await browser.newPage({viewport:{width,height:844},locale:'ja-JP',timezoneId:'Asia/Tokyo',hasTouch:true});
   const errors=[];
   p.setDefaultTimeout(8000);
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   await p.clock.setFixedTime(new Date('2026-12-13T03:00:00Z'));
   await p.goto(url);
   const click=s=>p.locator(s).first().click();
   const count=async n=>assert.equal(await p.locator('#spots button').count(),n);
   const shot=async name=>p.screenshot({path:path.join(out,width+'-food-'+name+'.png')});
   await click('[data-tab=places]');
   await p.selectOption('#scope','all');await count(125);
   await click('#meals');await p.selectOption('#budget','yen500to800');await count(29);
   await p.selectOption('#genre','丼');await count(6);
   await click('.shopfilters summary');
   await click('#spots [data-place=food-hotto-sai]');
   await click('#panel [data-dialog=cost]');
   assert.equal(await p.inputValue('#mealItem'),'katsu');
   assert.equal(await p.locator('#budgets article').count(),2);
   await p.selectOption('#mealItem','kara');
   for(const id of ['sai','nana'])assert.match(await p.innerText('#result-food-hotto-'+id),/利用 640円/);
   await p.locator('#result-food-hotto-sai').scrollIntoViewIfNeeded();
   await shot('takeout');await click('#close');await click('.back');
   await click('.shopfilters summary');await p.selectOption('#genre','');
   await p.selectOption('#budget','yen500');await count(6);
   await p.check('#includeReference');await count(16);
   await shot('filters');
   await click('.shopfilters summary');
   await shot('reference-list');
   await click('#spots [data-place=food-matsuya-hyaku]');
   assert.match(await p.innerText('#panel'),/チェーン共通参考/);
   await click('#panel [data-dialog=cost]');
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await shot('reference-cost');
   await click('#close');await click('.back');await count(16);
   await click('.shopfilters summary');assert.ok(await p.isChecked('#includeReference'));
   await p.selectOption('#budget','yen800');await count(49);
   await p.selectOption('#budget','yen1000');await count(63);
   await p.uncheck('#includeReference');
   await p.selectOption('#budget','yen800');await count(29);
   await p.selectOption('#genre','弁当');await count(4);
   await click('.shopfilters summary');
   await shot('meal');await click('#spots [data-place=food-yushoku-kita]');
   assert.match(await p.innerText('#panel'),/松ヶ崎から徒歩往復 0円　合計 756円/);
   await click('#panel [data-dialog=cost]');
   assert.match(await p.innerText('#budgets'),/合計　756円/);
   await p.selectOption('#mealItem','western');
   await p.fill('#extraFee','40');
   assert.match(await p.innerText('#budgets'),/合計　796円/);
   await shot('walking-cost');
   await p.fill('#extraFee','0');
   await p.selectOption('#target','food-veritas');
   assert.match(await p.innerText('#budgets'),/往復 0円/);
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await p.selectOption('#costArea','shijo');
   assert.equal(await p.locator('#target option[value=food-ars]').count(),0);
   await p.selectOption('#target','asahi');
   assert.equal(await p.locator('#budgets article').count(),2);
   assert.match(await p.innerText('#result-food-asahi-shijo'),/合計　1,300円/);
   await p.selectOption('#mealItem','standard');
   assert.match(await p.innerText('#result-food-asahi-shijo'),/合計　1,500円/);
   assert.equal(await p.locator('#mealItem option[value=student]').count(),0);
   await shot('two-shops');
   await p.selectOption('#costAudience','student');
   await p.selectOption('#mealItem','student');
   assert.match(await p.innerText('#result-food-asahi-shijo'),/合計　1,350円/);
   assert.match(await p.innerText('#result-food-asahi-shijo'),/条件付き試算/);
   await p.selectOption('#costAudience','');
   assert.equal(await p.inputValue('#mealItem'),'standard');
   assert.match(await p.innerText('#result-food-asahi-shijo'),/合計　1,500円/);
   assert.equal(await p.locator('#mealItem option[value=student]').count(),0);
   await p.selectOption('#costArea','demachi');
   await p.selectOption('#target','food-matsuya-hyaku');
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await click('#close');await click('.back');await count(4);
   await click('.shopfilters summary');await click('#resetShops');
   await p.selectOption('#scope','all');await click('#meals');
   for(const [key,n] of [['student',12],['大盛無料',9],['おかわり',4],['大学限定',1],['',125]]){
    await p.selectOption('#perk',key);await count(n);
   }
   await click('.shopfilters summary');
   await p.fill('#find','油そば');
   await click('.shopfilters summary');
   await p.selectOption('#budget','yen800');await count(0);
   await p.selectOption('#audience','kyotoCoop');await count(1);
   await p.selectOption('#mealDay','d1');await p.fill('#mealTime','11:30');await count(0);
   await p.selectOption('#mealAffiliation','kyoto');await count(1);
   await click('.shopfilters summary');
   await click('#spots [data-place=food-ku-650113]');
   await click('#panel [data-dialog=cost]');
   assert.match(await p.innerText('#budgets'),/利用 550円/);
   assert.equal(await p.inputValue('#costMealTime'),'11:30');
   await p.selectOption('#costMealAffiliation','visitor');
   assert.match(await p.innerText('#budgets'),/合計　対象外/);
   await p.fill('#costMealTime','13:00');
   assert.match(await p.innerText('#budgets'),/利用 550円/);
   await shot('coop');
   await p.selectOption('#costAudience','student');
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await click('#close');await click('.back');await click('.shopfilters summary');
   await p.selectOption('#audience','');await count(0);
   await p.fill('#find','トーストセット');await count(0);
   await p.fill('#mealTime','');await count(2);
   assert.match(await p.innerText('#spots'),/時間限定/);
   await p.fill('#mealTime','07:30');await count(2);
   await click('.shopfilters summary');
   await shot('breakfast');
   await click('#spots [data-place=food-shin-kita]');
   await click('#panel [data-dialog=cost]');
   assert.equal(await p.inputValue('#costMealDay'),'d1');
   assert.match(await p.innerText('#budgets'),/利用 750円/);
   await p.fill('#costMealTime','11:00');
   assert.match(await p.innerText('#budgets'),/合計　対象外/);
   await p.fill('#costMealTime','');
   assert.match(await p.innerText('#budgets'),/時間限定/);
   await click('#close');await click('.back');await click('.shopfilters summary');
   await p.fill('#mealTime','');await p.selectOption('#mealDay','');await p.selectOption('#mealAffiliation','');
   await p.selectOption('#budget','');await click('.shopfilters summary');
   await p.fill('#find','ぶっかけ');await count(3);
   await click('#spots [data-place=food-marugame-kyoto]');
   await click('#panel [data-dialog=cost]');
   assert.equal(await p.inputValue('#mealItem'),'bukkake');
   assert.equal(await p.locator('#budgets article').count(),2);
   await click('#close');await click('.back');
   await p.fill('#find','ざるそば');
   await click('#spots [data-place=food-ogiso]');
   await click('#panel [data-dialog=cost]');
   assert.equal(await p.inputValue('#mealItem'),'zaru');
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await p.selectOption('#mealItem','kake');
   assert.match(await p.innerText('#budgets'),/利用 680円/);
   await click('#close');await click('.back');
   await p.fill('#find','岡崎南御所町');await count(2);
   for(const [term,id] of [['岡崎南御所町34','food-yamamoto-menzou'],['岡崎南御所町19','food-gontaro-okazaki'],['下鴨神社前','food-kamo-mitarashi']]){
    await p.fill('#find',term);await count(1);
    assert.equal(await p.locator('#spots button').getAttribute('data-place'),id);
   }
   for(const shop of added){
    await p.fill('#find',shop.name);await count(1);
    await click('#spots [data-place='+shop.id+']');
    const pin=p.locator('.pin.chosen[data-place='+shop.id+']');
    await pin.waitFor({state:'visible'});
    assert.ok((await pin.getAttribute('aria-label')).includes(shop.name),shop.id);
    if(shop.lat>35.062){
     await p.waitForFunction(()=>document.querySelector('#mapnote').textContent.includes('一部未収録'));
     await shot(shop.id);
    }
    assert.equal(await p.locator('.walk-path').count(),0);
    assert.match(await p.innerText('#panel'),/徒歩経路は未確認/);
    const label=prices[shop.id].meal?(prices[shop.id].priceCaption||'支店確認済み'):prices[shop.id].reference?'チェーン共通参考':prices[shop.id].historical?'過去の掲載':prices[shop.id].evidence?'予算・合計の対象外':'価格未確認';
    assert.ok((await p.innerText('#panel')).includes(label),shop.id);
    const sources=await p.locator('#panel a').evaluateAll(a=>a.map(e=>e.href));
    const q=prices[shop.id];
    for(const u of [shop.source,shop.accessSource,q.reference?.source,q.priceSource,q.facilitySource,q.closure?.source,q.benefitSource,q.historical?.source,q.evidence?.source].filter(Boolean)){
     assert.ok(sources.includes(new URL(u).href),shop.id+' '+u);
    }
    if(shop.positionSource){
      assert.ok(sources.includes(shop.positionSource),shop.id);
      assert.match(await p.innerText('#panel'),/概略位置/);
      assert.equal(shop.osmId,undefined);
    }else assert.ok(sources.some(u=>u.endsWith('/'+shop.osmId.slice(1))),shop.id);
    if(['food-yamamoto-menzou','food-kamo-mitarashi'].includes(shop.id)){
     const panel=await p.innerText('#panel');
     for(const value of [q.unit,q.historical.asOf,q.historical.amount.toLocaleString('ja-JP')+'円','予算・合計の対象外']){
      assert.ok(panel.includes(value),shop.id+' '+value);
     }
     await shot(shop.id);
     await click('#panel [data-dialog=cost]');
     assert.match(await p.innerText('#budgets'),/合計　未確認/);
     await click('#close');
    }
    assert.ok(await p.evaluate(()=>['body','#panel'].every(s=>{const el=document.querySelector(s);return el.scrollWidth<=el.clientWidth+1})),shop.id);
    if(shop.id==='food-ohsho-hyaku'||shop.id==='food-nakau-kita'){
     const rice=shop.id==='food-ohsho-hyaku';
     await click('#panel [data-dialog=cost]');
     assert.equal(await p.locator('#budgets article').count(),rice?3:2);
     await p.selectOption('#mealItem',rice?'large':'egg');
     for(const id of rice?['ohsho-hyaku','ohsho-sanjo','ohsho-sai']:['nakau-kita','nakau-kyoto']){
      assert.match(await p.innerText('#result-food-'+id),rice?/利用 809円/:/利用 570円/);
     }
     await shot(shop.id);await click('#close');
    }
    if(['food-kura-kitayama','food-motokame','food-gonbe','food-sendai','food-maru-city','food-ku-650113','food-hotto-sai','food-halina','food-haikara','food-akky','food-miyabi','food-ogiso'].includes(shop.id))await shot(shop.id);
    await click('.back');await count(1);
   }
   assert.deepEqual(errors,[]);
   console.log(width,added.length,'food markers, references, search, prices, totals and navigation passed');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
