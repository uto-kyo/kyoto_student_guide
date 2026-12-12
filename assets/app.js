import {stations,byId,lines,around,checked,sources} from '../data/stations.js';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {walks} from '../data/tips.js';
import {routes} from '../data/routes.js';
import {$,icon,link,select,esc} from './ui.js';
import {setup,display} from './map.js';
import {options,money,expired,score} from './model.js';
import {dialogs} from './dialogs.js';

const all=places.map(p=>({...p,...prices[p.id]}));
const state={station:null,tab:'route',route:null,place:null,spots:[],walk:false};
const passes={},filter={},panel=$('panel');
const refs=keys=>'<div class="refs">'+keys.map(k=>link(sources[k][1],sources[k][0])).join('')+'</div>';
const routeLink=(s,d,mode='walking')=>link('https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(s.name+' 京都市 駅')+
  '&destination='+encodeURIComponent(d.name+' 京都市 '+(d.address||'駅'))+'&travelmode='+mode,mode==='walking'?'徒歩経路を地図で確認':'乗換を検索');
const statButton=s=>`<button class="row station" data-station="${s.id}">
  <span class="code" style="border-color:${lines.find(l=>l.ids.includes(s.id)).color}">${s.code.split(' ')[0]}</span>
  <span class="main">${s.name}</span><small>${s.fare?money(s.fare):s.id==='matsu'?'出発駅':''}</small>${icon('right')}</button>`;
const delta=r=>r.extra>0?'＋'+r.extra+'分':r.extra<0?(-r.extra)+'分短縮':'同じ時間';
const saving=r=>{
  const amount=r.parking?r.savedRound:r.save;
  return (r.parking?'往復':'')+(amount<0?money(-amount)+'増':amount===0?'同額':money(amount)+'節約');
};
function search(){
  const q=$('query').value.trim().replace(/駅$/,'').toLowerCase();
  const results=stations.filter(s=>(s.name+s.kana+s.code).toLowerCase().includes(q));
  $('list').innerHTML=results.map(statButton).join('')||'<p>該当する駅がありません。駅名の一部やひらがなでも探せます。</p>';
  $('featured').hidden=!!q;
  $('count').textContent=results.length+'駅';
}
function home(){
  const ideas=[['kawara','shijo','四条から河原町まで歩く'],['ima','kura','鞍馬口から今出川まで歩く'],['kyoto','bus','京都駅まで市バス4号で行く']];
  return `<div class="eyeline">${icon('train')} 出発　松ヶ崎駅</div><h1>どの駅まで行く？</h1>
  <label class="search">${icon('search')}<input id="query" type="search" aria-label="駅名を検索" placeholder="駅名を検索　例：四条、かわらまち"></label>
  <section class="block" id="featured"><div class="between"><h2>松ヶ崎からの節約ルート</h2><small>片道の差額</small></div>
  ${ideas.map(([end,via,label])=>{
    const r=options(end,passes).find(r=>r.id===end+'-'+via);
    return `<button class="row" data-route="${r.id}"><span class="symbol">${icon(r.mode==='bus'?'bus':'walk')}</span>
      <span class="main">${label}<small>${r.mode==='bus'?'地下鉄直通':'通常経路'}と比較　約${r.minutes}分（${delta(r)}）</small></span>
      <span class="saving">${saving(r).replace('節約','')}<small>${r.save>0?'節約':''}</small></span>${icon('right')}</button>`;
  }).join('')}<small style="margin-top:8px">待ち時間を含む試算。徒歩は現地未計測です。</small></section>
  <section class="block"><div class="between"><h2>駅一覧 <small id="count" style="display:inline"></small></h2><small>地下鉄の普通運賃・片道</small></div><div id="list"></div></section>
  <p class="small">学生の街・京都 再興計画<br>学生が日々の移動や学割情報を持ち寄る地図です。投稿は確認後に掲載します。</p>`;
}
const limits={'':'指定なし',5:'5分以内',10:'10分以内',20:'20分以内'};
function filters(){
  return `<details id="filters"><summary>${icon('filter')} 並び順・徒歩条件・定期券</summary>
   ${select('order','並び順',{balance:'バランス重視',cheap:'安さ優先',fast:'時間優先',crowd:'混雑回避'},filter.order)}
   <div class="grid">${select('walk','徒歩（構内を除く）',limits,filter.walk)}${select('extra','追加所要時間',limits,filter.extra)}</div>
   <label class="check"><input id="pareto" type="checkbox" ${filter.pareto?'checked':''}>運賃・時間で劣らない候補だけ</label>
   <small>全候補の往復費用と片道時間を比較。両方で同等以上かつ一方で優れる別案がある場合は除外します。</small>
   <p class="small">バランスは往復費用の半額＋1分10円換算。混雑回避は徒歩・自転車、鉄道（乗換少）、バスの順。混雑率は未計測です。</p>
   <h3>定期券を使う場合</h3><p class="small">区間外に支払う片道額を経路別に入力。空欄で普通運賃に戻ります。費用比較にも反映します。</p>
   ${options(state.station).filter(r=>r.fare).map(r=>`<label>${r.title}<input type="number" min="0" max="${r.fare}" data-pass="${r.id}" placeholder="通常 ${money(r.fare)}" value="${passes[r.id]??''}"></label>`).join('')}
   <button id="clear" class="quiet">絞り込みを解除</button></details>`;
}
function routeRows(){
  const rows=options(state.station,passes,filter);
  return rows.map(r=>`<button class="row" data-route="${r.id}">
    <span class="main">${r.title}<small>片道 ${money(r.cost)} ・ 約${r.minutes}分 ・ 徒歩${r.outside}分</small>
    <small>往復 ${money(r.round)}${r.parking?'（駐輪込）':''} ・ 乗換${r.transfer}回${r.optimal?' ・ 費用と時間で有利':''}</small></span>
    <span class="saving">${r.base?'通常':saving(r)}<small>${r.base?'比較の基準':delta(r)}</small></span>${icon('right')}</button>`).join('')||
    '<p>条件に合う経路がありません。徒歩や追加時間の上限を広げてください。</p>';
}
function routesView(s){
  if(s.id==='matsu')return '<p>ここが出発駅です。地図から目的駅を選ぶと、運賃と時間を比べられます。</p>'+areaView(s);
  const base=options(s.id,passes).find(r=>r.base);
  return `<div class="small">基準　${base.title} ・ ${money(base.cost)} ・ 約${base.minutes}分</div>
    ${filters()}<div id="rows" aria-live="polite">${routeRows()}</div>
    <p class="small">待ち・構内移動込みの試算。徒歩欄は構内移動を除きます。差額は原則片道。経路を選ぶと内訳が見られます。</p>
    <div class="refs">${routeLink(byId.matsu,s,'transit')}</div>`;
}
function detail(r){
  const base=options(r.end,passes).find(a=>a.base);
  const weather=r.via==='shijo'&&r.end==='kawara'?'地下道利用なら雨や信号を避けやすい。':
    r.mode==='bike'?'雨の日や駐輪場が満車のときはバスを検討。':r.outside?'雨の日や荷物が多い日は徒歩に余裕を。':'雨の日や荷物の多い日にも使いやすい。';
  const guide=r.mode==='bus'?'春・秋や通勤通学時は混雑に注意。発車に合わせて出られる日に。':
    r.mode==='bike'?'自転車があり、同じ日に戻るなら候補。':r.mode==='foot'?'乗車せず歩ける日に。':
    '道路渋滞を避けたい日に。烏丸線の混雑は方向・時刻で変わります。';
  return `<h2>${r.title}</h2>
  <div class="metrics"><div><small>${r.base?'通常・片道':r.parking?'駐輪込み':'片道の差額'}</small><strong>${r.base?money(r.cost):saving(r)}</strong></div>
    <div><small>${r.base?'所要時間':'所要時間の差'}</small><strong>${r.base?'約'+r.minutes+'分':delta(r)}</strong></div></div>
  <p class="small">${r.base?'比較の基準です。':'基準　'+base.title+' ・ '+money(base.cost)+' ・ 約'+base.minutes+'分'}</p>
  <p><b>片道 ${money(r.cost)}　往復 ${money(r.round)}</b>${r.parking?'（駐輪込）':''}
  ${!r.base?'　往復'+(r.savedRound<0?money(-r.savedRound)+'増':money(r.savedRound)+'節約'):''}</p>
  ${r.cost!==r.fare?'<p>普通運賃 '+money(r.fare)+'／片道。定期利用額を適用中。</p>':''}
  <h3>約${r.minutes}分　徒歩${r.outside}分 ・ 乗換${r.transfer}回</h3>
  <p class="muted">${r.mode==='bike'?'走行':'乗車'}${r.ride}分 ＋ 待ち${r.wait}分 ＋ ${r.mode==='bike'?'駐輪':'構内・乗換'}${r.inside}分 ＋ 徒歩${r.outside}分</p>
  <p class="muted">${r.path.filter((id,i)=>!i||id===r.end||id===r.via||
      (id==='oike'&&r.path[i+1]!=='shijo')||(id==='shijo'&&['sai','kawara'].includes(r.path[i+1])))
      .map(id=>byId[id].name).join(' → ')}</p>
  <p>${r.note||''}</p>
  ${r.via?`<p>徒歩区間は約${r.meters.toLocaleString()}m（推定）</p><button id="walkOnly" class="outline wide">${icon('walk')}${state.walk?'経路全体を表示':'徒歩区間を拡大'}</button>
    ${routeLink(byId[r.via],byId[r.end])}`:r.outside?'<p class="small">徒歩距離は未確認</p>':''}
  <div class="tip">${!r.base&&r.savedRound===0?'この経路でも交通費は変わりません。':''}${guide}${weather}</div>
  <p class="small">現地未実測 ・ ${r.checked} 確認。地下鉄は公式概算、市バスと阪急は検索例。鉄道の待ちと構内移動は各4分＋乗換ごとに各4分、バス待ちは15分と仮定。徒歩距離は通りに沿った概算。地図は区間の模式表示です。</p>
  ${refs(r.refs)}<button class="quiet" data-dialog="crowd">混雑傾向と出典</button>`;
}
function areaView(s){
  const [note,...links]=around[s.id]||['出口・駐輪場の情報は調査中です。'];
  return `<p>${note}</p>${refs(links)}<h3>歩ける近隣駅</h3>`+
    walks.filter(([a,b])=>[a,b].includes(s.id)).map(([a,b,m,t])=>{
      const near=byId[a===s.id?b:a];
      return `<button class="row" data-station="${near.id}"><span class="main">${near.name}</span><small>推定 ${m}m ・ ${t}分</small>${icon('right')}</button>`;
    }).join('');
}
const placePrice=p=>expired(p)?'期限切れ':p.discount?'最大'+p.discount+'%引':money(p.price);
function placesView(){
  return `<label class="search">${icon('search')}<input id="find" type="search" placeholder="店名や条件で検索" aria-label="店名や条件で検索"></label>
    <div class="grid">${select('category','分類',{'':'すべて',...Object.fromEntries([...new Set(all.map(p=>p.category))].map(c=>[c,c]))})}
    ${select('sort','並び順',{score:'割引評価',price:'価格順',name:'名前順'})}</div>
    ${select('discount','割引条件',{'':'すべて',eligible:'学割・U25・組合員',cheap:'格安候補'})}
    <div id="spots"></div><small>割引評価は一般料金からの割引率×50点、徒歩30点（1分ごとに3点減、直結は満点、不明は0）、料金出典20点。未確認・期限切れは保留。価格の単位に注意。</small>`;
}
function filterShops(){
  const key=$('sort').value,category=$('category').value,discount=$('discount').value;
  const amount=p=>expired(p)?Infinity:p.price??Infinity;
  state.spots=all.filter(p=>p.area===state.station&&(!category||category===p.category)&&
    (!discount||(discount==='cheap'?p.type==='格安候補':/学割|U25|組合員/.test(p.type)))&&
    (p.name+p.conditions+p.type).toLowerCase().includes($('find').value.trim().toLowerCase()))
    .sort((a,b)=>key==='name'?a.name.localeCompare(b.name,'ja'):key==='price'?amount(a)-amount(b):(score(b)??-1)-(score(a)??-1));
  $('spots').innerHTML=state.spots.map(p=>`<button class="row" data-place="${p.id}"><span class="main">${p.name}<small>${p.type} ・ ${p.unit}</small></span><span class="money">${placePrice(p)}</span>${icon('right')}</button>`).join('')||'<p>該当する施設がありません。条件を変えるか、近くの情報を投稿してください。</p>';
  display(state);
}
function placeView(p){
  return `<h2>${p.name}</h2><p class="money">${p.type}　${placePrice(p)}</p>
   <p>${p.unit} ・ 一般 ${expired(p)?'期限切れ':money(p.regular)}${p.member&&!expired(p)?' ・ 学生会員 '+money(p.member):''}</p>
   <p>${p.conditions}</p><small>${p.notes||''} ${p.validUntil?'掲載期限 '+p.validUntil:''}</small>
   <p>営業時間　${p.hours||'未確認'}</p><p>${p.address}<br>${p.access}</p>
   <p>${routeLink(byId[p.area],p)}</p><small>地図は概略位置。徒歩分数は入口・出口により変わります。</small>
   <p>割引評価　${score(p)==null?'保留':score(p)+' / 100'}</p>
   <small>${p.basis} ・ ${p.checked}</small><div class="refs">${link(p.source,'施設・料金出典')}${p.accessSource?link(p.accessSource,'アクセス出典'):''}</div>
   <button data-dialog="cost" class="outline wide">交通費を含めて比較</button>`;
}
function render(){
  const s=byId[state.station];
  state.spots=all.filter(p=>p.area===s?.id);
  if(!s){panel.innerHTML=home();search()}
  else {
    const detailOpen=state.place||state.route;
    panel.innerHTML=`<div class="toolbar"><button ${detailOpen?'data-tab="'+state.tab+'"':'data-home'}>${icon('back')}${detailOpen?'一覧に戻る':'駅を探す'}</button><small>${s.code}</small></div>
    <div class="eyeline">${icon('train')}${s.id==='matsu'?'出発駅':'松ヶ崎駅から'}</div><h1>${s.name}</h1>
    <div class="tabs">${Object.entries({route:'経路',places:'施設・学割',area:'出口・周辺'}).map(([v,n])=>`<button data-tab="${v}" aria-pressed="${v===state.tab}">${n}</button>`).join('')}</div>
    ${state.route?detail(state.route):state.place?placeView(state.place):state.tab==='route'?routesView(s):state.tab==='places'?placesView():areaView(s)}
    <button class="quiet block" data-dialog="post">${icon('plus')}この駅の情報を投稿</button>`;
  }
  if($('spots'))filterShops();else display(state);
  panel.scrollTop=0;panel.focus({preventScroll:true});
}
function expand(value){
  document.querySelector('main').classList.toggle('expanded',value);
  $('handle').setAttribute('aria-expanded',value);
  $('handle').setAttribute('aria-label',value?'地図を広げる':'詳細を広げる');
}
function open(station,tab='route',route=null,place=null){
  Object.assign(state,{station,tab,route,place,walk:false});
  expand(!!(place||route));
  render();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if('home'in d)open(null);
  if(d.station)open(d.station);
  if(d.tab)open(state.station,d.tab);
  if(d.route){
    const end=routes.find(r=>r.id===d.route).end;
    open(end,'route',options(end,passes).find(r=>r.id===d.route));
  }
  if(d.place){const p=all.find(p=>p.id===d.place);open(p.area,'places',null,p)}
  if(b.id==='walkOnly'){state.walk=!state.walk;display(state);b.textContent=state.walk?'経路全体を表示':'徒歩区間を拡大'}
  if(b.id==='handle')expand(b.getAttribute('aria-expanded')==='false');
  if(b.id==='clear'){Object.keys(filter).forEach(k=>delete filter[k]);render()}
});
panel.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='query')search();
  if(['find','category','discount','sort'].includes(el.id))filterShops();
  if(el.dataset.pass||['order','walk','extra','pareto'].includes(el.id)){
    if(el.dataset.pass){
      if(!el.validity.valid){el.reportValidity();return}
      if(el.value==='')delete passes[el.dataset.pass];else passes[el.dataset.pass]=+el.value;
      panel.querySelector('#filters').previousElementSibling.textContent='基準　'+options(state.station,passes).filter(r=>r.base).map(r=>r.title+' ・ '+money(r.cost)+' ・ 約'+r.minutes+'分').join('');
    }else filter[el.id]=el.type==='checkbox'?el.checked:el.value;
    $('rows').innerHTML=routeRows();
  }
});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
dialogs(all,state,passes,refs);
setup();render();
