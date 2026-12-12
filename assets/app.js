import {stations,byId,lines,around,checked,sources} from '../data/stations.js';
import {places} from '../data/places.js';
import {prices} from '../data/prices.js';
import {walks} from '../data/tips.js';
import {$,icon,link,select,esc} from './ui.js';
import {setup,display} from './map.js';
import {options,money,expired,score} from './model.js';
import {dialogs} from './dialogs.js';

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
function filters(){
  return `<details id="filters"><summary>${icon('filter')} 絞り込み・定期券</summary>
   ${select('order','並び順',{balance:'バランス重視',cheap:'安さ優先',fast:'時間優先',crowd:'混雑回避'},filter.order)}
   <div class="grid">${select('walk','徒歩（構内を除く）',limits,filter.walk)}${select('extra','追加所要時間',limits,filter.extra)}</div>
   <label class="check"><input id="pareto" type="checkbox" ${filter.pareto?'checked':''}>運賃・時間で劣らない候補だけ</label>
   <small>全候補の往復費用と片道時間を比較。両方で同等以上かつ一方で優れる別案がある場合は除外します。</small>
   <p class="small">バランスは往復費用の半額＋1分10円換算。混雑回避は徒歩・自転車、鉄道（乗換少）、バスの順。混雑率は未計測です。</p>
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
      ${r.mode==='foot'?'松ヶ崎':r.mode==='bus'?'市バス4号':r.mode==='bike'?'自転車':r.refs.includes('hk')||r.refs.includes('sai')?'地下鉄＋阪急':'地下鉄'}${r.mode==='foot'?'':r.ride+'分'}
      <span>→</span>${r.via||r.outside?icon('walk')+'徒歩 '+r.outside+'分':'乗換 '+r.transfer+'回'}
      <button class="more" data-route="${r.id}">内訳${icon('right')}</button>
    </div>
    </div>`;
}
function comparisons(){
  const base=options(state.station,passes).find(r=>r.base);
  const list=options(state.station,passes,filter);
  const noSort=!filter.order||filter.order==='balance';
  const first=(noSort?list.find(r=>r.via&&r.save>0&&r.extra<=15):null)||list[0];
  state.preview=first;
  $('lead').innerHTML=first?headline(first,base,list.length):'';
  $('rows').innerHTML=list.map(r=>`<button data-route="${r.id}" class="option ${r.id===first.id?'selected':''}">
    <span class="main">${r.title}<small>${r.base?'通常経路 ・ ':''}${r.outside?'徒歩'+r.outside+'分 ・ ':''}乗換${r.transfer}回${r.parking?' ・ 駐輪込み':''}</small></span>
    <span class="numbers">${money(r.cost)}<small>往復 ${money(r.round)}</small></span>
    <span class="numbers">${r.minutes}分<small>${r.base?'基準':delta(r)}</small></span>
    ${icon('right')}</button>`).join('')||'<p>条件に合う経路がありません。徒歩や追加時間の上限を広げてください。</p>';
  $('count').textContent=list.length;
}
function routesView(s){
  if(s.id==='matsu')return '<h2>松ヶ崎駅から出発</h2><p>路線図から目的駅を選ぶと運賃と時間を比べられます。</p>'+areaView(s);
  return `<section id="lead" aria-live="polite"></section>
    <div class="compare"><h3>経路を比較 <span id="count"></span></h3>
      ${filters()}</div>
    <div id="rows"></div>
    <p class="sub">時間は待ち・乗換込みの試算。徒歩は駅構内を除きます。金額は1人分です。</p>
    <div class="refs">${routeLink(byId.matsu,s,'transit')} ${link(sources.fare[1],'地下鉄運賃表')}</div>`;
}
function detail(r){
  const base=options(r.end,passes).find(a=>a.base);
  const weather=r.via==='shijo'&&r.end==='kawara'?'地下道利用なら雨や信号を避けやすい。':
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
    <details class="shopfilters"><summary>分類・割引で絞り込む／並び順</summary>
    <div class="grid">${select('category','分類',{'':'すべて',...Object.fromEntries([...new Set(all.map(p=>p.category))].map(c=>[c,c]))})}
    ${select('sort','並び順',{score:'割引評価',price:'価格順',name:'名前順'})}</div>
    ${select('discount','割引条件',{'':'すべて',eligible:'学割・U25・組合員',cheap:'格安候補'})}
    </details><div id="spots"></div><small>割引評価は一般料金からの割引率×50点、徒歩30点（1分ごとに3点減、直結は満点、不明は0）、料金出典20点。未確認・期限切れは保留。価格の単位に注意。</small>`;
}
function filterShops(){
  const key=$('sort').value,category=$('category').value,discount=$('discount').value;
  const amount=p=>expired(p)?Infinity:p.price??Infinity;
  state.spots=all.filter(p=>p.area===state.station&&(!category||category===p.category)&&
    (!discount||(discount==='cheap'?p.type==='格安候補':/学割|U25|組合員/.test(p.type)))&&
    (p.name+p.conditions+p.type).toLowerCase().includes($('find').value.trim().toLowerCase()))
    .sort((a,b)=>key==='name'?a.name.localeCompare(b.name,'ja'):key==='price'?amount(a)-amount(b):(score(b)??-1)-(score(a)??-1));
  $('spots').innerHTML=state.spots.map(p=>`<button class="row" data-place="${p.id}"><span class="main">${p.name}<small>${p.type} ・ ${p.unit}</small><small>${p.conditions.match(/学生証[^。]*|要証明書|身分証提示/)?.[0]||p.access}</small></span><span class="money">${placePrice(p)}</span>${icon('right')}</button>`).join('')||'<p>該当する施設がありません。条件を変えるか、近くの情報を投稿してください。</p>';
  display(state,true);
}
function placeView(p){
  return `<button class="back" data-tab="places">${icon('back')}施設一覧に戻る</button><h2>${p.name}</h2><p class="money">${p.type}　${placePrice(p)}</p>
   <p>${p.unit} ・ 一般 ${expired(p)?'期限切れ':money(p.regular)}${p.member&&!expired(p)?' ・ 学生会員 '+money(p.member):''}</p>
   <p>${p.conditions}</p><small>${p.notes||''} ${p.validUntil?'掲載期限 '+p.validUntil:''}</small>
   <p>営業時間　${p.hours||'未確認'}</p><p>${p.address}<br>${p.access}</p>
   <p>${routeLink(byId[p.area],p)}</p><small>地図は概略位置。徒歩分数は入口・出口により変わります。</small>
   <p>割引評価　${score(p)==null?'保留':score(p)+' / 100'}</p>
   <small>${p.basis} ・ ${p.checked}</small><div class="refs">${link(p.source,'施設・料金出典')}${p.accessSource?link(p.accessSource,'アクセス出典'):''}</div>
   <button data-dialog="cost" class="outline wide">交通費を含めて比較</button>`;
}

function render(street){
  const s=byId[state.station];
  state.spots=all.filter(p=>p.area===s.id);
  state.preview=null;
  $('destination').textContent=s.name;
  $('tabs').innerHTML=Object.entries({route:'経路・運賃',places:'学割・施設',area:'出口・周辺'}).map(([v,n])=>
    `<button data-tab="${v}" aria-pressed="${v===state.tab}">${n}</button>`).join('');
  panel.innerHTML=(state.route?detail(state.route):state.place?placeView(state.place):
    state.tab==='route'?routesView(s):state.tab==='places'?placesView():areaView(s))+
    '<button class="quiet" data-dialog="post">'+icon('plus')+s.name+'の情報を投稿</button>';
  if($('rows'))comparisons();
  if($('spots'))filterShops();else display(state,street);
  panel.scrollTop=0;
}
function expand(on){
  document.querySelector('main').classList.toggle('expanded',on);
  $('handle').setAttribute('aria-expanded',on);
  $('handle').setAttribute('aria-label',on?'地図を広げる':'案内を広げる');
}
function open(station,tab='route',route=null,place=null,street=true){
  $('picker').close();
  Object.assign(state,{station,tab,route,place,walk:false});
  expand(!!(place||route||tab==='places'));
  render(street);
  panel.focus({preventScroll:true});
}
$('choose').onclick=()=>{$('query').value='';search();$('picker').showModal();$('query').focus()};
$('query').oninput=search;
$('query').onkeydown=e=>{if(e.key==='Enter')$('list').querySelector('button')?.click()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if('dismiss'in d)$('picker').close();
  if('home'in d)open('kawara','route',null,null,false);
  if(d.station)open(d.station);
  if(d.tab)open(state.station,d.tab,null,null,d.tab!=='route');
  if(d.route){
    const r=options(state.station,passes).find(r=>r.id===d.route);
    open(state.station,'route',r,null,false);
  }
  if(d.place){const p=all.find(p=>p.id===d.place);open(p.area,'places',null,p)}
  if(b.id==='walkOnly'){state.walk=!state.walk;display(state,state.walk);b.textContent=state.walk?'経路全体を表示':'徒歩区間を拡大'}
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
  if(['find','category','discount','sort'].includes(el.id))filterShops();
  if(el.dataset.pass||['order','walk','extra','pareto'].includes(el.id)){
    if(el.dataset.pass){
      if(!el.validity.valid){el.reportValidity();return}
      if(el.value==='')delete passes[el.dataset.pass];else passes[el.dataset.pass]=+el.value;
    }else filter[el.id]=el.type==='checkbox'?el.checked:el.value;
    comparisons();display(state);
  }
});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
dialogs(all,state,passes,refs);
setup();render(false);
