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
   await p.selectOption('#scope','all');await count(30);
   await click('#meals');await p.selectOption('#budget','yen500');await count(1);
   await shot('filters');
   await p.selectOption('#budget','yen800');await count(4);
   await p.selectOption('#genre','弁当');await count(1);
   await click('.shopfilters summary');
   await shot('meal');await click('#spots [data-place=food-yushoku-kita]');
   await click('#panel [data-dialog=cost]');
   assert.match(await p.innerText('#budgets'),/合計　756円/);
   await p.selectOption('#costArea','shijo');
   assert.equal(await p.locator('#target option[value=food-ars]').count(),0);
   await p.selectOption('#target','asahi');
   assert.equal(await p.locator('#budgets article').count(),2);
   assert.match(await p.innerText('#result-food-asahi-shijo'),/合計　1,300円/);
   await p.selectOption('#costArea','demachi');
   await p.selectOption('#target','food-matsuya-hyaku');
   assert.match(await p.innerText('#budgets'),/合計　未確認/);
   await click('#close');await click('.back');await count(1);
   await click('.shopfilters summary');await click('#resetShops');
   await p.selectOption('#scope','all');await click('#meals');
   for(const [key,n] of [['student',10],['大盛無料',3],['おかわり',3],['大学限定',1],['',30]]){
    await p.selectOption('#perk',key);await count(n);
   }
   await click('.shopfilters summary');
   for(const shop of added){
    await p.fill('#find',shop.name);await count(1);
    await click('#spots [data-place='+shop.id+']');
    const pin=p.locator('.pin.chosen[data-place='+shop.id+']');
    await pin.waitFor({state:'visible'});
    assert.ok((await pin.getAttribute('aria-label')).includes(shop.name),shop.id);
    assert.equal(await p.locator('.walk-path').count(),0);
    assert.match(await p.innerText('#panel'),/徒歩経路は未確認/);
    const sources=await p.locator('#panel a').evaluateAll(a=>a.map(e=>e.href));
    const q=prices[shop.id];
    for(const u of [shop.source,shop.accessSource,q.reference?.source,q.priceSource,q.benefitSource,q.historical?.source].filter(Boolean)){
     assert.ok(sources.includes(new URL(u).href),shop.id+' '+u);
    }
    assert.ok(sources.some(u=>u.endsWith('/'+shop.osmId.slice(1))),shop.id);
    assert.ok(await p.evaluate(()=>['body','#panel'].every(s=>{const el=document.querySelector(s);return el.scrollWidth<=el.clientWidth+1})),shop.id);
    if(['food-matsuya-hyaku','food-marugame-kyoto','food-kairiki-nijo','food-ars'].includes(shop.id))await shot(shop.id);
    await click('.back');await count(1);
   }
   assert.deepEqual(errors,[]);
   console.log(width,added.length,'food markers, references, search, prices, totals and navigation passed');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
