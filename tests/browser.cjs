// Run against a project subpath. No Issue is submitted.
const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const url=process.argv[2]||'http://127.0.0.1:8937/kyoto_student_guide/';
const output=process.argv[3]||'qa';
const widths=process.argv.slice(4).map(Number);
async function run(){
 const browser=await chromium.launch({channel:'chrome'});
 try {
  const ctx=await browser.newContext({locale:'ja-JP',timezoneId:'Asia/Tokyo'});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(4500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))});
  const click=s=>p.locator(s).first().click();
  async function shot(name,width){
    await p.waitForTimeout(420);
    const data=await p.evaluate(()=>{
      const rect=s=>document.querySelector(s)?.getBoundingClientRect();
      const items=[...document.querySelectorAll('.pin span,.stop span')].filter(e=>e.offsetWidth);
      const labels=items.map(e=>e.getBoundingClientRect());
      const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
      const problems=labels.filter((a,i)=>labels.slice(i+1).some(b=>overlap(a,b)));
      const credit=rect('.leaflet-control-attribution');
      const small=[...document.querySelectorAll('button:not(.point,.node), input:not([type=checkbox]),select,summary')]
        .filter(el=>el.offsetWidth&&(el.offsetHeight<44||el.offsetWidth<44)).map(el=>el.id||el.textContent);
      return {overflow:['body','#panel','#body'].filter(s=>{const e=document.querySelector(s);return e.scrollWidth>e.clientWidth+1}),
       collisions:problems.length,small,labels:labels.length,
       credit:document.getElementById('paper').hidden===false||credit&&credit.bottom<=rect('#canvas').bottom+1&&credit.right<=innerWidth+1&&
         !overlap(credit,rect('#mapnote'))&&getComputedStyle(document.getElementById('overlay')).clipPath!=='none'&&
         credit.top>=rect('#canvas').bottom-20,
       real:document.getElementById('street').getAttribute('aria-pressed')};
    });
    await p.screenshot({path:path.join(output,width+'-'+name+'.png')});
    console.log(width,name,JSON.stringify(data));
    assert.deepEqual(data.overflow,[]);
    assert.equal(data.collisions,0);
    assert.deepEqual(data.small,[]);
    assert.ok(data.credit);
    assert.equal(data.real,['01-map','03-route'].includes(name)?'false':'true');
  }
  await p.goto(url);
  for(const width of widths.length?widths:[360,390,768,1280,1920]){
    await p.setViewportSize({width,height:width===1280?800:width===1920?1080:width===768?1024:844});
    await click('.wordmark');
    await p.mouse.move(0,0);
    await shot('01-map',width);
    if(width<=880){
      await click('#compareAll');
      assert.equal(await p.locator('#rows .option').count(),3);
      assert.equal(await p.locator('#handle').getAttribute('aria-expanded'),'true');
      await click('#reset');
    }
    await click('.stop[data-station=kawara] span');
    await shot('02-station',width);
    await click('.pin[data-exit=hk86-4]');
    await shot('02-exit',width);
    await click('[data-tab=route]');
    await click('#street');
    await click('#rows [data-route=kawara-shijo]');
    await shot('03-route',width);
    const text=await p.locator('#panel').innerText();
    for(const s of ['170円節約','340円節約','＋3分','徒歩13分'])assert.ok(text.includes(s),s);
    await click('#walkOnly');
    assert.match(await p.locator('#walkOnly').innerText(),/全体/);
    await shot('03-walk',width);
    await click('[data-tab=places]');
    await shot('04-list',width);
    await click('.pin[data-place=jankara-kawa]');
    await shot('04-place',width);
    assert.equal(await p.locator('.walk-path').count(),2);
    await click('[data-path=kawa-alt]');
    assert.match(await p.locator('.steps').innerText(),/209m/);
    await click('[data-path=kawa]');
    await click('nav [data-dialog=post]');
    await shot('05-post',width);
    await p.keyboard.press('Escape');
  }
  await click('#reset');
  await click('#choose');
  await p.fill('#query','かわらまち');
  await p.keyboard.press('Tab');await p.keyboard.press('Tab');await p.keyboard.press('Enter');
  assert.equal(await p.locator('#destination').innerText(),'京都河原町');
  await click('#filters summary');
  await p.selectOption('#walk','10');
  assert.equal(await p.locator('#rows [data-route=kawara-shijo]').count(),0);
  await p.selectOption('#walk','');
  await p.selectOption('#extra','5');
  assert.equal(await p.locator('#rows [data-route=kawara-shijo]').count(),1);
  await p.fill('[data-pass=kawara-base]','0');
  assert.match(await p.locator('#rows [data-route=kawara-base]').innerText(),/往復 0円/);
  await p.fill('[data-pass=kawara-base]','');
  await click('nav [data-dialog=cost]');
  await p.selectOption('#target','saiz');
  assert.match(await p.locator('#budgets').innerText(),/合計　未確認/);
  await click('#close');
  await click('#reset');await click('#choose');await click('#list [data-station=kura]');
  await click('[data-tab=places]');
  assert.match(await p.locator('#spots').innerText(),/加茂みたらし茶屋/);
  await click('#choose');await click('#list [data-station=castle]');
  await click('[data-tab=places]');
  assert.match(await p.locator('#spots').innerText(),/該当する施設/);
  await click('nav [data-dialog=post]');
  await p.evaluate(()=>{window.open=url=>window.testIssue=url});
  await click('#submit .primary');
  assert.equal(await p.evaluate(()=>window.testIssue),undefined);
  await p.fill('#title','経路の調査');await p.fill('#report','烏丸通 & 徒歩');await p.fill('#source','現地観察');
  for(const id of ['route','shop','crowd','fix','exit','walk','landmark']){
    await p.selectOption('#type',id);await click('#submit .primary');
    const u=new URL(await p.evaluate(()=>window.testIssue));
    assert.equal(u.origin+u.pathname,'https://github.com/uto-kyo/kyoto_student_guide/issues/new');
    assert.equal(u.searchParams.get('template'),id+'.md');
    assert.ok(u.searchParams.get('body').includes('烏丸通 & 徒歩'));
  }
  const download=p.waitForEvent('download');
  await click('#download');
  const file=await download;
  assert.equal(file.suggestedFilename(),'kyoto-campus-submission.json');
  const draft=JSON.parse(require('node:fs').readFileSync(await file.path(),'utf8'));
  assert.equal(draft.body,'烏丸通 & 徒歩');
  await click('#close');
  await click('nav [data-dialog=crowd]');
  assert.match(await p.locator('#body').innerText(),/祇園祭/);
  await click('#close');
  await click('.wordmark');
  await click('[data-tab=area]');
  assert.match(await p.locator('#panel').innerText(),/四条大橋/);
  await click('[data-tab=places]');
  await click('.shopfilters summary');
  await p.selectOption('#category','娯楽');
  assert.equal(await p.locator('#spots button').count(),1);
  await p.fill('#find','該当なし');
  assert.match(await p.locator('#spots').innerText(),/該当する施設/);
  assert.deepEqual(errors,[]);
  for(const failure of ['leaflet','geo','external']){
    const off=await ctx.newPage();
    off.setDefaultTimeout(5000);
    await off.route(failure==='geo'?'**/data/{geo,compact}/*':failure==='leaflet'?'**/leaflet/leaflet.js':target=>target.origin!==new URL(url).origin,r=>r.abort());
    await off.goto(url);
    await off.waitForFunction(()=>document.querySelector('#diagram[aria-pressed=true]'));
    await off.click('.stop[data-station=ima] span');await off.click('[data-route=ima-kura]');
    assert.match(await off.locator('#panel').innerText(),/40円節約/);
    await off.click('#reset');await off.click('.stop[data-station=kyoto] span');
    await off.click('[data-tab=places]');await off.click('#spots [data-place=tjoy]');
    assert.match(await off.locator('#panel').innerText(),/T・ジョイ/);
    await off.waitForFunction(label=>document.querySelector('#mapnote').textContent.includes(label),failure==='geo'?'背景取得失敗':failure==='leaflet'?'取得できません':'OSM');
    await off.click('[data-tab=area]');
    await off.click('#panel [data-exit=k11-3]');
    assert.match(await off.locator('#panel').innerText(),/烏丸塩小路南東/);
    await off.screenshot({path:path.join(output,failure+'-fallback.png')});
    await off.close();
  }
  console.log('Passed navigation, prices, keyboard, filters, forms, no-data, Leaflet/local data/external failures. Browser errors:',errors.length);
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
