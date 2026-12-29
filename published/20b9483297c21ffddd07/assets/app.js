import {area,pointDetail,getTrail,getExit,getMark,trailsFor,forPlace,walkGuide,trailDetail} from '../../../published/3798db40cd448e08b8f5/assets/guide.js';
import {stations,byId,lines,around,checked,sources} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {places} from '../../../published/a195dc5abfc43ea315af/data/places.js';
import {prices} from '../../../published/259dced1286367c977a7/data/prices.js';
import {walks} from '../../../published/ecd3b67e59259ceeec6e/data/tips.js';
import {$,icon,link,select,esc} from '../../../published/b01814da7941011e5574/assets/ui.js';
import {costShopView} from '../../../published/6ea7fa8cc88ba1af52a0/assets/cost-shop.js';
import {setup,display,shopMap} from '../../../published/48a993441ea860744a57/assets/map.js';
import {addWinterMark} from '../../../published/cf55cb8a42716fa3a914/assets/season.js';
import {routeFlow} from '../../../published/9cc063343e912e4591ae/assets/route-flow.js';
import {holidayTransitNotice} from '../../../published/14a57ec5a643dcc84e38/assets/holiday-transit.js';
import {setupSheet,opensSheet,showMapSheet} from '../../../published/6aeffdeb7031f1c56979/assets/panel-sheet.js';
import {explore,toDoor} from '../../../published/7c771159830dc243c23a/assets/explore.js';
import {options,money,today,unavailable,score,crowdNote,total,routeModeName} from '../../../published/74dd5f955f9c03dffa60/assets/model.js';
import {matches,facilityNameRank,foodFilters,foodNotes,types,mealPrice,priceLabel,mealDetail,matchingMeal,budgetPrice,readPlan,serviceLabel} from '../../../published/94151d3799f4a0fd5a4c/assets/food.js';
import {dialogs,costSelection} from '../../../published/00135a491c4ff7f1ecab/assets/dialogs.js';
import {accessSummary,transitDetail,comparisonNote,hasFareAnchor,foodContext,foodAreaLabel} from '../../../published/15392685eca3f3318750/assets/food-transit.js';

const all=places.map(p=>({...p,...prices[p.id]}));
const state={station:'kawara',tab:'route',route:null,place:null,spots:[],walk:false};
const passes={},filter={},panel=$('panel');
const refs=keys=>'<div class="refs">'+keys.map(k=>link(sources[k][1],sources[k][0])).join('')+'</div>';
const routeLink=(s,d,mode='walking')=>link('https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(s.name+' 京都市 駅')+
  '&destination='+encodeURIComponent(d.name+' 京都市 '+(d.address||'駅'))+'&travelmode='+mode,mode==='walking'?'徒歩経路を地図で確認':'乗換を検索');

const delta=r=>r.extra>0?'＋'+r.extra+'分':r.extra<0?(-r.extra)+'分短縮':'同じ時間';
const saving=r=>{
  const amount=r.parking?r.savedRound:r.save;
  return (r.parking?'往復':'')+(amount<0?money(-amount)+'増':amount===0?'同額':money(amount)+'節約');
};
const point=s=>`<button data-station="${s.id}" class="row">
  <span class="code" style="border-color:${lines.find(l=>l.ids.includes(s.id)).color}">${s.code.split(' ')[0]}</span>
  <span class="main">${s.name}</span><small>${s.fare?money(s.fare):s.id==='matsu'?'出発駅':''}</small>${icon('right')}</button>`;
function search(){
  const q=$('query').value.trim().replace(/駅$/,'').toLowerCase();
  const results=stations.filter(s=>(s.name+s.kana+s.code).toLowerCase().includes(q));
  $('list').innerHTML=results.map(point).join('')||'<p>該当する駅がありません。駅名の一部やひらがなでも探せます。</p>';
}
const limits={'':'指定なし',5:'5分以内',10:'10分以内',20:'20分以内'};
const slots={'':'時刻指定なし'};
for(let m=420;m<1200;m+=15)slots['t'+m]=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
const timing=()=>({...filter,order:'balance',pareto:false,walk:'',extra:''});
function conditions(){
  return `<h3>松ヶ崎駅に着く時刻</h3>
  <div class="grid">${select('day','曜日',{'0':'平日','1':'土曜','2':'日曜・祝日'},filter.day)}
  ${select('time','出発時刻',slots,filter.time?'t'+filter.time:'')}</div>
  <div class="grid">${select('speed','徒歩速度',{'':'掲載の目安','60':'ゆっくり 60m/分','75':'標準 75m/分','90':'速め 90m/分'},filter.speed)}
  ${select('signal','地上徒歩の信号待ち',{'0':'加算なし','2':'合計2分','5':'合計5分'},filter.signal)}</div>
  <div class="grid">${select('connection','乗換先の待ち',{'4':'4分','2':'2分','8':'8分'},filter.connection??'4')}
  ${select('season','時期',{normal:'通常期',busy:'桜・紅葉の時期',festival:'祇園祭'},filter.season)}</div>
  <p class="small">指定時刻から地下鉄ホームまで2分、バス停まで徒歩4分を見込み、収録方向の初乗りのみ時刻表を使用。未収録方向は待ち時間の参考値を使用。信号待ちは距離のある地上徒歩案に加算。年末年始・臨時便は対象外。</p>`;
}
function suggestions(){
  const more=explore(state.station,passes,filter);
  $('moreRoutes').innerHTML='<summary>途中下車・徒歩を自動探索（'+more.length+'件）</summary>'+
    '<p class="small">登録済みの乗車と徒歩を最大3区間つないだ試算。既存と重複する案を除外。乗車区間の定期負担を引き継ぎます。歩道の形・通行可否は未確認です。</p>'+
    (more.map(r=>'<p><b>'+r.title+'</b><br>片道'+money(r.cost)+' ・ 約'+r.minutes+'分（徒歩'+r.outside+'分）<br>'+saving(r)+' ・ '+delta(r)+'</p>').join('')||'<p>追加の候補はありません。</p>');
}
function doorTimes(p,f=state.trail){
  if(!f||p.area==='matsu')return '';
  const rows=toDoor(p.area,f,passes,filter);
  return '<h3>松ヶ崎から店舗付近まで</h3>'+rows.map(r=>'<p><b>'+r.title+'</b><br>片道 '+money(r.cost)+' ・ 計約'+r.minutes+'分（地上'+r.meters+'m、設定した待ち時間込みで'+r.walk+'分）<br>往復＋掲載料金'+(p.priceEstimate?'（試算）':'')+' '+(unavailable(p)||money(total(p,r)))+'</p>').join('')+
    '<small>選択中の歩速・信号待ちを使用。駅構内は出口まで2分の仮定。店舗内の移動は含みません。公式案内の起点と異なる場合があります。</small>';
}
function filters(){
  return `<details id="filters"><summary>${icon('filter')} 絞り込み・定期券</summary>
   ${select('order','並び順',{balance:'バランス重視',cheap:'安さ優先',fast:'時間優先',crowd:'混雑の注意情報'},filter.order)}
   <div class="grid">${select('walk','徒歩（構内を除く）',limits,filter.walk)}${select('extra','追加所要時間',limits,filter.extra)}</div>
   ${conditions()}<label class="check"><input id="pareto" type="checkbox" ${filter.pareto?'checked':''}>運賃・時間で劣らない候補だけ</label>
   <small>全候補の往復費用と片道時間を比較。両方で同等以上かつ一方で優れる別案がある場合は除外します。</small>
   <p class="small">バランスは往復費用の半額＋1分10円換算。混雑の比較に必要な観測が不足しています。注意情報は参考表示とし、並び順はバランス重視と同じです。</p>
   <h3>定期券を使う場合</h3><p class="small">区間外に支払う片道額を経路別に入力。空欄で普通運賃に戻ります。費用比較にも反映します。</p>
   ${options(state.station).filter(r=>r.fare).map(r=>`<label>${r.title}<input type="number" min="0" max="${r.fare}" data-pass="${r.id}" placeholder="通常 ${money(r.fare)}" value="${passes[r.id]??''}"></label>`).join('')}
   <button id="clear" class="quiet">絞り込みを解除</button></details>`;
}

function headline(r,base,count){
  const amt=r.parking?r.savedRound:r.save;
  const diff=r.extra>0?'+'+r.extra:r.extra===0?'±0':'−'+Math.abs(r.extra);
  const noDiff=r.base||!amt;
  return `<div class="headline">
    <div class="leadrow"><button data-route="${r.id}" class="lead"><span>${r.title}</span>${icon('right')}</button>
      <button id="compareAll" type="button">${count}件を比較</button></div>
    <p class="fullcost"><strong>片道${money(r.cost)} ・ 約${r.minutes}分</strong>　待ち・構内移動込みの試算</p>
    <div class="big">
      <span><small>${r.base?'片道運賃':(r.parking?'往復':'片道')+(amt<0?'の負担増':'の節約額')}</small>
      <b>${r.base?r.cost:Math.abs(amt)}</b> 円</span>
      <span><small>${r.base?'所要時間':'所要時間の差'}</small><b>${r.base?r.minutes:diff}</b> 分</span>
    </div>
    <p class="basis">${r.base?'基準の経路':noDiff?'運賃は同じです':base.title+'と比較'}　${r.base?'':r.savedRound<0?'往復'+money(-r.savedRound)+'増':'往復'+money(r.savedRound)+'節約'}</p>
    <div class="sequence">${icon(r.mode==='bike'?'bike':r.mode==='bus'?'bus':r.mode==='foot'?'walk':'train')}
      ${routeModeName(r)}${r.mode==='foot'?'':r.ride+'分'}
      <span>→</span>${r.via||r.outside?icon('walk')+'徒歩 '+r.outside+'分':'乗換 '+r.transfer+'回'}
      <button class="more" data-route="${r.id}">内訳${icon('right')}</button>
    </div>
    </div>`;
}
function comparisons(){
  const base=options(state.station,passes,timing()).find(r=>r.base);
  const list=options(state.station,passes,filter);
  const noSort=!filter.order||['balance','crowd'].includes(filter.order);
  const first=(noSort?list.find(r=>r.via&&r.save>0&&r.extra<=15):null)||list[0];
  state.preview=first;
  updateRouteFlow();
  $('lead').innerHTML=first?headline(first,base,list.length)+(filter.order==='crowd'?'<p class="small">混雑は全経路で未計測です。費用・時間で比較しています。</p>':''):'';
  $('rows').innerHTML=list.map(r=>`<button data-route="${r.id}" class="option ${r.id===first.id?'selected':''}">
    <span class="main">${r.title}<small>${r.base?'通常経路 ・ ':''}${r.outside?'徒歩'+r.outside+'分 ・ ':''}乗換${r.transfer}回${r.parking?' ・ 駐輪込み':''}</small>${filter.order==='crowd'?'<small>'+crowdNote(r,filter).note+'</small>':''}</span>
    <span class="numbers">${money(r.cost)}<small>往復 ${money(r.round)}</small></span>
    <span class="numbers">${r.minutes}分<small>${r.base?'基準':delta(r)}</small></span>
    ${icon('right')}</button>`).join('')||'<p>条件に合う経路がありません。徒歩や追加時間の上限を広げてください。</p>';
  $('count').textContent=list.length;suggestions();
}
function routesView(s){
  if(s.id==='matsu')return '<h2>松ヶ崎駅から出発</h2><p>路線図から目的駅を選ぶと運賃と時間を比べられます。</p>'+areaView(s);
  return `<section id="lead" aria-live="polite"></section>
    <div class="compare"><h3>経路を比較 <span id="count"></span></h3>
      ${filters()}</div>
    <div id="rows"></div><details id="moreRoutes"></details>
    <p class="sub">時間は待ち・乗換込みの試算。徒歩は駅構内を除きます。金額は1人分です。</p>
    <div class="refs">${routeLink(byId.matsu,s,'transit')} ${link(sources.fare[1],'地下鉄運賃表')}</div>`;
}
function detail(r){
  const surface=state.trail?.id==='east';
  const settings={...timing(),surface};
  if(surface)r=options(r.end,passes,settings).find(a=>a.id===r.id);
  const base=options(r.end,passes,settings).find(a=>a.base);
  const sensitivity=[['ゆっくり',60,8],['標準',75,4],['速め',90,2]].map(([label,speed,connection])=>{
    const sample=options(r.end,passes,{...settings,speed,connection}).find(x=>x.id===r.id);
    return '<p>'+label+'　'+speed+'m/分 ・ 乗換待ち'+connection+'分<br>計'+sample.minutes+'分（通常経路比 '+delta(sample)+'）</p>';
  }).join('');
  const weather=surface?'雨や日差しに注意。':r.via==='shijo'&&r.end==='kawara'?'地下道利用なら雨や信号を避けやすい。':
    r.mode==='bike'?'雨の日や駐輪場が満車のときはバスを検討。':r.outside?'雨の日や荷物が多い日は徒歩に余裕を。':'雨の日や荷物の多い日にも使いやすい。';
  const guide=r.mode==='bus'?'春・秋や通勤通学時は混雑に注意。発車に合わせて出られる日に。':
    r.mode==='bike'?'自転車があり、同じ日に戻るなら候補。':r.mode==='foot'?'乗車せず歩ける日に。':
    '道路渋滞を避けたい日に。烏丸線の混雑は方向・時刻で変わります。';
  return `<button class="back" data-tab="route">${icon('back')}全経路に戻る</button><h2>${r.title}</h2>
  <div class="metrics"><div><small>${r.base?'通常・片道':r.parking?'駐輪込み':'片道の差額'}</small><strong>${r.base?money(r.cost):saving(r)}</strong></div>
    <div><small>${r.base?'所要時間':'所要時間の差'}</small><strong>${r.base?'約'+r.minutes+'分':delta(r)}</strong></div></div>
  <p class="small">${r.base?'比較の基準です。':'基準　'+base.title+' ・ '+money(base.cost)+' ・ 約'+base.minutes+'分'}</p>
  <p><b>片道 ${money(r.cost)}　往復 ${money(r.round)}</b>${r.parking?'（駐輪込）':''}
  ${!r.base?'　往復'+(r.savedRound<0?money(-r.savedRound)+'増':money(r.savedRound)+'節約'):''}</p>
  ${r.cost!==r.fare?'<p>普通運賃 '+money(r.fare)+'／片道。定期利用額を適用中。</p>':''}
  <h3>約${r.minutes}分　徒歩${r.outside}分 ・ 乗換${r.transfer}回</h3>
  <p class="muted">${r.mode==='bike'?'走行':'乗車'}${r.ride}分 ＋ 初乗り待ち${r.initialWait}分 ＋ ${r.mode==='bike'?'駐輪':'構内'}${r.inside-r.change}分 ＋ 乗換移動${r.change}分 ＋ 乗換待ち${r.connection}分 ＋ 徒歩${r.outside}分 ＋ 信号${r.signal}分</p>
  <p class="small">${r.depart!=null?'初乗り '+Math.floor(r.depart/60)+':'+String(r.depart%60).padStart(2,'0')+' 発（時刻表）。':''}${crowdNote(r,filter).note}</p>
  <p class="muted">${r.path.filter((id,i)=>!i||id===r.end||id===r.via||
      (id==='oike'&&r.path[i+1]!=='shijo')||(id==='shijo'&&['sai','kawara'].includes(r.path[i+1])))
      .map(id=>byId[id].name).join(' → ')}</p>
  <p>${r.note||''}</p>
  ${r.via?`<p>徒歩区間は約${r.meters.toLocaleString()}m（推定）</p><button id="walkOnly" class="outline wide">${icon('walk')}${state.walk?'経路全体を表示':r.id==='kawara-shijo'?'地上の別案で再計算・地図を見る':'目的駅周辺を見る'}</button>
    ${surface?'':routeLink(byId[r.via],byId[r.end])}`:r.outside?'<p class="small">徒歩距離は未確認</p>':''}
  <div id="walkInfo">${surface?'<p>地上案　'+r.meters+'m ・ 徒歩'+r.outside+'分＋信号'+r.signal+'分<br>松ヶ崎から計'+r.minutes+'分 ・ 阪急乗換比 '+delta(r)+'</p>'+walkGuide(state.trail,+filter.speed||75):state.walk?'<p>徒歩経路の形状は未確認です。目的駅周辺を表示しています。</p>':''}</div>
  <details><summary>歩く速さと乗換待ちを変えると</summary>${sensitivity}<small>指定した出発時刻と信号条件を固定。乗換なしでは乗換待ちを加算しません。</small></details><div class="tip">${!r.base&&r.savedRound===0?'この経路でも交通費は変わりません。':''}${guide}${weather}</div>
  <p class="small">現地未実測 ・ ${r.checked} 確認。地下鉄は公式概算、市バスと阪急は検索例。時刻を指定しない場合や時刻表の未収録範囲では、初乗り待ちは鉄道4分、バス15分と仮定。構内4分、乗換移動は1回4分。徒歩距離は通りに沿った概算。路線図は模式表示。地上の矢印はOSM歩道網の参考線です。</p>
  ${refs(r.refs)} ${r.mode==='rail'&&!r.scheduleKey?link('https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/021200.htm','松ヶ崎駅の時刻表'):''}<button class="quiet" data-dialog="crowd">混雑傾向と出典</button>`;
}
function areaView(s){
  const [note,...links]=around[s.id]||['出口・駐輪場の情報は調査中です。'];
  return area(s)+`<p>${note}</p>${refs(links)}<h3>歩ける近隣駅</h3>`+
    walks.filter(([a,b])=>[a,b].includes(s.id)).map(([a,b,m,t])=>{
      const near=byId[a===s.id?b:a];
      return `<button class="row" data-station="${near.id}"><span class="main">${near.name}</span><small>推定 ${m}m ・ ${t}分</small>${icon('right')}</button>`;
    }).join('');
}
const placePrice=p=>unavailable(p)||(p.discount?'最大'+p.discount+'%引':money(p.price));
const shopKeys=['find','scope','budget','genre','perk','category','sort','discount','audience'];
let shops={}, shopListReturn=null;
function placesView(){
  return `<label class="search">${icon('search')}<input id="find" type="search" value="${esc(shops.find)}" placeholder="店名・路線・駅・停留所・料理" aria-label="店名・路線・系統・駅・停留所・料理で検索"></label>
    <div class="grid">${select('scope','検索範囲',{near:'この駅の周辺',all:'全駅の食事'},shops.scope)}
    <button class="outline" id="meals">食事を絞り込む</button></div>
    <details class="shopfilters" ${shops.expanded?'open':''}><summary>一食の予算・特典・分類・並び順</summary>
    ${foodFilters(shops)}
    <div class="grid">${select('category','分類',{'':'すべて',...Object.fromEntries([...new Set(all.map(p=>p.category))].map(c=>[c,c]))},shops.category)}
    ${select('sort','並び順',{score:'割引評価',price:'価格順',name:'名前順'},shops.sort)}</div>
    ${select('discount','割引条件',{'':'すべて',eligible:'学割・U25・組合員',cheap:'格安候補・一食1,000円以下'},shops.discount)}
    <button class="quiet" id="resetShops">条件をクリア</button></details><small id="found" role="status"></small><div id="spots"></div><small id="scoreNote">割引評価は一般料金からの割引率×50点、徒歩30点（1分ごとに3点減、直結は満点、不明は0）、料金出典20点。未確認・適用外は保留。期間料金は現在の日本時間で判定します。価格の単位に注意。</small>`;
}
function shopHint(p,current){
  if(p.applied)return p.conditions;
  if(p.opening)return '通常営業 ・ '+serviceLabel({service:p.opening},'')+(p.pricingPolicy?' L.O.':'');
  if(current?.service)return serviceLabel(current)+' ・ '+p.conditions.split('。')[0];
  if(p.benefitPeriod||p.distribution)return '対象期間・利用条件は詳細へ';
  if(p.reference?.minimum)return '最低価格・予算の対象外';
  if(p.historical)return p.historical.asOf+' 当時・現価格未確認';
  if(p.evidence)return p.evidence.asOf+' ・ 予算と合計の対象外';
  if(current?.upgrade)return current.upgrade.split('。')[0];
  if(current?.student!=null)return current.eligibility;
  if(p.reference?.genre==='丼'&&p.perks?.includes('おかわり'))return 'おかわり・増量は定食のみ';
  if(p.reference)return p.perks?.includes('おかわり')?'白米おかわり自由（共通案内）':'支店価格未確認・合計の対象外';
  if(p.perks?.includes('学割')&&p.items)return '学割は別商品・条件は詳細へ';
  if(p.perks?.length&&!p.items)return p.conditions.split('。')[0];
  return p.access;
}
function filterShops(updateMap=true){
  const f=Object.fromEntries(shopKeys.map(k=>[k,$(k).value]));
  Object.assign(f,readPlan('meal'));
  f.includeReference=$('includeReference').checked;
  f.timedOnly=$('timedOnly').checked;
  f.budget=f.budget.replace(/^yen/,'');
  f.expanded=panel.querySelector('.shopfilters').open;
  shops=f;
  const amount=p=>p.category==='食事'?budgetPrice(p,f.includeReference)??Infinity:unavailable(p)?Infinity:p.price??Infinity;
  const food=f.category==='食事'||f.scope==='all'||f.genre||f.perk||f.budget;
  $('scoreNote').hidden=!!food||f.sort!=='score';
  const list=all.filter(p=>matches(p,f,state.station)).map(p=>matchingMeal(p,f)).sort((a,b)=>
    facilityNameRank(b,f.find)-facilityNameRank(a,f.find)||
    (f.sort==='name'?a.name.localeCompare(b.name,'ja'):f.sort==='price'?amount(a)-amount(b):(score(b)??-1)-(score(a)??-1)));
  state.spots=list.filter(p=>p.area===state.station);
  $('found').textContent=list.length+'件'+(f.scope==='all'?' ・ 全掲載エリア':'')+
    (f.timedOnly?' ・ 提供時間あり':'')+
    (food?' ・ 通常価格 '+list.filter(p=>!p.applied&&mealPrice(p)!=null).length+'件 ・ 資格適用 '+list.filter(p=>p.applied).length+'件 ・ 共通参考 '+list.filter(p=>p.reference).length+'件':'');
  $('spots').innerHTML=list.map(p=>{
    const badge=types(p).join('・')||p.type;
    const current=p.items?.find(i=>i.key===p.selected);
    const hint=shopHint(p,current);
    const access=accessSummary(p);
    const info=p.category==='食事'?hint:p.conditions.match(/学生証[^。]*|要証明書|身分証提示/)?.[0]||p.access;
    return `<button class="row" data-place="${p.id}"><span class="main">${p.name}<small>${badge} ・ ${p.unit}</small>${access?'<small class="transit-summary">'+esc(access)+'</small>':''}${info&&(!access||info!==p.access)?'<small>'+esc(info)+'</small>':''}</span>${p.category==='食事'?priceLabel(p):`<span class="money">${placePrice(p)}</span>`}${icon('right')}</button>`;
  }).join('')||'<p>該当する施設がありません。条件を変えるか、近くの情報を投稿してください。</p>';
  if(updateMap)display(state,true);
}
function placeView(p,trail=state.trail){
  const transit=transitDetail(p);
  const comparison=comparisonNote(p);
  const fareAnchor=hasFareAnchor(p);
  const access=transit+(comparison?'<small>'+esc(comparison)+'</small>':'')+
    (fareAnchor?'':'<p>'+esc(foodAreaLabel(p.area))+' ・ '+routeLink(byId.matsu,p,'transit')+'（外部地図）</p>');
  return `<button class="back" data-tab="places">${icon('back')}施設一覧に戻る</button><h2>${p.name}</h2>${p.category==='食事'?mealDetail(p,access):`<p class="money">${p.type}　${placePrice(p)}　${p.unit}</p>`}
   ${p.id==='jankara-kawa'&&trail?'<small>地図は阪急京都河原町駅'+getExit(trail.start).number+'番から。店舗案内は2番から徒歩2分ですが、2番の地上位置は未照合です。</small>':''}
   ${trail?walkGuide(trail,+filter.speed||75):p.id==='cinema'?'<p>地下鉄四条2番からCOCON烏丸へ直結。館内で3階へ。阪急側は23・25番。館内の線形・距離は未確認です。</p>'+link('https://coconkarasuma.com/access/','建物のアクセス'):'<p>出口からの徒歩経路は未確認です。</p>'}
   ${trailsFor(p.id).length>1?'<p>登録した地上経路の短い順（改札からの距離は別）</p>'+trailsFor(p.id).map(f=>'<button class="outline" data-path="'+f.id+'">'+getExit(f.start).number+'番 約'+f.meters+'m</button>').join(''):''}
   ${p.category==='食事'?foodNotes(p):`<p>一般 ${unavailable(p)||money(p.regular)}${p.member&&!unavailable(p)?' ・ 学生会員 '+money(p.member):''}</p>`}
   <p>${p.conditions}</p><small>${p.notes||''} ${p.validUntil?'日本時間の現在の判定です。費用比較で利用開始日時を指定できます。':''}</small>
   <p>営業時間　${p.hours||'未確認'}</p><p>${p.address}<br>${p.access}</p>
   ${transit||!fareAnchor?'':'<p>'+routeLink(byId[p.area],p)+'</p>'}<small>施設は代表点です。徒歩分数は入口・出口により変わります。</small>
   ${doorTimes(p,trail)}
   ${p.category==='食事'?'':`<p>割引評価　${score(p)==null?'保留':score(p)+' / 100'}</p>`}
   <small>${p.basis} ・ ${p.category==='食事'?'資料照合日 ':''}${p.checked}</small><div class="refs">${link(p.source,p.category==='食事'?'店舗・施設情報':'施設・料金出典')}${p.accessSource?link(p.accessSource,'アクセス出典'):''}</div>
   ${fareAnchor?'<button data-dialog="cost" class="outline wide">交通費を含めて比較</button>':''}`;
}

function updateRouteFlow(){
  const el=$('routeFlow');
  if(!el)return;
  const r=state.route||state.preview, rows=routeFlow(r);
  const content=rows.length?
    '<h2>経路の流れ</h2><p>'+esc(r.title)+'</p><ol>'+rows.map(step=>
      '<li><span>'+esc(step.label)+'</span><strong>'+esc(step.value)+'</strong>'+
      (Number.isFinite(step.minutes)?'<small>約'+step.minutes+'分</small>':'')+'</li>').join('')+'</ol>':
    '<h2>経路の流れ</h2><p>'+(!state.route&&state.station==='matsu'?'目的地を選ぶと、経路をここに表示します。':'表示できる経路はありません。')+'</p>';
  if(el.innerHTML!==content)el.innerHTML=content;
}
function render(street){
  const s=byId[state.station];
  state.spots=all.filter(p=>p.area===s.id);
  state.preview=null;
  $('destination').textContent=s.name;
  document.querySelector('.journey').classList.toggle('originOnly',s.id==='matsu');
  $('tabs').innerHTML=Object.entries({route:'経路・運賃',places:'学割・施設',area:'出口・周辺'}).map(([v,n])=>
    `<button data-tab="${v}" aria-pressed="${v===state.tab}">${n}</button>`).join('');
  panel.innerHTML=(state.focus?pointDetail(state.focus):state.tab==='area'&&state.trail?trailDetail(state.trail,+filter.speed||75):state.route?detail(state.route):state.place?placeView(state.place):
    state.tab==='route'?routesView(s):state.tab==='places'?placesView():areaView(s))+
    '<button class="quiet" data-dialog="coverage">β版 ・ 実測0件／全駅の調査状況</button>'+
    '<button class="quiet" data-dialog="post">'+icon('plus')+s.name+'の情報を投稿</button>';
  if(state.tab==='route'){
    panel.insertAdjacentHTML('afterbegin','<section id="routeFlow" aria-label="経路の流れ"></section>');
    panel.insertAdjacentHTML('afterbegin',holidayTransitNotice());
  }
  if($('rows'))comparisons();else updateRouteFlow();
  if($('spots'))filterShops();else display(state,street);
  panel.scrollTop=0;
}
function expand(on){opensSheet(on);}
function open(station,tab='route',route=null,place=null,street=true,focus=null,trail=null){
  $('picker').close();
  Object.assign(state,{station,tab,route,place,walk:false,focus,trail:place?forPlace(place.id):trail});
  expand(!!route||tab==='places'&&!place&&shops.scope==='all');
  render(street);
  panel.focus({preventScroll:true});
}
const shopPeek=$('shopPeek');
let peek=null, peekClosing=false, nextPeek=0;
const isPhone=()=>window.matchMedia('(max-width:620px)').matches;
// Rapidly reopening a shop is not a map double-tap to zoom.
$('canvas').addEventListener('dblclick',e=>{
  if(isPhone()&&e.target.closest('button[data-place]')){
    e.preventDefault();e.stopPropagation();
  }
},true);
function hideShopPeek(){
  if(!peek)return;
  const {opener,after,top}=peek;
  peek=null;peekClosing=false;
  if(shopPeek.open)shopPeek.close();
  if(top!=null)$('modal').scrollTop=top;
  if(after)after();else if(opener.isConnected)opener.focus({preventScroll:true});
}
function closeShopPeek(after=null){
  if(!peek||peekClosing)return;
  peek.after=after;
  if(history.state?.kyotoShopPeek===peek.token){peekClosing=true;history.back();}
  else hideShopPeek();
}
window.addEventListener('popstate',e=>{
  if(peek&&e.state?.kyotoShopPeek!==peek.token)hideShopPeek();
});
shopPeek.addEventListener('cancel',e=>{e.preventDefault();closeShopPeek();});
shopPeek.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeShopPeek();}});
$('shopPeekBack').onclick=()=>closeShopPeek();
function previewShop(p,opener,{fromCost=false,via}={}){
  const token=Date.now()+':'+(++nextPeek);
  peek={token,opener,top:fromCost?$('modal').scrollTop:null};
  $('shopPeekTitle').textContent=p.name;
  $('shopPeekBack').textContent=fromCost?'費用比較に戻る':'地図に戻る';
  const body=$('shopPeekBody');
  if(fromCost){
    body.innerHTML=costShopView(p,via,timing(),refs);
    if($('showMenu'))$('showMenu').onclick=()=>{
      $('costMenu').focus({preventScroll:true});
      $('costMenu').scrollIntoView({block:'start'});
    };
  }else{
    body.innerHTML=placeView(p,forPlace(p.id));
    for(const node of body.querySelectorAll('.back, h2, [data-path], [data-dialog]'))node.remove();
    const detailButton=document.createElement('button');
    detailButton.type='button';detailButton.className='outline wide';
    detailButton.textContent='この店への経路・費用を開く';
    detailButton.onclick=()=>closeShopPeek(()=>{
      open(foodContext(p,state.station),'places',null,p);
    });
    body.append(detailButton);
  }
  try{history.pushState({...history.state,kyotoShopPeek:token},'');}catch{}
  shopPeek.showModal();
  body.scrollTop=0;
  if(fromCost)shopMap(p);
  $('shopPeekBack').focus({preventScroll:true});
}
$('choose').onclick=()=>{$('query').value='';search();$('picker').showModal();$('query').focus()};
$('query').oninput=search;
$('query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('list').querySelector('button')?.click()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if('dismiss'in d)$('picker').close();
  if('home'in d)open('kawara','route',null,null,false);
  if(d.station||'home'in d||d.route||d.exit||d.landmark||d.tab&&d.tab!=='places')shops={};
  if(d.station){
    if(b.closest('#atlasPicker')){
      $('atlasPicker').close();
      open(d.station,'route',null,null,false);
      $('paper').focus({preventScroll:true});
    }else open(d.station);
  }
  if(b.id==='meals'){
    expand(true);const box=panel.querySelector('.shopfilters');box.open=true;
    $('category').value='食事';$('sort').value='price';filterShops();$('budget').focus();
  }
  if(b.id==='resetShops'){shops={};render(true)}
  if(d.tab){
    const previous=d.tab==='places'&&b.matches('.back')&&shopListReturn?.place===state.place?.id?shopListReturn:null;
    shopListReturn=null;
    open(previous?.station||state.station,d.tab,null,null,d.tab!=='route'||!!state.focus);
    if(previous){
      panel.scrollTop=previous.top;
      [...$('spots').querySelectorAll('[data-place]')].find(row=>row.dataset.place===previous.place)?.focus({preventScroll:true});
    }
  }
  if(d.route){
    const r=options(state.station,passes,timing()).find(r=>r.id===d.route);
    open(state.station,'route',r,null,false);
  }
  if(d.exit||d.landmark){
    const f=d.exit?getExit(d.exit):getMark(d.landmark);
    open(f.station,'area',null,null,true,f);
  }
  if(d.path){
    state.trail=getTrail(d.path);render(true);
  }
  if(d.trail){
    const f=getTrail(d.trail);
    open(getExit(f.start).station,'area',null,null,true,null,f);
  }
  if(d.place){
    const place=all.find(p=>p.id===d.place);
    const fromCost=b.closest('#budgets,#costOpen');
    if(b.closest('#spots'))shopListReturn={station:state.station,top:panel.scrollTop,place:place.id};
    else if(!fromCost)shopListReturn=null;
    const p=fromCost?costSelection(place):$('spots')&&!b.closest('#modal')?matchingMeal(place,shops):place;
    if(fromCost){previewShop(p,b,{fromCost:true,via:$('via-'+p.id)?.value});return;}
    if(isPhone()&&b.closest('#canvas')){previewShop(p,b);return;}
    if(b.closest('#modal')){
      if(state.place?.id!==p.id)shops={};
    }
    else if($('spots'))shops.expanded=panel.querySelector('.shopfilters').open;
    open(foodContext(p,state.station),'places',null,p);
  }
  if(b.id==='walkOnly'){
    state.walk=!state.walk;
    state.trail=state.walk&&state.route.id==='kawara-shijo'?getTrail('east'):null;
    expand(!state.walk);
    if(state.walk)showMapSheet();
    render(state.walk);
    const toggle=$('walkOnly');
    toggle.focus({preventScroll:true});
    if(state.walk)panel.scrollTop+=toggle.getBoundingClientRect().top-panel.getBoundingClientRect().top;
  }
  if(b.id==='handle')expand(b.getAttribute('aria-expanded')==='false');
  if(b.id==='compareAll'){
    expand(true);
    const section=panel.querySelector('.compare');
    panel.scrollTop=section.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop;
    $('filters').querySelector('summary').focus({preventScroll:true});
  }
  if(b.id==='clear'){Object.keys(filter).forEach(k=>delete filter[k]);render(false)}
});
panel.addEventListener('input',e=>{
  const el=e.target;
  if(shopKeys.includes(el.id)||['includeReference','timedOnly','mealDay','mealTime','mealAffiliation'].includes(el.id)){
    if(['includeReference','timedOnly'].includes(el.id)&&el.checked)$('category').value='食事';
    if(el.id==='scope'&&el.value==='all')expand(true);
    if(['budget','genre','perk','scope','audience'].includes(el.id)&&el.value&&el.value!=='near')$('category').value='食事';
    if(el.id==='category'&&el.value!=='食事'){
      $('scope').value='near';$('includeReference').checked=false;$('timedOnly').checked=false;
      for(const k of ['budget','genre','perk','audience'])$(k).value='';
      for(const k of ['mealDay','mealTime','mealAffiliation'])$(k).value='';
    }
    if(el.id!=='sort'&&$('category').value==='食事'&&$('sort').value==='score')$('sort').value='price';
    filterShops();
  }
  if(el.dataset.pass||['order','walk','extra','pareto','time','day','connection','speed','signal','season'].includes(el.id)){
    if(el.dataset.pass){
      if(!el.validity.valid){el.reportValidity();return}
      if(el.value==='')delete passes[el.dataset.pass];else passes[el.dataset.pass]=+el.value;
    }else if(el.id==='time')filter.time=el.value.slice(1);
    else filter[el.id]=el.type==='checkbox'?el.checked:el.value;
    comparisons();display(state);
  }
});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const refreshBudget=dialogs(all,state,passes,refs,previewShop,timing);
setupSheet();setup();render(false);
addWinterMark(document.querySelector('.wordmark'));

// Keep open facility records accurate across a time boundary.
const availabilityKey=()=>today()+all.filter(p=>p.window).map(p=>unavailable(p)).join('|');
let lastKey=availabilityKey();
function refreshPrices(){
  if(document.hidden)return;
  const key=availabilityKey();
  if(key===lastKey)return;
  lastKey=key;
  refreshBudget();
  if(state.tab!=='places')return;
  const top=panel.scrollTop;
  if(state.place?.window||state.place?.perks)render(true);
  else if($('spots'))filterShops(false);
  panel.scrollTop=top;
}
document.addEventListener('visibilitychange',refreshPrices);
window.addEventListener('pageshow',refreshPrices);
setInterval(refreshPrices,15000);
