// Local or deployed Pages subpath. Follow no external links.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    for(const width of [375,390,1280]){
      const page=await browser.newPage({viewport:{width,height:844},isMobile:width<600,hasTouch:width<600,locale:'ja-JP',timezoneId:'Asia/Tokyo'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
      await page.addInitScript(()=>{
        for(const key of ['getCurrentPosition','watchPosition'])navigator.geolocation[key]=()=>{throw Error('Unexpected geolocation request')};
      });
      page.setDefaultTimeout(7000);
      const shot=async name=>{
        await page.waitForTimeout(350); // let Chrome's tap highlight fade
        await page.screenshot({path:path.join(out,width+'-compare-'+name+'.png')});
      };
      const click=s=>width<600?page.tap(s):page.click(s);
      const state=()=>page.evaluate(()=>[
        ...[...document.querySelectorAll('#modal input,#modal select,#panel input,#panel select')].map(el=>[el.id,el.value]),
        document.querySelector('#modal').scrollTop,document.querySelector('#panel').scrollTop,
        document.querySelector('#costLegacy').open,document.querySelector('#costResults').innerText
      ]);
      const peek=async(selector,name,back='button')=>{
        await page.locator(selector).scrollIntoViewIfNeeded();
        const before=await state();
        await click(selector);
        await page.waitForSelector('#shopPeek[open]');
        assert.match(await page.innerText('#shopPeekTitle'),new RegExp(name));
        assert.equal(await page.innerText('#shopPeekBack'),'費用比較に戻る');
        assert.ok(await page.evaluate(()=>['#modal','#shopPeek','#shopPeekBody'].every(s=>{
          const el=document.querySelector(s);return el.scrollWidth<=el.clientWidth+1;
        })));
        return async()=>{
          await page.locator('#shopPeekBody').evaluate(e=>e.scrollTop=e.scrollHeight);
          if(back==='browser')await page.goBack();
          else if(back==='esc')await page.keyboard.press('Escape');
          else await click('#shopPeekBack');
          await page.waitForSelector('#shopPeek',{state:'hidden'});
          assert.ok(await page.isVisible('#modal'));
          assert.deepEqual(await state(),before);
          assert.ok(await page.locator(selector).evaluate(el=>document.activeElement===el));
        };
      };
      try{
        await page.goto(url);
        await page.waitForSelector('nav [data-dialog=cost]');
        await page.waitForSelector('.stop[data-station=kyoto]');
        console.log(width,await page.locator('script[type=module]').getAttribute('src'));
        const popups=[];
        page.on('popup',p=>popups.push(p.url()));
        await click('nav [data-dialog=cost]');
        await page.selectOption('#costGenre','焼肉');
        await page.selectOption('#costBudget','2000');
        await page.fill('#costFind','プルコギ');
        await page.fill('#extraFee','40');
        const row='[data-cost-target=food-purukogi]';
        await page.locator(row).scrollIntoViewIfNeeded();
        assert.match(await page.innerText(row),/宝ケ池駅から徒歩約5分/);
        await shot('list');
        let back=await peek(row,'プルコギ');
        const body=()=>page.innerText('#shopPeekBody');
        for(const label of ['佳北マンション','店舗位置は未確認','1,300円','1,520円','1,680円','宝ケ池駅から徒歩約5分','国際会館駅まで乗車約2分','5番出口から徒歩約12分','待ち時間と駅構内の移動は含みません','最短経路・リアルタイム検索ではありません'])assert.ok((await body()).includes(label),label);
        assert.doesNotMatch(await body(),/片道約[0-9]+分|まで約43分|計14分/);
        assert.equal(await page.locator('#shopMap').count(),0);
        assert.ok(await page.locator('#shopPeekBody a[href="https://purukogi.owst.jp/foods"]').count());
        const map=new URL(await page.getAttribute('#shopPeek .shop-address a','href'));
        assert.match(map.searchParams.get('query'),/プルコギ.*車地町128/);
        const directions=new URL(await page.locator('.shop-address a').last().getAttribute('href'));
        assert.equal(directions.searchParams.get('origin'),'松ヶ崎駅 京都市');
        assert.equal(directions.searchParams.get('destination'),map.searchParams.get('query'));
        assert.doesNotMatch(directions.href,/35[.]062126|135[.]792204/);
        const links=await page.locator('.shop-address .refs a').evaluateAll(els=>els.map(el=>{
          const {left,right,top,bottom,height}=el.getBoundingClientRect();
          return {left,right,top,bottom,height};
        }));
        assert.ok(links.every(x=>x.height>=44));
        assert.ok(links[0].right<=links[1].left||links[0].bottom<=links[1].top);
        await shot('address');await back();
        await click('[data-breakdown=food-purukogi]');
        assert.equal(await page.isVisible('#shopPeek'),false);
        await page.selectOption('#mealItem','karubi');
        back=await peek('#budgets [data-place=food-purukogi]','プルコギ','browser');
        assert.match(await page.innerText('#shopPeek .between'),/^カルビ定食/);
        await click('#showMenu');
        assert.equal(await page.evaluate(()=>document.activeElement.id),'costMenu');
        await shot('menu');await back();
        await click('#costReset');
        await page.fill('#costFind','餃子の王将 西院店');
        back=await peek('[data-cost-target=food-ohsho-sai]','西院店','esc');
        await page.waitForSelector('#shopMap canvas');
        assert.match(await body(),/西院駅から徒歩約1分/);
        assert.match(await body(),/西院高山寺町12-8/);
        assert.equal(await page.locator('#shopPeek a[href*="shop_code=1019"]').count(),1);
        assert.match(await body(),/片道約34分/);
        await shot('map');await back();
        await click('#costLegacy summary');
        await page.selectOption('#target','ohsho');
        await page.selectOption('#via-food-ohsho-hyaku','demachi-matsu');
        back=await peek('#costOpen [data-place=food-ohsho-hyaku]','百万遍店');
        assert.match(await body(),/片道約50分/);
        assert.match(await body(),/出町柳駅から徒歩約10分/);
        assert.match(await body(),/田中門前町28-13/);
        assert.match(await body(),/天津飯/);
        assert.equal(await page.locator('#shopPeek a[href*="shop_code=1441"]').count(),1);
        assert.equal(await page.locator('#shopPeek a[href*="shop_code=1019"]').count(),0);
        await back();
        await page.selectOption('#target','food-dorf');
        back=await peek('#costOpen [data-place=food-dorf]','ドルフ');
        assert.match(await body(),/国際会館駅からの徒歩時間は不明/);
        assert.match(await body(),/所要時間不明/);
        assert.equal(await page.locator('#shopMap').count(),0);
        await shot('unknown');await back();
        await page.selectOption('#target','food-ars');
        back=await peek('#costOpen [data-place=food-ars]','アルス','browser');
        await page.waitForSelector('#shopMap canvas');
        assert.match(await body(),/松ヶ崎駅からの徒歩時間は不明/);
        await back();
        await click('#close');
        // The origin is fixed. Exercise the departure-time control, then restore it.
        await click('#filters summary');
        await page.selectOption('#time','t480');
        await click('nav [data-dialog=cost]');
        await page.fill('#costFind','餃子の王将 西院店');
        back=await peek('[data-cost-target=food-ohsho-sai]','西院店');
        assert.match(await body(),/片道約30分/);
        await back();await click('#close');
        assert.equal(await page.inputValue('#time'),'t480');
        await page.selectOption('#time','');
        await click('[data-tab=places]');
        await page.selectOption('#scope','all');
        await page.fill('#find','プルコギ');
        await click('#spots [data-place=food-purukogi]');
        await click('#panel [data-dialog=cost]');
        back=await peek('#budgets [data-place=food-purukogi]','プルコギ');
        await back();await click('#close');await click('#panel .back');
        assert.equal(await page.inputValue('#find'),'プルコギ');
        assert.deepEqual(popups,[]);
        assert.deepEqual(errors,[]);
        if(width===390){
          await page.route('**/leaflet.js',r=>r.abort());
          await page.reload();
          await click('nav [data-dialog=cost]');
          await page.fill('#costFind','餃子の王将 西院店');
          back=await peek('[data-cost-target=food-ohsho-sai]','西院店');
          await page.waitForSelector('#shopMap',{state:'hidden'});
          assert.equal(await page.locator('.shop-address .refs a').count(),2);
          assert.match(await body(),/西院駅から徒歩約1分/);
          await back();
          assert.deepEqual(errors,[]);
        }
        console.log(width,'cards, selection, breakdown, map, prices, sources, timing, focus, filters and scroll OK');
      }catch(e){await shot('error');console.error(width,errors);throw e}
      finally{await page.close()}
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
