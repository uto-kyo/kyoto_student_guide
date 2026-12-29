import test from 'node:test';
import assert from 'node:assert/strict';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {priceInfo} from '../assets/food.js';
import {costEligible,costAmount} from '../assets/dialogs.js';
import {foodTransit} from '../data/food-transit.js';
import {shopJourney,journeyLabel,canPin,costShopView} from '../assets/cost-shop.js';

const shop=id=>places.find(p=>p.id===id);
const render=p=>costShopView({...p,...prices[p.id]},undefined,{},()=>'');

test('町域中心はピンに使わず、店名と住所で地図を開く。比較の運賃と別経路の徒歩分を区別',()=>{
  const p=shop('food-purukogi');
  const {route,alternative,minutes,walk}=shopJourney(p,'local');
  assert.equal(alternative,true);
  assert.equal(route.id,'kokusaikaikan-base');
  assert.equal(walk,5);
  assert.equal(minutes,null);
  assert.equal(shopJourney(p,'local',{time:'480',day:0}).minutes,null);
  assert.equal(route.ride,2);
  assert.equal(journeyLabel(p),'宝ケ池駅から徒歩約5分');
  const html=render(p);
  assert.doesNotMatch(html,/id="shopMap"|35\.062126|135\.792204/);
  assert.match(html,/乗車分は比較の往復料金に含まれません/);
  assert.match(html,/国際会館駅まで乗車約2分/);
  assert.match(html,/5番出口から徒歩約12分/);
  assert.match(html,/待ち時間と駅構内の移動は含みません/);
  assert.doesNotMatch(html,/片道約[0-9]+分|計14分/);
  assert.doesNotMatch(html,/片道約48分|まで約43分/);
  const url=new URL(html.match(/href="(https:\/\/www.google.com\/maps\/search\/[^"]+)"/)[1].replaceAll('&#38;','&'));
  assert.equal(url.searchParams.get('query'),p.name+' '+p.address);
});

test('比較経路と出発時刻を反映し、別支店の交通手段や徒歩分を流用しない',()=>{
  const sai=shop('food-ohsho-sai'),hyaku=shop('food-ohsho-hyaku');
  assert.ok(canPin(sai));
  assert.equal(shopJourney(sai).minutes,34);
  assert.equal(shopJourney(sai,'sai-base',{time:'480',day:0}).minutes,30);
  assert.equal(shopJourney(hyaku,'demachi-matsu').minutes,40+10);
  assert.equal(shopJourney(hyaku,'demachi-matsu').route.mode,'foot');
  assert.equal(shopJourney(sai,'demachi-matsu').route.id,'sai-base');
  assert.equal(shopJourney(shop('food-yushoku-kita')).minutes,5);
});

test('比較駅と降車地点が異なる場合や店舗までの分数が不明なら合算しない',()=>{
  const meien=shop('food-meien');
  assert.equal(shopJourney(meien).minutes,null);
  assert.equal(journeyLabel(meien),'銀閣寺道バス停から徒歩約3分');
  for(const id of ['food-ars','food-dorf','food-fucho']){
    const p=shop(id);
    assert.equal(shopJourney(p).minutes,null);
    assert.match(render(p),/徒歩時間は不明/);
  }
  assert.equal(shopJourney(shop('food-ponzuji-fukakusa')).route,undefined);
});

test('全候補で店舗詳細を生成。徒歩時間の欠落を0分とせず町域には店舗ピンを置かない',()=>{
  for(const p of places.filter(costEligible)){
    const html=render(p);
    assert.doesNotMatch(html,/NaN分|undefined分|徒歩約null分/,p.id);
    if(shopJourney(p).missingWait){
      assert.equal(shopJourney(p).minutes,null,p.id);
      assert.doesNotMatch(html,/片道約[0-9]+分/,p.id);
    }
    if(p.areaOnly)assert.doesNotMatch(html,/id="shopMap"/,p.id);
    if(p.category==='食事'&&foodTransit[p.id]?.minutes==null)assert.equal(shopJourney(p).minutes,null,p.id);
  }
});

test('公式の内訳から計算した金額と、現行額が未確認の掲載例を区別する',()=>{
  for(const [key,amount] of [['fucho',528],['matsutaro-shichiku',660],['tsunagu-demachi',990],
    ['spring-fushimi-inari',660],['machigatta-kyoto',650]]){
    const id='food-'+key,p={...shop(id),...prices[id]};
    assert.equal(p.price,amount);
    assert.match(costAmount(p,amount),/計算額/);
    if(priceInfo(p).kind!=='outside')assert.match(priceInfo(p).label,/計算額/);
    assert.equal(costAmount(p,null),'料金未確認・対象外');
  }
  for(const key of ['ramen-ten-higashino','manpuku-uzumasa','torisei-fushimi']){
    const p=prices['food-'+key];
    assert.match(p.priceCaption,/要確認/);
    assert.match(costAmount(p,p.price),/試算/);
  }
  assert.equal(costAmount(prices['food-maguro-garage-fushimi'],1200),'1,200円');
});

test('費用比較では下限や購入例を試算と明記し、席料の扱いを区別する',()=>{
  for(const p of Object.values(prices).filter(p=>p.priceEstimate)){
    assert.match(costAmount(p,p.price),/試算/);
    assert.ok(p.priceCaption);
    assert.equal(costAmount(p,null),'料金未確認・対象外');
  }
  assert.equal(costAmount(prices['food-purukogi'],1300),'1,300円');
  assert.match(prices['food-jokigen-oike'].coverNote,/396円は含みません/);
  assert.match(prices['food-tobariya-kyotoeki'].coverNote,/300円を含みます/);
});
