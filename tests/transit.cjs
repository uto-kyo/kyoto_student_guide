// サブパスから検索→カード→徒歩リンクを再現。外部サイトへの遷移・投稿は行わない。
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const [url,out]=process.argv.slice(2);
const examples=[
  ['purukogi','焼肉レストラン プルコギ','叡山電鉄','叡山本線','宝ケ池駅',5],
  ['roku','山道具とごはん 麓','京都市交通局','5号系統','修学院道',8],
  ['dorf','コーヒーレストラン ドルフ','京都市交通局','地下鉄烏丸線','国際会館駅',null],
  ['coco-shimogamo','CoCo壱番屋 下鴨北大路店','京都市交通局','204号系統','洛北高校前',null],
  ['coco-ichijoji','CoCo壱番屋 左京区一乗寺店','京都市交通局','5号系統','一乗寺木ノ本町',null],
  ['coco-kita','CoCo壱番屋 北大路駅前店','京都市交通局','地下鉄烏丸線','北大路駅',1],
  ['karky','カーキーバンブー（Karky Bamboo）','京都市交通局','地下鉄烏丸線','北山駅',10],
  ['fucho','京都府庁生協 大食堂グリーンスポット','京都市交通局','204号系統','文化庁前・府庁前',5],
  ['kanbaikan','アマーク・ド・パラディ 寒梅館','京都市交通局','地下鉄烏丸線','今出川駅',1],
  ['earth-kita','EARTH CAFE 北大路本店','京都市交通局','地下鉄烏丸線','北大路駅',3],
  ['gonzo','下鴨ごん蔵','京阪電気鉄道','鴨東線','出町柳駅',6],
  ['rinya','凜屋 百万遍店','京阪電気鉄道','鴨東線','出町柳駅',8],
  ['kiran-demachi','キラン 出町柳店','京阪電気鉄道','鴨東線','出町柳駅',5],
  ['meien','茗宴','京都市交通局','203号系統','銀閣寺道',3],
  ['kyoya','お食事処 京焚','京都市交通局','203号系統','銀閣寺道',2],
  ['kutsurogi','CAFE KUTSUROGI','京都市交通局','32号系統','東山二条・岡崎公園口',5],
  ['seikatei','北京料理 盛華亭','京都市交通局','5号系統','浄土寺',1],
  ['gontaro-okazaki','権太呂 岡崎店','京都市交通局','32号系統','岡崎公園 動物園前',1],
  ['minamoto','そば・うどん処 みなもと','京都市交通局','206号系統','植物園前',1],
  ['shiomi-tonton','塩見家 とんとん','京都市交通局','206号系統','下鴨東本町',null],
  ['maru-rakuhoku','丸亀製麺 洛北阪急スクエア店','京都市交通局','206号系統','高野橋東詰',null],
  ['hiryu','らぁめん飛瀧','京阪電気鉄道','鴨東線','神宮丸太町駅',5],
  ['spicy-kumano','スパイシー 熊野神社店','京都市交通局','206号系統','熊野神社前',null],
  ['momak-505','カフェ・ド・ゴマルゴ','京都市交通局','5号系統','岡崎公園 美術館・平安神宮前',null],
  ['wanpu','王府','叡山電鉄','叡山本線','修学院駅',2],
  ['nakau-hakubaicho','なか卯 北野白梅町店','京福電気鉄道','嵐電北野線','北野白梅町駅',3],
  ['ohsho-takaragaike','餃子の王将 宝ヶ池店','京都市交通局','地下鉄烏丸線','国際会館駅',3],
  ['sukiya-kitashirakawa','すき家 北白川店','京都市交通局','5号系統','上終町・瓜生山学園 京都芸術大学前',1],
  ['ohsho-kinkakuji','餃子の王将 金閣寺店','京都市交通局','205号系統','わら天神前',3],
  ['kamo-mitarashi','加茂みたらし茶屋','京都市交通局','4号系統','下鴨神社前',null],
  ['yamamoto-menzou','山元麺蔵','京都市交通局','地下鉄東西線','東山駅',11]
];
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    for(const width of [360,1280]){
      const p=await browser.newPage({viewport:{width,height:844},locale:'ja-JP',timezoneId:'Asia/Tokyo'});
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      p.setDefaultTimeout(7000);
      await p.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());
      await p.goto(url);
      assert.ok((await p.locator('body').textContent()).includes('年末年始・臨時便は対象外'));
      await p.click('[data-tab=places]');
      await p.selectOption('#scope','all');
      const n=await p.locator('#spots button').count();
      assert.equal(await p.locator('#spots .transit-summary').count(),n);
      for(const [query,expected] of [['京都バス206系統高野橋東詰',0],['京都市バス高野橋東詰',1],['市バス204系統高野',0],['京都市バス２０４号系統高野橋東詰',1]]){
        await p.fill('#find',query);
        assert.equal(await p.locator('#spots [data-place=food-maru-rakuhoku]').count(),expected,query);
      }
      for(const [key,name,operator,line,stop,minutes] of examples){
        const row=p.locator('#spots [data-place=food-'+key+']');
        const extra=key==='spicy-kumano'?['201号系統','市バス202系統','２０６系統']: [];
        for(const query of [...extra,line,stop,name]){
          await p.fill('#find',query);
          await row.waitFor();
          const text=await row.innerText();
          for(const term of [operator,line,stop])assert.ok(text.includes(term),key+' '+term);
        }
        if(key==='sukiya-kitashirakawa')await p.screenshot({path:path.join(out,width+'-transit-list.png')});
        await row.click();
        const card=p.locator('.food-transit');
        const text=await card.innerText();
        assert.equal(await card.locator('a[href="https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu446.htm"]').count(),key==='maru-rakuhoku'?1:0);
        assert.equal(await card.locator('a[href*="kyotobus.jp"],a[href$="menu445.htm"]').count(),0);
        if(key==='spicy-kumano'){
          for(const number of [201,202,206]){
            assert.ok(text.includes(number+'号系統'));
            assert.equal(await card.locator('a[href$="/'+number+'00.htm"]').count(),1);
          }
        }
        for(const term of [operator,line,stop])assert.ok(text.includes(term),key+' '+term);
        if(key==='fucho')assert.match(text,/府庁まで徒歩約5分・構内は別/);
        else if(key==='maru-rakuhoku')assert.match(text,/施設まで徒歩約1分・館内は別/);
        else if(minutes)assert.ok(text.includes('徒歩約'+minutes+'分'));
        else assert.doesNotMatch(text,/\d+分/);
        assert.doesNotMatch(text,/円|\d+:\d+/);
        const walk=new URL(await card.locator('a').first().getAttribute('href'));
        assert.ok(walk.searchParams.get('origin').includes(stop));
        assert.ok(walk.searchParams.get('destination').includes(name));
        assert.equal(walk.searchParams.get('travelmode'),'walking');
        assert.ok(await card.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
        await card.scrollIntoViewIfNeeded();
        await p.screenshot({path:path.join(out,width+'-transit-'+key+'.png')});
        await p.click('.back');
      }
      assert.deepEqual(errors,[]);
      console.log(width,n,'cards,',examples.length,'station/stop, line, shop and walking-link checks passed');
      await p.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
