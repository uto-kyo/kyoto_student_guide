import {coverageView} from '../../../published/7f5d0626ce6bf013a26f/assets/coverage.js';
import {accessSummary,comparisonNote,hasFareAnchor} from '../../../published/76f375d1203c283d55ef/assets/food-transit.js';
import {stations,byId,checked} from '../../../published/9ddb18841d8e603126a3/data/stations.js';
import {guidance,observations} from '../../../published/971aa9e5b4078df1cae8/data/observations.js';
import {terms} from '../../../published/f672dc09f902210e85fb/data/prices.js';
import {kinds,prompts,issue} from '../../../published/765a242307cb59d6a0f1/data/submission.js';
import {$,select,esc} from '../../../published/b01814da7941011e5574/assets/ui.js';
import {priceInfo,selectMeal,qualify,qualifications,mealControls,readPlan} from '../../../published/7e7bac998fb73c5c2567/assets/food.js';
import {today,fareChoices,total,unavailable,useTime,money} from '../../../published/a9d1a0a613364f2c21fe/assets/model.js';

// 試算から店舗に戻るときも、選択した商品・資格・日時を同時に渡す。
export function costSelection(place){
  if(place.category!=='食事'||!$('mealSettings')||$('mealSettings').hidden)return place;
  const audience=$('costAudience').value;
  const plan={...readPlan('costMeal'),audience};
  return selectMeal({...qualify(place,audience),plan},$('mealItem')?.value,audience);
}
function budget(all,state,passes,routes){
  const plan=state.place?.plan||($('spots')?{...readPlan('meal'),audience:$('audience').value}:{});
  const eligible=all.filter(p=>p.category!=='駐輪場'&&hasFareAnchor(p));
  const start=eligible.find(p=>p.id===state.place?.id)||eligible.find(p=>p.group==='jankara');
  $('body').innerHTML=`<p>1人分の利用料金と松ヶ崎からの往復費用を足します。定期券の入力額を適用します。</p>
    ${select('costArea','駅で絞り込む',{'':'全駅',...Object.fromEntries(stations.filter(s=>eligible.some(p=>p.area===s.id)).map(s=>[s.id,s.name]))})}
    <div id="costChoices"></div>
    <div id="mealSettings">${select('costAudience','食事の利用資格',qualifications,plan.audience||state.place?.applied)}
    ${mealControls('costMeal',plan)}</div>
    <div id="terms"></div><label>自分で追加する料金（1人・円）<input id="extraFee" type="number" min="0" step="1" value="0"></label>
    <div id="budgets"></div><small>店舗価格・必須料金・交通費がそろわない場合や期限切れの記録は合計しません。期間限定の掲載例は対象日だけ有効です。</small>`;
  let ps;
  const fares=new Map();
  const regularChoices=new Map();
  function updateChoices(initial){
    const area=$('costArea').value;
    const choices=eligible.filter(p=>!area||p.area===area);
    const groups=Object.fromEntries(Object.keys(terms).filter(g=>choices.some(p=>p.group===g))
      .map(g=>{const rows=eligible.filter(p=>p.group===g);return [g,rows[0].name.split(' ')[0]+' '+rows.length+'店舗']}));
    $('costChoices').innerHTML=select('target','チェーン・施設',{...groups,...Object.fromEntries(choices.filter(p=>!p.group).map(p=>[p.id,p.name]))},initial);
    populate();
  }
  function populate(){
    const key=$('target').value,t=terms[key];
    const audience=$('costAudience').value;
    ps=eligible.filter(p=>p.group===key||p.id===key).map(p=>qualify(p,audience));
    $('terms').innerHTML=t?`<p class="tip">${[t.product,t.day,t.slot,t.duration,t.party,t.period].join(' ・ ')}</p>${select('kind','料金区分',t.kinds)}`:
      '<p class="tip">'+(ps[0].items?'':ps[0].unit+' ・ ')+ps[0].conditions+'</p>';
    const first=ps[0];
    if(first.closure){
      const {from,through}=first.closure;
      $('terms').insertAdjacentHTML('beforeend','<small>'+esc(from)+'〜'+esc(through)+' 休業。休業中は通常の昼食代を合計しません。</small>');
    }
    $('mealSettings').hidden=first.category!=='食事';
    if(first.items){
      const available=first.items.filter(item=>ps.every(p=>p.items?.some(i=>i.key===item.key&&
        (i.unconfirmed||i.regular!=null||audience==='student'&&i.student!=null&&i.eligibility))));
      const previous=(audience!=='student'||!first.items.some(i=>i.student!=null))&&regularChoices.get(key)||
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
      const choices=fareChoices(p.area,passes);
      fares.set(p.id,choices);
      const saved=p.category==='食事'&&choices.find(r=>r.id===routes.get(p.id));
      return `<article class="rule"><h3>${p.name}</h3>
        ${p.category==='食事'?'<small>'+esc(accessSummary(p)||p.access)+'</small><small>'+esc(comparisonNote(p))+'</small>':''}
        ${select('via-'+p.id,'往復交通費',Object.fromEntries(choices.map(r=>[r.id,r.title+' ｜ '+money(r.round)])),(saved||choices.find(r=>r.base))?.id)}
        <div id="result-${p.id}"></div>
        <button class="quiet" data-place="${p.id}">施設の条件・出典を見る</button></article>`;
    }).join('');
    calculate();
  }
  function calculate(){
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
      const sum=total(p,r,kind,extra,at);
      const {kind:origin,label,value}=priceInfo(p);
      if(origin==='outside'){
        $('result-'+p.id).innerHTML='<small>'+esc(label)+'</small><b class="money">合計　対象外</b>';
        continue;
      }
      const priced=origin==='verified'||origin==='qualified';
      const note=p.category!=='食事'?'':priced?'<small>'+label+' ・ '+esc(p.unit)+'</small>':
        selected?.regular===null&&selected.student!=null?'<small>学生限定です。対象の場合のみ「学割を試算」を選択してください。</small>':
        '<small>'+label+' '+value+'　支店の一食価格が未確認のため合計しません。</small>';
      if(p.category==='食事'&&!priced){
        $('result-'+p.id).innerHTML=note+'<small>往復 '+money(r?.round)+'</small><b class="money">合計　未確認</b>';
        continue;
      }
      $('result-'+p.id).innerHTML=note+`<small>${reason?reason+' ・ 料金を適用できません':'利用 '+money(p[kind])+' ＋ 往復 '+money(r?.round)+' ＋ 必須 '+money(p.surcharge)+' ＋ 追加 '+money(Number.isInteger(extra)&&extra>=0?extra:null)}</small>
        <b class="money">合計　${reason?'対象外':money(sum)}</b>`;
    }
  }
  $('body').oninput=e=>e.target.id==='costArea'?updateChoices():['target','costAudience'].includes(e.target.id)?populate():calculate();
  updateChoices(start.group||start.id);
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
export function dialogs(all,state,passes,refs){
  const modal=$('modal');
  // 金額は保存せず、現在の定期券条件で経路IDから再計算する。
  const routes=new Map();
  let recalculate;
  $('close').onclick=()=>modal.close();
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.place||b.dataset.station)modal.close();
    const id=b.dataset.dialog;
    if(!id)return;
    $('heading').textContent={coverage:'全駅の調査状況',cost:'交通費込みの費用比較',post:'情報を投稿',crowd:'混雑を避けるには'}[id];
    $('body').oninput=null;
    if(id==='coverage'){
      $('picker').close();
      $('body').innerHTML=coverageView();
    }
    if(id==='cost')recalculate=budget(all,state,passes,routes);
    if(id==='post')submission(state);
    if(id==='crowd')$('body').innerHTML=`<p class="small">${checked} 確認 ・ 公開情報に基づく傾向。現在の混雑状況は未計測です。</p>
      ${guidance.map(([name,note,k])=>'<article class="rule"><h3>'+name+'</h3>'+note+refs([k])+'</article>').join('')}
      <h3>現地観測</h3>${observations.map(o=>'<p>'+esc([o.date,o.time,byId[o.station].name,o.target,o.note].join(' '))+'</p>').join('')||
        '<p>承認済みの観測はまだありません。阪急・京阪や個別店舗の情報も募集中です。</p>'}`;
    modal.showModal();modal.scrollTop=0;
  });
  return ()=>{if(modal.open&&$('budgets'))recalculate?.()};
}
