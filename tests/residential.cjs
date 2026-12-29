// Check the UI via a local subpath, with no external requests or real store actions.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
const cases=[
  ['fucho','２０４系統文化庁前・府庁前','一般価格・計算額','528円','660円','770円','一般の方も利用可','町域の中心','京都府の休日'],
  ['kanbaikan','寒梅館','支店確認済み','800円','一般の方も利用可','2027-01-06','町域の中心'],
  ['earth-kita','アースカフェ','チェーン共通参考','869円','町域の中心','不定休'],
  ['gonzo','青龍町229-3','支店確認済み','950円','町域の中心','火曜定休'],
  ['rinya','凜屋 百万遍店','支店確認済み','1,100円','提供曜日・時間未確認','建物の代表点'],
  ['kiran-demachi','田中関田町26-20','支店確認済み','790円','学生限定','2023-09-20','2番出口','カレーライス'],
  ['meien','お茶風味白身魚定食','支店確認済み','1,080円','680円','780円','提供曜日・時間未確認','町域の中心','2026-04-20'],
  ['kyoya','北白川東久保田町80','支店確認済み','910円','960円','町域の中心','2026-07-27'],
  ['kutsurogi','３２系統 東山二条','支店確認済み','たまごトースト','550円','概略位置'],
  ['seikatei','五目やきそば','支店確認済み','869円','概略位置','浄土寺'],
  ['gontaro-okazaki','岡崎公園 動物園前','支店確認済み','かけうどん','1,000円','建物の代表点'],
  ['minamoto','２０４系統植物園前','価格未確認','衣笠丼'],
  ['shiomi-tonton','ヤキメシ','資料間で相違','資料更新日 2026-05-15','770円','800円'],
  ['maru-rakuhoku','高野橋東詰','支店確認済み','590円','施設まで徒歩約1分・館内は別'],
  ['hiryu','フライングドラゴン','過去の掲載','資料更新日 2025-02-17','税込980円から','旨辛！つけめん']
];
async function run(){
  const browser=await chromium.launch({channel:'chrome'});
  try{
    for(const failure of ['normal','leaflet','geo']){
      const page=await browser.newPage({viewport:{width:360,height:844},hasTouch:true,locale:'ja-JP',timezoneId:'Asia/Tokyo'});
      const errors=[];
      page.setDefaultTimeout(7000);
      page.on('pageerror',e=>errors.push(e.message));
      await page.route('**/*',route=>{
        const u=new URL(route.request().url());
        const blocked=u.origin!==new URL(url).origin||
          failure==='leaflet'&&u.pathname.endsWith('/leaflet/leaflet.js')||
          failure==='geo'&&/\/data\/(geo|compact)\//.test(u.pathname);
        return blocked?route.abort():route.continue();
      });
      await page.clock.setFixedTime(new Date('2027-01-07T03:00:00Z'));
      await page.goto(url);
      await page.click('[data-tab=places]');
      await page.selectOption('#scope','all');
      for(const [key,query,label,...terms] of cases){
        await page.fill('#find',query);
        const selector='[data-place=food-'+key+']';
        const row=page.locator('#spots '+selector);
        assert.ok((await row.innerText()).includes(label),key+' list');
        await row.click();
        const panel=await page.innerText('#panel');
        const added=['kanbaikan','earth-kita','gonzo','rinya','fucho'].includes(key);
        for(const term of [label,...terms,'資料照合日 '+(['kyoya','maru-rakuhoku'].includes(key)?'2026-12-29':added?'2026-12-27':'2026-12-26')])assert.ok(panel.includes(term),key+' '+term);
        if(key==='hiryu')assert.doesNotMatch(panel,/2026-12-13|支店確認済み/);
        if(key==='shiomi-tonton')assert.equal(await page.locator('#panel a[href*="hitosara.com"]').count(),1);
        if(failure==='normal'){
          const pin=page.locator('#overlay .chosen'+selector);
          await pin.waitFor({state:'visible'});
          if(['meien','kyoya','kanbaikan','earth-kita','gonzo','fucho'].includes(key))assert.match(await pin.innerText(),/町中心/);
          const el=await pin.elementHandle();
          await el.evaluate(pin=>{
            const watch=new MutationObserver(records=>{
              if(records.some(r=>[...r.removedNodes].some(n=>n===pin||n.contains(pin))))pin.dataset.detached='yes';
            });
            watch.observe(pin.parentElement,{childList:true});
            pin.stopWatch=()=>watch.disconnect();
          });
          for(const height of [816,854,825,844]){
            await page.setViewportSize({width:360,height});
            await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done)))));
            assert.ok(await el.evaluate(n=>n.isConnected&&!n.dataset.detached&&n.classList.contains('chosen')&&n.getClientRects().length>0),key);
          }
          await el.evaluate(n=>n.stopWatch());
          await el.dispose();
        }else{
          await page.waitForFunction(message=>document.querySelector('#mapnote').textContent.includes(message),
            failure==='geo'?'背景取得失敗':'取得できません');
        }
        await page.locator('#panel .mealPrice').first().scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(out,'residential-'+failure+'-'+key+'.png')});
        await page.click('#panel [data-dialog=cost]');
        if(key==='maru-rakuhoku'){
          assert.match(await page.innerText('#budgets'),/利用 590円/);
        }else if(key==='rinya'){
          await page.selectOption('#costMealDay','d1');
          await page.fill('#costMealTime','12:00');
          assert.match(await page.innerText('#budgets'),/提供曜日・時間未確認/);
          assert.match(await page.innerText('#budgets'),/合計　対象外/);
        }else if(label==='支店確認済み'||label==='一般価格・計算額'){
          const [sku,amount,day,opens,end]={
            fucho:['plain','528円','d1','11:30','13:30'],
            kanbaikan:['lunch','800円','d4','11:00','15:30'],
            gonzo:['age','950円','d1','11:30','15:00'],
            'kiran-demachi':['rice','790円','d1','11:00','15:00'],
            meien:['fish','1,080円','d1','12:00','14:00'],
            kyoya:['kake','910円','d3','11:00','19:00'],
            kutsurogi:['egg','550円','d6','13:00','17:00'],
            seikatei:['noodle','869円','d4','17:00','21:30'],
            'gontaro-okazaki':['kake','1,000円','d4','11:00','21:00']
          }[key];
          assert.equal(await page.inputValue('#mealItem'),sku);
          await page.selectOption('#costMealDay',day);
          await page.fill('#costMealTime',opens);
          const budget=await page.innerText('#budgets');
          assert.ok(budget.includes('利用 '+amount),budget);
          assert.equal(budget.includes('別途乗車分は含みません'),key==='fucho'||!added&&key!=='kiran-demachi',budget);
          await page.fill('#costMealTime',end);
          assert.match(await page.innerText('#budgets'),/合計　対象外/);
          if(key==='meien'){
            await page.fill('#costMealTime','12:00');
            await page.selectOption('#mealItem','garlic');
            const rows=await page.innerText('#budgets');
            assert.match(rows,/提供曜日・時間未確認/);
            assert.match(rows,/合計　対象外/);
            assert.doesNotMatch(rows,/利用 680円/);
          }
          if(key==='seikatei'){
            await page.selectOption('#costMealDay','d2');
            await page.fill('#costMealTime','18:00');
            assert.match(await page.innerText('#budgets'),/営業日要確認/);
          }
        }else assert.match(await page.innerText('#budgets'),/合計　未確認/,key);
        await page.click('#close');
        await page.click('.back');
      }
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(failure,cases.length,'search, source, price and cost checks passed');
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
