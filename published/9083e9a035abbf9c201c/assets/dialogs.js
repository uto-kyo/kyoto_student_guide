import {journeyLabel} from '../../../published/cb29670020a22c59bcba/assets/cost-shop.js';
import {coverageView} from '../../../published/0885d5d8a3e815d7ae4f/assets/coverage.js';
import {accessFor,accessSummary,comparisonNote,hasFareAnchor} from '../../../published/43237d3ec7cac781b432/assets/food-transit.js';
import {stations,byId,checked} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {guidance,observations} from '../../../published/971aa9e5b4078df1cae8/data/observations.js';
import {terms} from '../../../published/476d82a7a4218b2f743e/data/prices.js';
import {kinds,prompts,issue} from '../../../published/765a242307cb59d6a0f1/data/submission.js';
import {$,select,esc} from '../../../published/b01814da7941011e5574/assets/ui.js';
import {calculationLabel,priceInfo,selectMeal,qualify,qualifications,mealControls,readPlan,genres,types,matchingMeal} from '../../../published/ba0b71a0ff758419d7cb/assets/food.js';
import {today,fareChoices,total,unavailable,useTime,money} from '../../../published/f70a0012449ca8059c95/assets/model.js';

// 試算から店舗に戻るときも、選択した商品・資格・日時を同時に渡す。
export function costSelection(place){
  if(place.category!=='食事'||!$('mealSettings')||$('mealSettings').hidden)return place;
  const audience=$('costAudience').value;
  const plan={...readPlan('costMeal'),audience};
  return selectMeal({...qualify(place,audience),plan},$('mealItem')?.value,audience);
}
export const costEligible=p=>p.category!=='駐輪場'&&(p.category==='食事'||hasFareAnchor(p));
export const costRoutes=(p,passes)=>hasFareAnchor(p)?fareChoices(p.area,passes):[];
export function costAmount(p,sum){
  if(sum===null)return '料金未確認・対象外';
  if(calculationLabel(p))return '<small>計算額</small>'+money(sum);
  return p.priceEstimate?'<small>試算</small>'+money(sum):money(sum);
}
// 深夜加算の時間帯と支店の営業時間は別。通常額の対象でない注文には付けない。
function nightOrderNote(p){
  if(!p.standardPriceWindow||!p.meal||p.closure||p.reference)return '';
  const {mealTime,mealDay}=p.plan||{};
  const at=mealTime?Number(mealTime.slice(0,2))*60+Number(mealTime.slice(3)):null;
  if(at!==null&&at>=300&&at<1320)return '';
  // 中京区河原町三条店の公式店舗案内は11時〜23時（L.O.）。料金計算は変えない。
  if(p.source==='https://tenpo.ichibanya.co.jp/map/2490/'&&at!==null&&(at<660||at>=1380))return '';
  if(p.opening&&!p.opening.some(w=>
    (mealDay==null||mealDay===''||w.days.includes(Number(mealDay)))&&
    (at===null?w.opens<300||w.closes>1320:w.opens<=at&&at<w.closes)))return '';
  return '<small class="action">22時〜翌5時の店頭注文は深夜加算あり（営業時のみ）</small>';
}
function budget(all,state,passes,routes,previewShop,timing){
  const plan=state.place?.plan||($('spots')?{...readPlan('meal'),audience:$('audience').value}:{});
  const eligible=all.filter(costEligible);
  const start=eligible.find(p=>p.id===state.place?.id);
  $('body').innerHTML=`<p>1人分の利用料金と松ヶ崎からの往復費用を足します。定期券の入力額を適用します。</p>
    <label>店名・施設名で検索<input id="costFind" type="search" placeholder="例　プルコギ"></label>
    <div class="grid cost-filter-grid">
    ${select('costPurpose','何がしたい？',{'':'すべて',meal:'食事',cafe:'カフェ・甘味',play:'遊び・鑑賞',other:'買い物・その他'})}
    ${select('costGenre','何が食べたい？',{'':'すべて',...Object.fromEntries(genres.map(x=>[x,x]))})}
    ${select('costBudget','1人の予算上限',{'':'上限なし',500:'500円',800:'800円',1000:'1,000円',1500:'1,500円',2000:'2,000円',3000:'3,000円'},'')}
    ${select('costBasis','予算に含める費用',{use:'利用料のみ',trip:'交通費込み'},'trip')}
    ${select('costArea','駅で絞り込む',{'':'全駅',...Object.fromEntries(stations.filter(s=>eligible.some(p=>p.area===s.id)).map(s=>[s.id,s.name]))})}
    <button type="button" class="quiet" id="costReset">絞り込みを解除</button></div>
    <p class="small">往復込みの一覧は通常経路（保存済みの食事経路と定期券を反映）の概算です。利用料のみでは往復と任意の追加額を含めません。条件付き料金は詳細で確認できます。</p>
    <p id="costCount" role="status"></p><div id="costResults"></div>
    <details id="costLegacy"><summary>店舗を直接選んで内訳を見る</summary><div id="costChoices"></div><div id="costOpen"></div></details>
    <div id="mealSettings">${select('costAudience','食事の利用資格',qualifications,plan.audience||state.place?.applied)}
    ${mealControls('costMeal',plan)}</div>
    <div id="costDetail"><div id="terms"></div></div><label>自分で追加する料金（1人・円）<input id="extraFee" type="number" min="0" step="1" value="0"></label>
    <div id="budgets"></div><small>「試算」は掲載例や下限額を使うため、実際の支払額が予算を超える場合があります。期間限定の掲載例は対象日だけ有効です。</small>`;
  let ps;
  const fares=new Map();
  const regularChoices=new Map();
  const purpose=p=>{
    if(/カフェ|甘味|喫茶|スイーツ/.test([p.category,p.type].join(' ')))return 'cafe';
    if(p.category==='食事')return 'meal';
    return p.window||p.group==='jankara'||/映画|娯楽|カラオケ|鑑賞|遊び|レジャー/.test([p.category,p.type,p.unit].join(' '))?'play':'other';
  };
  let shown=20, focusedItem;
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  const detailLabel=p=>p.category==='食事'?'場所・メニュー':'場所・施設詳細';
  function listing(){
    const query=normalize($('costFind').value);
    const selectedPurpose=$('costPurpose').value;
    const genre=$('costGenre').value;
    const max=Number($('costBudget').value)||Infinity;
    const area=$('costArea').value;
    const included=$('costBasis').value==='trip';
    $('heading').textContent='費用比較（交通費'+(included?'込み':'なし')+'）';
    const f={...readPlan('costMeal'),audience:$('costAudience').value,genre};
    const fareByArea=new Map();
    const rows=eligible.filter(p=>(!query||normalize(p.name).includes(query))&&(!area||p.area===area)&&(!selectedPurpose||purpose(p)===selectedPurpose)
      &&(!genre||p.category==='食事'&&types(p).includes(genre))).map(original=>{
      const p=matchingMeal(original,f);
      if(included&&!fareByArea.has(p.area))fareByArea.set(p.area,costRoutes(p,passes));
      const choices=fareByArea.get(p.area)||[];
      const route=included?(choices.find(r=>r.id===routes.get(p.id))||choices.find(r=>r.base)||choices[0]):{round:0};
      const sum=total(p,route,p.category==='食事'?'price':'regular',included?$('extraFee').valueAsNumber:0);
      return {p,sum};
    });
    const unknown=rows.filter(x=>x.sum===null).length;
    const filtered=rows.filter(x=>max===Infinity||x.sum!==null&&x.sum<=max)
      .sort((a,b)=>(a.sum??Infinity)-(b.sum??Infinity)||a.p.name.localeCompare(b.p.name,'ja'));
    $('costCount').textContent=filtered.length+'件'+(unknown?'（価格・条件未確認または対象日時外 '+unknown+'件'+(max!==Infinity?'は予算判定から除外':'')+'）':'');
    const visible=filtered.slice(0,shown),time=timing();
    $('costResults').innerHTML=visible.length?visible.map(({p,sum})=>
      '<div class="cost-card"><button type="button" class="row" data-cost-target="'+esc(p.id)+'" aria-haspopup="dialog"><span class="main">'+esc(p.name)+'<small>'+
      esc(p.unit)+'</small>'+
      (p.priceEstimate&&sum!==null?'<small class="action">'+esc(p.priceCaption)+(p.coverNote?' ・ '+esc(p.coverNote):'')+'</small>':'')+
      nightOrderNote(p)+
      '<small>'+esc(journeyLabel(p,routes.get(p.id),time))+'</small><small class="action">'+detailLabel(p)+'を見る ›</small></span><span class="money">'+
      costAmount(p,sum)+'</span></button>'+
      '<button type="button" class="quiet" data-breakdown="'+esc(p.id)+'" aria-label="'+esc(p.name)+'の内訳・条件を変更">内訳・条件を変更</button></div>').join('')+
      (shown<filtered.length?'<button type="button" class="quiet" id="costMore">さらに表示</button>':''):
      '<p>条件に合う候補はありません。上限を上げるか、絞り込みを解除してください。</p>';
    $('costMore')?.addEventListener('click',()=>{shown+=20;listing();});
    // Preserve the selected comparison, even for another branch in the same group.
    $('costResults').querySelectorAll('.cost-card').forEach((card,i)=>{
      const {p}=visible[i],button=card.querySelector('[data-cost-target]');
      button.onclick=()=>previewShop(p,button,{fromCost:true,via:$('via-'+p.id)?.value||routes.get(p.id)});
      card.querySelector('[data-breakdown]').onclick=()=>{
        $('target').value=p.group||p.id;focusedItem=p.selected;populate();
        $('costDetail').scrollIntoView({block:'start'});
      };
    });
  }
  function updateChoices(initial){
    const area=$('costArea').value;
    focusedItem=null;
    const choices=eligible.filter(p=>!area||p.area===area);
    const groups=Object.fromEntries(Object.keys(terms).filter(g=>choices.some(p=>p.group===g))
      .map(g=>{const rows=eligible.filter(p=>p.group===g);return [g,rows[0].name.split(' ')[0]+' '+rows.length+'店舗']}));
    $('costChoices').innerHTML=select('target','店舗・施設',{'':'選択してください',...groups,...Object.fromEntries(choices.filter(p=>!p.group).map(p=>[p.id,p.name]))},initial);
    populate();
  }
  function populate(){
    const key=$('target').value,t=terms[key];
    const audience=$('costAudience').value;
    $('costOpen').replaceChildren();
    if(!key){
      ps=[];$('terms').innerHTML='';$('budgets').innerHTML='';return;
    }
    ps=eligible.filter(p=>p.group===key||p.id===key).map(p=>qualify(p,audience));
    $('costOpen').innerHTML=ps.map(p=>'<button type="button" class="quiet" data-place="'+esc(p.id)+'" aria-haspopup="dialog">'+esc(p.name)+'の'+detailLabel(p)+' ›</button>').join('');
    $('terms').innerHTML=t?`<p class="tip">${[t.product,t.day,t.slot,t.duration,t.party,t.period].join(' ・ ')}</p>${select('kind','料金区分',t.kinds)}`:
      '<p class="tip">'+(ps[0].items?'':ps[0].unit+' ・ ')+ps[0].conditions+'</p>';
    const first=ps[0];
    if(first.closure){
      const {from,through}=first.closure;
      $('terms').insertAdjacentHTML('beforeend','<small>'+esc(from)+(through?'〜'+esc(through)+' 休業。':'確認時点で臨時休業中（再開日未発表）。')+'休業中は通常料金を試算しません。</small>');
    }
    $('mealSettings').hidden=first.category!=='食事';
    if(first.items){
      const available=first.items.filter(item=>ps.every(p=>p.items?.some(i=>i.key===item.key&&
        (i.unconfirmed||i.regular!=null||audience==='student'&&i.student!=null&&i.eligibility))));
      const previous=focusedItem||(audience!=='student'||!first.items.some(i=>i.student!=null))&&regularChoices.get(key)||
        (ps.some(p=>p.id===state.place?.id)?state.place.selected:null);
      // 学生専用の商品を検索して開いた時、一般メニューの先頭にすり替えない。
      const pending=audience!=='student'&&first.items.find(i=>i.key===previous&&i.regular==null&&i.student!=null);
      if(pending&&ps.every(p=>p.items?.some(i=>i.key===pending.key&&i.regular==null&&i.student!=null)))available.push(pending);
      const selected=available.some(i=>i.key===previous)?previous:available.find(i=>i.student!=null)?.key;
      const products=Object.fromEntries(available.map(i=>[i.key,i.unit+(i===pending?'（学生限定）':i.unconfirmed?'（価格未確認）':'')]));
      $('terms').insertAdjacentHTML('beforeend',select('mealItem','比較する商品',products,selected)+
        (first.items.some(i=>i.student!=null)?'<small>対象学生のみ学割を選択可能。対象学年・学生証の要否は店に確認してください。</small>':''));
    }
    if(ps.some(p=>p.window)){
      $('terms').insertAdjacentHTML('beforeend','<label>利用開始日時（日本時間）<input type="datetime-local" id="booking" value="'+useTime()+'"></label><small>30分すべてが対象時間に入る場合に計算。最終開始は18:30。過去の日時は当時の試算です。</small>');
    }
    $('budgets').innerHTML=ps.map(p=>{
      const choices=costRoutes(p,passes);
      fares.set(p.id,choices);
      const saved=p.category==='食事'&&choices.find(r=>r.id===routes.get(p.id));
      return `<article class="rule"><h3>${p.name}</h3>
        ${p.category==='食事'?'<small>'+esc(accessSummary(p)||p.access)+'</small><small>'+esc(comparisonNote(p))+'</small>':''}
        ${select('via-'+p.id,'往復交通費',Object.fromEntries(choices.map(r=>[r.id,(r.id==='local'&&accessFor(p)&&accessFor(p).stop!=='松ヶ崎駅'?'松ヶ崎基準（別途乗車分を除く）':r.title)+' ｜ '+money(r.round)])),(saved||choices.find(r=>r.base))?.id)}
        <div id="result-${p.id}"></div>
        <button class="quiet" data-place="${p.id}">${detailLabel(p)}・出典を見る</button></article>`;
    }).join('');
    calculate();
  }
  function calculate(){
    if(!ps?.length)return;
    const kind=$('kind')?.value||'price';
    const selected=ps[0].items?.find(i=>i.key===$('mealItem')?.value);
    if((selected?.regular!=null||selected?.unconfirmed)&&!ps[0].applied)regularChoices.set($('target').value,selected.key);
    for(const shop of ps){
      const p=selectMeal({...shop,plan:readPlan('costMeal')},$('mealItem')?.value,$('costAudience').value);
      const r=fares.get(p.id).find(r=>r.id===$('via-'+p.id).value);
      if(r&&p.category==='食事')routes.set(p.id,r.id);
      const extra=$('extraFee').valueAsNumber;
      const at=$('booking')?.value;
      const reason=unavailable(p,at);
      const included=$('costBasis').value==='trip';
      const costScope=included?'交通費込み':'交通費なし';
      $('via-'+p.id).closest('label').hidden=!included||!fares.get(p.id).length;
      const sum=total(p,included?r:{round:0},kind,included?extra:0,at);
      const {kind:origin,label,value}=priceInfo(p);
      if(origin==='outside'){
        $('result-'+p.id).innerHTML='<small>'+esc(label)+'</small><b class="money">合計　対象外</b>';
        continue;
      }
      const priced=origin==='verified'||origin==='qualified';
      const note=p.category!=='食事'?'':priced?'<small>'+esc(label)+' ・ '+esc(p.unit)+'</small>'+(p.coverNote?'<small>'+esc(p.coverNote)+'</small>':''):
        selected?.regular===null&&selected.student!=null?'<small>学生限定です。対象の場合のみ「学割を試算」を選択してください。</small>':
        '<small>'+label+' '+value+'　支店の一食価格が未確認のため合計しません。</small>';
      if(p.category==='食事'&&!priced){
        $('result-'+p.id).innerHTML=note+(included?'<small>往復 '+money(r?.round)+'</small>':'')+'<b class="money">合計　未確認</b><small>'+costScope+'</small>';
        continue;
      }
      $('result-'+p.id).innerHTML=note+`<small>${reason?reason+' ・ 料金を適用できません':(p.priceEstimate?'食事の目安 ':'利用 ')+money(p[kind])+(p.priceEstimate&&!p.surcharge?'':' ＋ 必須 '+money(p.surcharge))+(included?' ＋ 往復 '+money(r?.round)+' ＋ 追加 '+money(Number.isInteger(extra)&&extra>=0?extra:null):'')}</small>
        <b class="money">${p.priceEstimate?"試算":"合計"}　${reason?'対象外':money(sum)}</b><small>${costScope}</small>`;
    }
  }
  $('body').oninput=e=>{
    const id=e.target.id;
    if(id==='costArea')updateChoices();
    else if(['target','costAudience'].includes(id)){if(id==='target')focusedItem=null;populate();}
    else calculate();
    if(id.startsWith('via-')&&ps[0]?.category==='食事')listing();
    if(['costFind','costArea','costAudience','costPurpose','costGenre','costBudget','costBasis','extraFee'].includes(id)||id.startsWith('costMeal')){
      shown=20;listing();
    }
  };
  $('costReset').onclick=()=>{
    for(const id of ['costFind','costPurpose','costGenre','costBudget','costArea'])$(id).value='';
    $('costBasis').value='trip';shown=20;updateChoices();listing();
  };
  updateChoices(start&&(start.group||start.id));
  listing();
  return calculate;
}
function submission(state){
  const station=byId[state.station]||byId.matsu;
  $('body').innerHTML=`<p class="small">GitHubで公開されます。氏名・連絡先や個人が写る画像は入れないでください。管理者が確認してからサイトに掲載します。</p>
    <details><summary>GitHubアカウントがない場合</summary><p>下書きをコピーするかJSONで保存し、運営メンバーに直接渡せます。保存だけでは送信されません。専用の匿名受付窓口は準備中です。</p></details>
    <form id="submit">
    ${select('type','情報の種類',kinds,state.focus?(state.focus.number?'exit':'landmark'):state.trail?'walk':state.place?'shop':'route')}
    <div class="grid">${select('area','駅',Object.fromEntries(stations.map(s=>[s.name,s.name])),station.name)}
    <label>確認日<input required type="date" id="date" max="${today()}" value="${today()}"></label></div>
    <label>件名<input id="title" required maxlength="70" value="${esc(state.focus?.name||state.place?.name||state.route?.title||state.trail?.title)}"></label>
    <label>内容<small id="hint"></small><textarea id="report" required maxlength="450" rows="4"></textarea></label>
    <label>根拠（公式URL、検索条件、現地観察など）<input id="source" required maxlength="200"></label>
    <button class="primary wide">GitHubで投稿内容を確認</button>
    <button type="button" class="outline wide" id="copy">下書きをコピー</button>
    <button type="button" class="quiet wide" id="download">下書きをJSONで保存</button>
    <p role="status" id="status"></p></form>`;
  const hint=()=>$('hint').textContent=prompts[$('type').value];
  hint();$('type').onchange=hint;
  const draft=()=>{
    for(const id of ['title','report','source'])$(id).setCustomValidity($(id).value.trim()?'':'内容を入力してください');
    if(!$('submit').reportValidity())return;
    return {area:$('area').value,kind:$('type').value,title:$('title').value.trim(),
      body:$('report').value.trim(),date:$('date').value,source:$('source').value.trim()};
  };
  $('submit').oninput=e=>e.target.setCustomValidity('');
  $('submit').onsubmit=e=>{
    e.preventDefault();const data=draft();if(!data)return;
    window.open(issue(data),'_blank','noopener,noreferrer');
    $('status').textContent='GitHub側で内容を確認し、送信してください。';
  };
  $('download').onclick=()=>{
    const data=draft();if(!data)return;
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    const a=document.createElement('a');
    a.download='kyoto-campus-submission.json';
    a.href=url;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $('copy').onclick=async()=>{
    const data=draft();if(!data)return;
    const q=new URL(issue(data)).searchParams;
    const text=q.get('title')+'\n'+q.get('body');
    try{await navigator.clipboard.writeText(text);$('status').textContent='コピーしました。'}
    catch{$('status').innerHTML='<textarea readonly aria-label="下書き">'+esc(text)+'</textarea>'}
  };
}
export function dialogs(all,state,passes,refs,previewShop,timing){
  const modal=$('modal');
  // 金額は保存せず、現在の定期券条件で経路IDから再計算する。
  const routes=new Map();
  let recalculate;
  $('close').onclick=()=>modal.close();
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if((b.dataset.place&&!b.closest('#budgets,#costOpen'))||b.dataset.station)modal.close();
    const id=b.dataset.dialog;
    if(!id)return;
    $('heading').textContent={coverage:'全駅の調査状況',cost:'交通費込みの費用比較',post:'情報を投稿',crowd:'混雑を避けるには'}[id];
    $('body').oninput=null;
    if(id==='coverage'){
      $('picker').close();
      $('body').innerHTML=coverageView();
    }
    if(id==='cost')recalculate=budget(all,state,passes,routes,previewShop,timing);
    if(id==='post')submission(state);
    if(id==='crowd')$('body').innerHTML=`<p class="small">${checked} 確認 ・ 公開情報に基づく傾向。現在の混雑状況は未計測です。</p>
      ${guidance.map(([name,note,k])=>'<article class="rule"><h3>'+name+'</h3>'+note+refs([k])+'</article>').join('')}
      <h3>現地観測</h3>${observations.map(o=>'<p>'+esc([o.date,o.time,byId[o.station].name,o.target,o.note].join(' '))+'</p>').join('')||
        '<p>承認済みの観測はまだありません。阪急・京阪や個別店舗の情報も募集中です。</p>'}`;
    modal.showModal();modal.scrollTop=0;
  });
  return ()=>{if(modal.open&&$('budgets'))recalculate?.()};
}
