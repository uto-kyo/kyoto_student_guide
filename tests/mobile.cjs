// Usage: node tests/mobile.cjs http://127.0.0.1:8937/kyoto_student_guide/ results.json
const {chromium}=require('playwright');
const fs=require('node:fs');
const [url,file]=process.argv.slice(2);
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 const results=[];
 console.log('Chrome',browser.version());
 try{
  for(let i=0;i<3;i++){
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    deviceScaleFactor:2,locale:'ja-JP',timezoneId:'Asia/Tokyo'});
   const dev=await page.context().newCDPSession(page);
   await dev.send('Network.enable');
   await dev.send('Network.emulateNetworkConditions',{offline:false,latency:80,downloadThroughput:1250000,uploadThroughput:375000});
   await dev.send('Emulation.setCPUThrottlingRate',{rate:4});
   const heap=async()=>{
    await dev.send('HeapProfiler.collectGarbage');
    return (await dev.send('Runtime.getHeapUsage')).usedSize;
   };
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url);
   await page.waitForSelector('.stop[data-station=kawara]');
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
   const bytes=()=>page.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((sum,e)=>sum+e.transferSize,0));
   const r={ready:Math.round(await page.evaluate(()=>performance.now())),initialBytes:await bytes(),initialHeap:await heap(),stations:[]};
   for(const id of ['kawara','kyoto','shijo','matsu','ima','nijo','kita','demachi']){
    const before=await bytes();
    const ms=await page.evaluate(async id=>{
     const frame=()=>new Promise(done=>requestAnimationFrame(done));
     const start=performance.now();
     document.querySelector('.stop[data-station='+id+']').click();
     await frame();
     while(!document.querySelector('#mapnote').textContent.includes('OSM')){
       if(performance.now()-start>15000)throw Error('Map timeout '+id);
       await frame();
     }
     await frame();
     return Math.round(performance.now()-start);
    },id);
    r.stations.push({id,ms,bytes:await bytes()-before,heap:await heap()});
    await page.click('#reset');
   }
   if(errors.length)throw Error(errors.join(','));
   results.push(r);await page.close();
   fs.writeFileSync(file,JSON.stringify(results,null,2));
   console.log('run',i+1,'ready ms',r.ready,'map ms',r.stations[0].ms,'end heap',r.stations.at(-1).heap);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
