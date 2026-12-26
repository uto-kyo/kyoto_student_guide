import {today,unavailable,money,total,fareChoices} from '../../../published/97e43f9d4db1a8e8b0a3/assets/model.js';
import {byId} from '../../../published/78d1eae0119a286ee217/data/stations.js';
import {esc,link,select} from '../../../published/b01814da7941011e5574/assets/ui.js';

export const genres=['定食','丼','ラーメン','うどん','中華','弁当','軽食','学食','食べ放題','洋食','パン','惣菜'];
export const qualifications={'':'通常価格のみ',student:'学割を試算（条件要確認）',kyotoCoop:'京都大学生協の組合員（証明あり）'};
const week='日月火水木金土';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function serviceLabel(item){
  return item?.service?.map(w=>(w.days.length===7?'営業日':w.days.map(d=>week[d]).join(''))+' '+clock(w.opens)+'〜'+clock(w.closes)).join('／')||'';
}
export function mealControls(prefix,f={}){
  const days={'':'指定なし'};
  for(const d of [1,2,3,4,5,6,0])days['d'+d]=week[d]+'曜日';
  return `<div class="grid">${select(prefix+'Day','利用曜日',days,'d'+f.mealDay)}
    <label>予定時刻（日本時間）<input type="time" id="${prefix}Time" value="${esc(f.mealTime)}"></label></div>
    ${select(prefix+'Affiliation','京大食堂の施設利用',{'':'所属未指定',kyoto:'京都大学関係者',visitor:'他大学生・学外の方'},f.affiliation)}
    <small>時刻が空欄なら時間限定の価格も表示。終了時刻は対象外。祝日・臨時休業は要確認。京大生協の加入と大学への所属は別です。</small>`;
}
export function readPlan(prefix){
  const value=k=>document.getElementById(prefix+k).value;
  return {mealDay:value('Day').slice(1),mealTime:value('Time'),affiliation:value('Affiliation')};
}
// Always start from the unfiltered catalogue. Never promote other types of evidence.
export function qualify(p,audience){
  if(audience==='kyotoCoop'&&p.audience===audience&&p.evidence?.kind==='cooperative'){
    const {evidence,...base}=p;
    const items=[[p.unit,evidence.amount,evidence.genre],...evidence.more].map(([unit,regular,genre],i)=>
      ({unit,regular,genre,key:'coop-'+i,surcharge:0}));
    return {...base,items,meal:true,applied:audience,priceSource:evidence.source};
  }
  return p;
}
export const evidenceKinds={shop:'店の掲載額',sns:'店舗SNS',board:'店頭メニュー',article:'取材時の額',cooperative:'組合員の例'};
export const perks=['学割','大学限定','大盛無料','おかわり','施設優待'];
export const types=p=>p.foodType||(p.id==='ortus'?['学食']:p.chain==='saiz'?['洋食']:[]);
// 商品名での検索でも、その商品に対応する支店価格だけを使う。
export function selectMeal(p,key,audience){
  const item=p.items?.find(x=>x.key===key);
  if(!item)return p;
  const student=audience==='student'&&item.student!=null&&item.eligibility;
  return {...p,selected:item.key,unit:item.unit,price:student?item.student:item.regular,regular:item.regular,
    applied:student?'student':p.applied==='kyotoCoop'?'kyotoCoop':undefined,surcharge:item.surcharge};
}
export function mealPrice(p){
  return p.meal?total(p,{round:0}):null;
}
export function budgetPrice(p,includeReference=false){
  if(p.evidence)return null;
  const verified=mealPrice(p);
  if(verified!=null)return verified;
  const ref=p.reference;
  return includeReference&&ref&&!ref.minimum&&!p.historical&&!unavailable(p)?ref.amount:null;
}
export function priceInfo(p){
  if(p.category==='食事'&&unavailable(p))return {kind:'outside',label:unavailable(p),value:''};
  if(p.applied)return {kind:'qualified',label:p.applied==='student'?'学割・条件付き試算':'京大生協・組合員例',value:money(mealPrice(p))};
  if(p.evidence)return {kind:'conditional',label:evidenceKinds[p.evidence.kind],value:money(p.evidence.amount)};
  const selected=p.items?.find(i=>i.key===p.selected);
  if(selected?.regular===null&&selected.student!=null)
    return {kind:'conditional',label:'学割・条件要確認',value:money(selected.student)};
  const verified=mealPrice(p);
  if(verified!=null){
    const hours=serviceLabel(selected||p.items?.[0]);
    return {kind:'verified',label:'支店確認済み'+(hours?' ・ 時間限定 '+hours:''),value:money(verified)};
  }
  if(p.reference)return {kind:'reference',label:'チェーン共通参考',value:money(p.reference.amount)+(p.reference.minimum?'〜':'')};
  if(p.historical)return {kind:'past',label:'過去の掲載',value:money(p.historical.amount)};
  return {kind:'unknown',label:'価格未確認',value:''};
}
export function priceLabel(p){
  const {kind,label,value}=priceInfo(p);
  const caption=label.startsWith('支店確認済み ・ 時間限定')?'支店確認済み<br>時間限定':esc(label);
  return `<span class="mealPrice ${kind}"><small>${caption}</small>${value}</span>`;
}
export function mealDetail(p){
  const label=priceLabel(p);
  const here=p.area==='matsu',sum=here?total(p,fareChoices(p.area)[0]):null;
  return '<p class="between">'+esc(p.unit)+label+'</p>'+
    (here?'<p class="tip">松ヶ崎から徒歩往復 0円　合計 '+money(sum)+
      (sum==null?'（一食価格を確認後に計算）':'（追加料金なし）')+'</p>':'')+
    (p.evidence?'<p>一般の一食価格は未確認。予算・合計の対象外です。</p>':'')+
    (p.items?(p.applied==='kyotoCoop'?'<h3>組合員向け掲載例</h3>':'<h3>支店のメニュー（税込）</h3>')+p.items.map(i=>
      '<p>'+esc(i.unit)+'　'+(i.unconfirmed?'価格未確認':i.regular==null?'':money(i.regular))+
      (i.service?'<small>時間限定 '+serviceLabel(i)+'</small>':'')+
      (i.student!=null?' 学生 '+money(i.student)+'<small>'+esc(i.eligibility)+' 条件付き試算のみ</small>':'')+
      (i.upgrade?'<small>'+esc(i.upgrade)+'</small>':'')+'</p>').join(''):'');
}
export function benefits(p,date=today()){
  const [start,end]=p.benefitPeriod||[];
  // Only the distribution window is known. Don't infer an expiry for existing cards.
  const [from,until]=p.distribution||[];
  const active=p.perks||[];
  if(start&&(date<start||date>end))return [];
  return from&&(date<from||date>until)?active.filter(k=>k!=='学割'):active;
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
function inBudget(price,budget){
  return price!=null&&(budget==='500to800'?price>=500&&price<=800:price<=Number(budget));
}
export function matchingMeal(p,f){
  if(p.category==='食事')p={...qualify(p,f.audience),plan:{mealDay:f.mealDay,mealTime:f.mealTime,affiliation:f.affiliation,audience:f.audience}};
  const query=normalize(f.find||'');
  const other=p.evidence?.more?.find(([name,,genre])=>(query&&normalize(name).includes(query))||
    (genre&&f.genre===genre&&(!query||!normalize(p.unit).includes(query))));
  if(other)return {...p,unit:other[0],evidence:{...p.evidence,amount:other[1],genre:other[2],
    more:[[p.unit,p.evidence.amount,p.evidence.genre],...p.evidence.more.filter(row=>row!==other)]}};
  if(!p.items)return p;
  const matching=query?p.items.filter(i=>normalize(i.unit).includes(query)):[];
  const candidates=(matching.length?matching:p.items).filter(i=>!f.genre||!i.genre||i.genre===f.genre||f.genre==='学食');
  if(f.audience==='student')candidates.sort((a,b)=>Number(b.student!=null)-Number(a.student!=null));
  const eligible=f.perk==='大盛無料'?candidates.filter(i=>i.upgrade):candidates;
  const offered=eligible.filter(i=>!unavailable({...p,selected:i.key}));
  const pick=f.budget&&offered.find(i=>inBudget(mealPrice(selectMeal(p,i.key,f.audience)),f.budget));
  const item=pick||offered[0]||eligible[0]||candidates[0]||matching[0]||p.items[0];
  return selectMeal(p,item.key,f.audience);
}
export function matches(place,f,station){
  const p=matchingMeal(place,f);
  const food=p.category==='食事', b=benefits(p), price=budgetPrice(p,f.includeReference);
  if(f.scope==='all'?!food:p.area!==station)return false;
  if(f.category&&p.category!==f.category)return false;
  if(food&&f.budget&&unavailable(p))return false;
  if(f.genre&&!types(p).includes(f.genre))return false;
  const extra=p.items?.find(i=>i.key===p.selected);
  if(f.perk==='大盛無料'&&extra&&!extra.upgrade)return false;
  // 商品名の一致は matchingMeal で解決済み。未確認品に別商品の価格を使わない。
  if(f.genre&&f.genre!=='学食'&&extra?.genre&&extra.genre!==f.genre)return false;
  if(f.genre&&f.genre!=='学食'&&p.evidence?.genre&&p.evidence.genre!==f.genre)return false;
  if(f.budget&&f.budget!=='unknown'&&p.reference&&f.genre&&p.reference.genre!==f.genre)return false;
  if(f.budget==='unknown'&&!food)return false;
  if(f.budget==='unknown'&&!extra?.unconfirmed&&(mealPrice(place)!=null||mealPrice(p)!=null))return false;
  if(f.budget&&f.budget!=='unknown'&&(!food||!inBudget(price,f.budget)))return false;
  if(f.perk==='student'?!b.some(x=>['学割','大学限定'].includes(x)):f.perk&&!b.includes(f.perk))return false;
  if(f.discount==='eligible'&&!(p.perks?b.some(x=>['学割','大学限定'].includes(x)):/学割|U25|組合員/.test(p.type)))return false;
  if(f.discount==='cheap'&&p.type!=='格安候補'&&!(mealPrice(p)!=null&&mealPrice(p)<=1000))return false;
  return normalize([p.name,byId[p.area].name,p.address,p.access,p.type,p.conditions,p.unit,extra?.upgrade,...types(p),...b].join(' ')).includes(normalize(f.find||''));
}
const options=names=>Object.fromEntries(names.map(x=>[x,x]));
export const foodFilters=f=>`<div class="grid">
  ${select('budget','一食の予算',{'':'指定なし',yen500:'500円以下',yen500to800:'500〜800円',yen800:'800円以下',yen1000:'1,000円以下',unknown:'支店価格未確認'},f.budget&&f.budget!=='unknown'?'yen'+f.budget:f.budget)}
  ${select('genre','料理ジャンル',{'':'すべて',...options(genres)},f.genre)}
  </div><label class="check"><input type="checkbox" id="includeReference" ${f.includeReference?'checked':''}>チェーン共通参考価格も含める</label>
  <small>参考額は支店未確認。総費用には含めません。最低価格・過去の価格は予算の対象外です。</small>
  ${select('perk','食事の特典',{'':'指定なし',student:'学生特典すべて',学割:'学割',大学限定:'大学限定支援',大盛無料:'大盛無料（条件付き含む）',おかわり:'ご飯のおかわり無料',施設優待:'施設利用優待'},f.perk)}
  ${select('audience','食事の利用資格',qualifications,f.audience)}
  ${mealControls('meal',f)}`;
export function foodNotes(p,date=today()){
  const ref=p.reference,old=p.historical;
  const period=p.benefitPeriod||p.distribution;
  const links=[];
  if(p.accessPolicy)links.push(link(p.accessPolicy,'学外の方の利用時間'));
  const source=p.evidence;
  if(source?.source)links.push(link(source.source,evidenceKinds[source.kind]));
  if(p.priceSource&&p.priceSource!==p.source)links.push(link(p.priceSource,'支店メニュー'));
  if(p.benefitSource&&p.benefitSource!==p.source&&p.benefitSource!==ref?.source)links.push(link(p.benefitSource,'特典の条件'));
  if(ref)links.push(link(ref.source,'チェーン共通メニュー'));
  if(old)links.push(link(old.source,'過去の掲載'));
  if(p.osmId)links.push(link('https://www.openstreetmap.org/'+(p.osmId[0]==='w'?'way/':'node/')+p.osmId.slice(1),
    (p.osmId[0]==='w'?'建物':'店舗')+'の代表点（OSM）'));
  return (period?'<p>'+ (p.distribution?'カード配布':'支援期間')+'　'+period.join(' 〜 ')+
    (date>period[1]?'（終了）':date<period[0]?'（開始前）':'')+(p.distribution?'。カードの利用期限は未確認。':'')+'</p>':'')+
    (ref?'<p>支店価格は未確認です。'+(ref.minimum?'最低価格のため予算検索には使いません。':'')+'総費用には含めません。</p>':'')+
    (old?'<p>'+old.asOf+' 時点の記録。現在の価格は未確認です。予算・合計の対象外です。</p>':'')+
    (source?'<p>'+evidenceKinds[source.kind]+' ・ '+esc(source.asOf)+' '+esc(source.note||'')+'</p>'+
      (source.more||[]).map(([name,amount])=>'<p>'+esc(name)+'　'+money(amount)+'（同条件）</p>').join(''):'')+
    (p.osmId?'<small>位置照合 '+esc(p.located)+' ・ 入口の位置は未確認</small>':'')+
    '<div class="refs">'+links.join('')+'</div>';
}
