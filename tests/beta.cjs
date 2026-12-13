const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
      deviceScaleFactor:2,locale:'ja-JP',timezoneId:'America/New_York'});
    p.setDefaultTimeout(7500);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    const snap=async name=>{
      assert.ok(await p.evaluate(()=>['body','#panel','#body'].every(s=>{
        const el=document.querySelector(s);return el.scrollWidth<=el.clientWidth+1;
      })),name);
      await p.screenshot({path:path.join(out,'beta-'+name+'.png')});
    };
    const tap=selector=>p.locator(selector).first().tap();
    await p.clock.setFixedTime(new Date('2026-12-13T03:00:00Z'));
    await p.goto(url);
    await tap('#choose');
    await tap('#picker [data-dialog=coverage]');
    const rows=p.locator('#body .row');
    assert.equal(await rows.count(),20);
    assert.match(await p.innerText('#body'),/出口未登録13駅/);
    await snap('coverage');
    await tap('#body [data-station=kawara]');
    await p.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'));
    await tap('[data-tab=places]');
    assert.match(await p.innerText('#spots'),/対象期間前/);
    await tap('#spots [data-place=jankara-kawa]');
    assert.doesNotMatch(await p.innerText('#panel'),/160円|320円|130円/);
    await tap('nav [data-dialog=cost]');
    assert.equal(await p.inputValue('#booking'),'2026-12-13T12:00');
    for(const [at,expect] of [['2026-12-14T10:59','時間帯対象外'],['2026-12-14T11:00','1,020円'],
      ['2026-12-17T18:30','1,020円'],['2026-12-17T18:31','時間帯対象外'],['2026-12-18T11:00','期限切れ']]){
      await p.fill('#booking',at);
      assert.ok((await p.innerText('#result-jankara-kawa')).includes(expect),at);
      if(expect==='1,020円')assert.match(await p.innerText('#result-jankara-kyoto'),/810円/);
    }
    await p.fill('#booking','2026-12-15T11:30');
    await p.selectOption('#kind','member');
    assert.match(await p.innerText('#result-jankara-kawa'),/990円/);
    await snap('pricing');
    await tap('#close');
    await tap('[data-tab=route]');await tap('#filters summary');
    await p.selectOption('#order','crowd');await p.selectOption('#season','busy');
    assert.match(await p.innerText('#lead'),/全経路で未計測/);
    assert.match(await p.innerText('#rows'),/未確認/);
    await p.selectOption('#signal','5');await p.selectOption('#speed','60');
    await tap('#rows [data-route=kawara-shijo]');
    await tap('#walkOnly');
    assert.match(await p.innerText('#walkInfo'),/893m ・ 徒歩15分＋信号5分/);
    assert.match(await p.innerText('#walkInfo'),/計42分/);
    assert.doesNotMatch(await p.innerText('#panel'),/1,000m/);
    await p.waitForSelector('.walk-path');
    await snap('surface');
    await tap('#walkOnly');
    assert.match(await p.innerText('#panel'),/1,000m/);
    assert.equal(await p.locator('.walk-path:visible').count(),0);
    await tap('#choose');
    const ids=await p.locator('#list button').evaluateAll(els=>els.map(e=>e.dataset.station));
    assert.equal(ids.length,20);
    for(const id of ids){
      await tap('#list [data-station='+id+']');
      await p.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'));
      await tap('[data-tab=area]');
      await p.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'));
      assert.match(await p.innerText('#panel'),/座標あり/);
      assert.ok(await p.locator('.leaflet-control-attribution a').isVisible());
      await tap('#choose');
    }
    assert.deepEqual(errors,[]);
    await p.close();
    const fallback=await browser.newPage();
    await fallback.route('**/compact/*.gz',r=>r.abort());
    await fallback.goto(url);
    await fallback.click('#street');
    await fallback.waitForFunction(()=>document.querySelector('#mapnote').textContent.includes('OSM'),null,{timeout:7000});
    console.log('20 station maps, touch, JST pricing, walking conditions, crowding, attribution and gzip fallback passed.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
