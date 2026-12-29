import {today,unavailable,money,total,fareChoices} from '../../../published/f70a0012449ca8059c95/assets/model.js';
import {esc,link,select} from '../../../published/b01814da7941011e5574/assets/ui.js';
import {accessFor,matchesAccess,foodAreaLabel} from '../../../published/49c6c7ecf67e434650f7/assets/food-transit.js';

export const genres=['定食','焼肉','寿司','丼','ラーメン','うどん','中華','カレー','弁当','軽食','学食','食べ放題','洋食','パン','惣菜','お好み焼き','そば'];
export const qualifications={'':'通常価格のみ',student:'学割を試算（条件要確認）',kyotoCoop:'京都大学生協の組合員（証明あり）'};
const week='日月火水木金土';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
export function serviceLabel(item,allDays='営業日'){
  return item?.service?.map(w=>{
    const days=w.days.length===7?allDays:w.days.map(d=>week[d]).join('');
    return (days?days+' ':'')+clock(w.opens)+'〜'+clock(w.closes);
  }).join('／')||'';
}
export function mealControls(prefix,f={}){
  const days={'':'指定なし'};
  for(const d of [1,2,3,4,5,6,0])days['d'+d]=week[d]+'曜日';
  return `<div class="grid">${select(prefix+'Day','利用曜日',days,'d'+f.mealDay)}
    <label>予定時刻（日本時間）<input type="time" id="${prefix}Time" value="${esc(f.mealTime)}"></label></div>
    <details id="${prefix}AffiliationDisclosure"${f.affiliation?' open':''}><summary>京大食堂の利用条件（任意）</summary>
    ${select(prefix+'Affiliation','京大食堂の施設利用',{'':'所属未指定',kyoto:'京都大学関係者',visitor:'他大学生・学外の方'},f.affiliation)}</details>
    <small>時刻が空欄なら時間限定の価格も表示。通常営業の表示は商品の提供を保証しません。終了時刻は対象外。祝日・臨時休業は要確認。京大生協の加入と大学への所属は別です。</small>`;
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
export const evidenceKinds={shop:'店の掲載額',sns:'店舗SNS',board:'店頭メニュー',article:'取材時の額',cooperative:'組合員の例',
  archive:'過去の掲載',conflict:'資料間で相違'};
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
  return includeReference&&ref&&!ref.minimum&&!ref.budgetExcluded&&!p.historical&&!unavailable(p)?ref.amount:null;
}
// 税抜価格・一般利用加算・セットの内訳から求めた額。価格台帳の数値はそのまま使う。
const calculations=new Map([

  ['food-matsutaro-shichiku','店内税込の計算額'],
  ['food-tsunagu-demachi','店内税込の計算額'],
  ['food-spring-fushimi-inari','店内税込の計算額'],
  ['food-machigatta-kyoto','セットの計算額'],
]);
export function calculationLabel(p){
  return p.id==='food-fucho'?p.priceCaption:calculations.get(p.id);
}
export function priceInfo(p){
  if(p.category==='食事'&&unavailable(p))return {kind:'outside',label:unavailable(p),value:''};
  if(p.applied)return {kind:'qualified',label:p.applied==='student'?'学割・条件付き試算':'京大生協・組合員例',value:money(mealPrice(p))};
  if(p.evidence)return {kind:p.evidence.kind==='archive'?'past':'conditional',label:evidenceKinds[p.evidence.kind],value:money(p.evidence.amount)};
  const selected=p.items?.find(i=>i.key===p.selected);
  if(selected?.regular===null&&selected.student!=null)
    return {kind:'conditional',label:'学割・条件要確認',value:money(selected.student)};
  const verified=mealPrice(p);
  if(verified!=null){
    const item=selected||p.items?.[0];
    const caption=calculationLabel(p)||p.priceCaption||'支店確認済み';
    if(p.opening&&!item?.service)return {kind:'verified',label:caption+' ・ 提供時刻未確認',value:money(verified)};
    if(item?.serviceUnknown)return {kind:'verified',label:caption+' ・ 提供日時未確認',value:money(verified)};
    const hours=serviceLabel(item);
    return {kind:'verified',label:caption+(hours?' ・ 時間限定 '+hours:''),value:money(verified)};
  }
  if(p.reference)return {kind:'reference',label:'チェーン共通参考',value:money(p.reference.amount)+(p.reference.minimum?'〜':'')};
  if(p.historical)return {kind:'past',label:'過去の掲載',value:money(p.historical.amount)};
  return {kind:'unknown',label:'価格未確認',value:''};
}
export function priceLabel(p){
  const {kind,label,value}=priceInfo(p);
  const caption=kind==='verified'&&label.includes(' ・ 時間限定 ')?esc(label.split(' ・ 時間限定 ')[0])+'<br>時間限定':
    esc(label).replace(' ・ 提供時刻未確認','<br>提供時刻未確認').replace(' ・ 提供日時未確認','<br>提供日時未確認');
  return `<span class="mealPrice ${kind}"><small>${caption}</small>${value}</span>`;
}
export function mealDetail(p,access=''){
  const label=priceLabel(p);
  const here=p.area==='matsu'&&accessFor(p)?.stop==='松ヶ崎駅',sum=here?total(p,fareChoices(p.area)[0]):null;
  const campus=p.facility?.affiliation==='kyoto'&&p.accessPolicy
    ?'<p class="tip">京大関係者以外は11:30〜13:00の利用をお控えください。一般の価格は未確認。 '+link(p.accessPolicy,'施設の利用案内')+'</p>':'';
  return '<p class="between">'+esc(p.unit)+label+'</p>'+campus+access+
    (here?'<p class="tip">松ヶ崎から徒歩往復 0円　'+(p.priceEstimate?'試算 ':'合計 ')+money(sum)+
      (sum==null?'（一食価格を確認後に計算）':p.priceEstimate?'':'（追加料金なし）')+'</p>':'')+
    (p.evidence&&!campus?'<p>一般の一食価格は未確認。予算・合計の対象外です。</p>':'')+
    (p.items?(p.applied==='kyotoCoop'?'<h3>組合員向け掲載例</h3>':calculationLabel(p)?'<h3>'+calculationLabel(p)+'</h3>':p.priceEstimate?'<h3>食事代の目安</h3>':p.pricingPolicy?'<h3>通常メニュー（税込）</h3>':'<h3>支店のメニュー（税込）</h3>')+p.items.map(i=>
      '<p>'+esc(i.unit)+'　'+(i.unconfirmed?'価格未確認':i.regular==null?'':money(i.regular))+
      (i.service?'<small>時間限定 '+serviceLabel(i)+'</small>':'')+
      (i.serviceUnknown?'<small>提供曜日・時間未確認</small>':'')+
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
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/é/g,'e').replace(/\s/g,'');
const kyotoAlias=/^(?:京大|京都大|京都大学)$/;
const kyotoNamed=/^(?:京大|京都大学|京都大)(?=生協|食堂|カフェ|\s|$)/;
export function facilityNameRank(p,query){
  const q=normalize(query||'');
  if(!q || /^\d/.test(q))return 0;
  const name=normalize(p.name);
  if(name===q || (kyotoAlias.test(q)&&kyotoNamed.test(p.name)))return 3;
  if(name.startsWith(q))return 2;
  if(kyotoAlias.test(q))return 0;
  return name.includes(q)?1:0;
}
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
  // 「カルビ定食」を「中落ちカルビ定食」の価格で判定しない。
  const matching=query?p.items.filter(i=>normalize(i.unit).includes(query)):[];
  matching.sort((a,b)=>Number(normalize(b.unit)===query)-Number(normalize(a.unit)===query));
  const candidates=(matching.length?matching:p.items).filter(i=>!f.genre||!i.genre||i.genre===f.genre||f.genre==='学食');
  if(f.audience==='student')candidates.sort((a,b)=>Number(b.student!=null)-Number(a.student!=null));
  const eligible=f.perk==='大盛無料'?candidates.filter(i=>i.upgrade):candidates;
  // 営業時間だけでは商品の提供日時は分からない。候補を絞ってから同じ商品の予算を比較。
  const offered=eligible.filter(i=>!unavailable({...p,selected:i.key})&&
    (!f.timedOnly||(i.service?.length&&mealPrice(selectMeal(p,i.key,f.audience))!=null)));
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
  if(f.timedOnly&&(!food||!extra?.service?.length||mealPrice(p)==null))return false;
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
  if(food&&/^\d{1,3}$/.test(normalize(f.find||'')))return normalize(p.name).match(/\d+/g)?.includes(normalize(f.find))||matchesAccess(p,f.find);
  if(food&&/^(?:京都市交通局)?(?:京都市バス|市バス|京都バス)高野$/.test(normalize(f.find||'')))return matchesAccess(p,f.find);
  if(kyotoAlias.test(normalize(f.find||''))&&kyotoNamed.test(p.name))return true;
  return normalize([p.name,foodAreaLabel(p.area),p.address,p.access,p.type,p.conditions,p.unit,extra?.upgrade,...types(p),...b].join(' ')).includes(normalize(f.find||''))||
    (food&&matchesAccess(p,f.find));
}
const options=names=>Object.fromEntries(names.map(x=>[x,x]));
export const foodFilters=f=>`<div class="grid">
  ${select('budget','一食の予算',{'':'指定なし',yen500:'500円以下',yen700:'700円以下',yen500to800:'500〜800円',yen800:'800円以下',yen1000:'1,000円以下',unknown:'支店価格未確認'},f.budget&&f.budget!=='unknown'?'yen'+f.budget:f.budget)}
  ${select('genre','料理ジャンル',{'':'すべて',...options(genres)},f.genre)}
  </div><label class="check"><input type="checkbox" id="includeReference" ${f.includeReference?'checked':''}>チェーン共通参考価格も含める</label>
  <small>参考額は支店未確認。総費用には含めません。最低価格・過去の価格は予算の対象外です。</small>
  ${select('perk','食事の特典',{'':'指定なし',student:'学生特典すべて',学割:'学割',大学限定:'大学限定支援',大盛無料:'大盛無料（条件付き含む）',おかわり:'ご飯のおかわり無料',施設優待:'施設利用優待'},f.perk)}
  ${select('audience','食事の利用資格',qualifications,f.audience)}
  ${mealControls('meal',f)}
  <label class="check"><input type="checkbox" id="timedOnly" ${f.timedOnly?'checked':''}>提供時間と価格がわかる食事だけ</label>
  <small>指定した曜日・時刻に注文できる商品に絞ります。提供時間の記載がない商品や共通参考額は除きます。</small>`;
export function foodNotes(p,date=today()){
  const ref=p.reference,old=p.historical;
  const period=p.benefitPeriod||p.distribution;
  const links=[];
  if(p.accessPolicy)links.push(link(p.accessPolicy,'学外の方の利用時間'));
  if(p.facilitySource)links.push(link(p.facilitySource,'施設の利用対象者'));
  if(p.closure)links.push(link(p.closure.source,(p.closure.label||'大学の営業案内')+'（'+p.closure.from+(p.closure.through?'〜'+p.closure.through+' 休業':p.closure.asOfOnly?'確認・再開は要確認':'以降、再開日未発表')+'）'));
  const source=p.evidence;
  if(source?.source)links.push(link(source.source,source.alternate?'店舗掲載額':evidenceKinds[source.kind]));
  if(source?.alternate)links.push(link(source.alternate,'別の掲載額'));
  if(p.positionSource)links.push(link(p.positionSource,'位置の出典'));
  const pause=p.items?.find(i=>i.serviceException)?.serviceException;
  if(pause?.source&&pause.source!==p.priceSource)links.push(link(pause.source,'提供休止の公式案内'));
  if(p.menuRecord)links.push(link(p.menuRecord.source,'併記メニュー更新日 '+p.menuRecord.asOf));
  if(p.priceSource&&p.priceSource!==p.source)links.push(link(p.priceSource,p.priceEstimate?'価格の出典':p.pricingPolicy?'公式メニュー':'支店メニュー'));
  if(p.pricingPolicy)links.push(link(p.pricingPolicy,'全国統一の根拠'),link(p.exceptions,'価格・取扱いの例外店'));
  if(p.eatInSource)links.push(link(p.eatInSource,'店内利用の条件'));
  if(p.benefitSource&&p.benefitSource!==p.source&&p.benefitSource!==ref?.source)links.push(link(p.benefitSource,'特典の条件'));
  if(ref)links.push(link(ref.source,'チェーン共通メニュー'));
  if(old)links.push(link(old.source,'過去の掲載'));
  if(p.osmId)links.push(link('https://www.openstreetmap.org/'+(p.osmId[0]==='w'?'way/':'node/')+p.osmId.slice(1),
    (p.osmId[0]==='w'?'建物':'店舗')+'の代表点（OSM）'));
  return (period?'<p>'+ (p.distribution?'カード配布':'支援期間')+'　'+period.join(' 〜 ')+
    (date>period[1]?'（終了）':date<period[0]?'（開始前）':'')+(p.distribution?'。カードの利用期限は未確認。':'')+'</p>':'')+
    (ref?'<p>支店価格は未確認です。'+(ref.minimum?'最低価格のため予算検索には使いません。':'')+'総費用には含めません。</p>':'')+
    (old?'<p>'+old.asOf+' 時点の記録。現在の価格は未確認です。予算・合計の対象外です。</p>':'')+
    (source?'<p>'+evidenceKinds[source.kind]+' ・ '+(['archive','conflict'].includes(source.kind)?'資料更新日 ':'')+esc(source.asOf)+' '+esc(source.note||'')+'</p>'+
      (source.more||[]).map(([name,amount])=>'<p>'+esc(name)+'　'+money(amount)+'（同条件）</p>').join(''):'')+
    (p.osmId?'<small>位置照合 '+esc(p.located)+' ・ 入口の位置は未確認</small>':'')+
    (p.positionSource?'<small>概略位置 ・ '+esc(p.position)+'（'+esc(p.located)+' 照合）。建物の輪郭・入口は未確認です。</small>':'')+
    '<div class="refs">'+links.join('')+'</div>';
}
