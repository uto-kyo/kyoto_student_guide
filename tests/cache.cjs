// Simulate Pages cache headers on the same origin. No connection to production.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root='/kyoto_student_guide/';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.gz':'application/gzip','.png':'image/png'};
const previous=process.argv[2]||'v0.2.0-beta';
const previousCount=Number(process.argv[3]||30);
let old=true;
const server=http.createServer((req,res)=>{
  const file=req.url.split('?')[0].slice(root.length)||'index.html';
  if(!req.url.startsWith(root)||!/^((published\/[a-f0-9]+\/)?(data|assets)\/[\w./-]+|index\.html)$/.test(file)||file.includes('..')){
    res.writeHead(404).end();return;
  }
  try{
    const data=old?execFileSync('git',['show',previous+':'+file],{maxBuffer:5000000}):fs.readFileSync(file);
    res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'max-age=600'}).end(data);
  }catch{res.writeHead(404).end()}
});
(async()=>{
  const {places}=await import('../data/places.js');
  const count=places.filter(p=>p.category==='食事').length;
  const browser=await chromium.launch({channel:'chrome'});
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const url='http://127.0.0.1:'+server.address().port+root;
    const ctx=await browser.newContext();
    const errors=[];
    async function visit(suffix){
      const page=await ctx.newPage();
      page.on('pageerror',e=>errors.push(e.message));
      const urls=[];
      page.on('response',r=>{
        if(!r.ok())errors.push(r.url());
        if(r.url().startsWith(url)&&r.request().resourceType()!=='document')urls.push(r.url().slice(url.length));
      });
      await page.goto(url+suffix);
      assert.equal(await page.locator('.stop[data-station]').count(),20);
      await page.click('.stop[data-station=kyoto] span');
      await page.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'),null,{timeout:10000});
      await page.click('[data-tab=places]');
      await page.selectOption('#scope','all');
      if(old)assert.equal(await page.locator('#spots button').count(),previousCount);
      else{
        assert.equal(await page.locator('#spots button').count(),count);
        assert.ok(urls.some(u=>u.endsWith('/data/prices.js')));
        assert.ok(urls.some(u=>u.endsWith('/leaflet/leaflet.js')));
        assert.ok(urls.some(u=>u.endsWith('.gz')));
        for(const u of urls)assert.match(u,/^published\/[a-f0-9]{20}\//);
      }
      assert.deepEqual(errors,[]);
      return page;
    }
    const prior=await visit('');
    old=false;
    // Only HTML is revalidated. Do not change the URLs of dependencies in this test.
    const current=await visit('?next');
    await current.reload();
    await current.locator('#diagram[aria-pressed=true]').waitFor();
    await prior.click('#reset');
    await prior.click('.stop[data-station=shijo] span');
    await prior.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'));
    // Let stale HTML load after the switch even if its entire module graph has been evicted.
    const frozen=execFileSync('git',['show',previous+':index.html']);
    const cold=await browser.newPage();
    cold.on('pageerror',e=>errors.push(e.message));
    await cold.route(url,route=>route.fulfill({contentType:'text/html',body:frozen}));
    await cold.goto(url);
    await cold.click('.stop[data-station=kyoto] span');
    await cold.waitForFunction(()=>document.querySelector('#mapnote').innerText.includes('OSM'));
    await cold.click('[data-tab=places]');
    await cold.selectOption('#scope','all');
    if(frozen.includes('published/'))assert.equal(await cold.locator('#spots button').count(),previousCount);
    assert.deepEqual(errors,[]);
    console.log(previous+' → new HTML with warm cache, reload, old tab map: OK;',count,'restaurants.');
  }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
