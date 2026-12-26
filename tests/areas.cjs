const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const p=await browser.newPage({locale:'ja-JP',timezoneId:'Asia/Tokyo'});
  p.setDefaultTimeout(7000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto(url);
  const click=s=>p.locator(s).first().click();
  async function snap(name){
    await p.waitForTimeout(280);
    await p.waitForFunction(()=>document.querySelector('#mapnote').textContent!=='地図読込中');
    const data=await p.evaluate(()=>{
      const visible=sel=>Array.from(document.querySelectorAll(sel)).filter(n=>n.offsetWidth);
      const rect=el=>el.getBoundingClientRect();
      const pins=visible('.pin span,.road,.walk-end').map(rect);
      const blockers=visible('.scale,.layers,#north,.leaflet-control-attribution').map(rect);
      const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&
         Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
      const collisions=pins.filter((a,i)=>pins.slice(i+1).concat(blockers).some(b=>overlap(a,b))).length;
      return {collisions,paths:visible('.walk-path').length,exits:visible('.pin.exit').length,
        overflow:document.body.scrollWidth>innerWidth||document.querySelector('#panel').scrollWidth>document.querySelector('#panel').clientWidth+1};
    });
    await p.screenshot({path:path.join(out,name+'.png')});
    console.log(name,data.collisions,data.exits,data.overflow);
    assert.equal(data.overflow,false);
    return data;
  }
  const list=[['matsu','k02-1','life-matsu'],['shijo','k09-2','saiz-shijo'],['kawara','hk86-4','jankara-kawa'],['kyoto','k11-3','jankara-kyoto']];
  let issues=0;
  for(const width of [390,1280]){
    await p.setViewportSize({width,height:width===390?844:800});
    for(const [s,e,shop] of list){
      const prefix=width+'-'+s;
      await click('#choose');await click('#list [data-station='+s+']');
      await click('[data-tab=area]');
      const station=await snap(prefix);
      if(!station.exits||station.collisions)issues++;
      await click('#panel [data-exit='+e+']');
      const exit=await snap(prefix+'-exit');
      if(!exit.exits||exit.collisions)issues++;
      await click('[data-tab=places]');await click('#spots [data-place='+shop+']');
      const walk=await snap(prefix+'-shop');
      const chosen=await p.locator('.pin.chosen[data-place='+shop+'] span').boundingBox();
      const canvas=await p.locator('#canvas').boundingBox();
      assert.ok(chosen&&chosen.x>=canvas.x&&chosen.x+chosen.width<=canvas.x+canvas.width,prefix);
      if(!walk.exits||walk.collisions)issues++;
      assert.equal(await p.locator('.walk-path').count(),2);
      if(s==='matsu'){
        await click('[data-tab=area]');await click('[data-trail=kit]');
        const campus=await snap(prefix+'-campus');
        if(!campus.exits||campus.collisions)issues++;
      }
    }
  }
  await click('#choose');await click('#list [data-station=kawara]');
  await click('[data-tab=area]');await click('#panel [data-exit=hk86-2]');
  assert.match(await p.locator('#panel').innerText(),/座標未確認/);
  assert.equal(await p.locator('.pin[data-exit=hk86-2]').count(),0);
  await click('[data-tab=route]');await click('#filters summary');
  await p.selectOption('#time','t480');
  await p.selectOption('#speed','60');
  await p.selectOption('#connection','8');
  await click('#rows [data-route=kawara-base]');
  assert.match(await p.locator('#panel').innerText(),/初乗り 8:02/);
  await click('[data-tab=route]');
  await click('#moreRoutes summary');
  assert.match(await p.locator('#moreRoutes').innerText(),/烏丸御池/);
  await click('#choose');await click('#list [data-station=ima]');
  await click('#rows [data-route=ima-kura]');await click('#walkOnly');
  assert.equal(await p.locator('.walk-path').count(),0);
  assert.match(await p.locator('#walkInfo').innerText(),/未確認/);
  assert.deepEqual(errors,[]);
  assert.equal(issues,0);
  console.log('Four areas, exit IDs, walk visibility, weekday schedule, discovery, missing data passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
