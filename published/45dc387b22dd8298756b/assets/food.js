import {today,unavailable,money,total,fareChoices} from '../../../published/55df67707fc5acc8d34a/assets/model.js';
import {byId} from '../../../published/78d1eae0119a286ee217/data/stations.js';
import {esc,link,select} from '../../../published/b01814da7941011e5574/assets/ui.js';

export const genres=['定食','丼','ラーメン','うどん','中華','弁当','軽食','学食','食べ放題','洋食'];
export const evidenceKinds={shop:'店の掲載額',sns:'店舗SNS',board:'店頭メニュー',article:'取材時の額',cooperative:'組合員の例'};
export const perks=['学割','大学限定','大盛無料','おかわり','施設優待'];
export const types=p=>p.foodType||(p.id==='ortus'?['学食']:p.chain==='saiz'?['洋食']:[]);
// 商品名での検索でも、その商品に対応する支店価格だけを使う。
export function selectMeal(p,key){
  const item=p.items?.find(x=>x.key===key);
  if(!item)return p;
  return {...p,selected:item.key,unit:item.unit,price:item.regular,regular:item.regular,surcharge:item.surcharge};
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
  if(p.evidence)return {kind:'conditional',label:evidenceKinds[p.evidence.kind],value:money(p.evidence.amount)};
  const selected=p.items?.find(i=>i.key===p.selected);
  if(selected?.regular===null&&selected.student!=null)
    return {kind:'conditional',label:'学割・条件要確認',value:money(selected.student)};
  const verified=mealPrice(p);
  if(verified!=null)return {kind:'verified',label:'支店確認済み',value:money(verified)};
  if(p.reference)return {kind:'reference',label:'チェーン共通参考',value:money(p.reference.amount)+(p.reference.minimum?'〜':'')};
  if(p.historical)return {kind:'past',label:'過去の掲載',value:money(p.historical.amount)};
  return {kind:'unknown',label:'価格未確認',value:''};
}
export function priceLabel(p){
  const {kind,label,value}=priceInfo(p);
  return `<span class="mealPrice ${kind}"><small>${label}</small>${value}</span>`;
}
export function mealDetail(p){
  const label=priceLabel(p);
  const here=p.area==='matsu',sum=here?total(p,fareChoices(p.area)[0]):null;
  return '<p class="between">'+esc(p.unit)+label+'</p>'+
    (here?'<p class="tip">松ヶ崎から徒歩往復 0円　合計 '+money(sum)+
      (sum==null?'（一食価格を確認後に計算）':'（追加料金なし）')+'</p>':'')+
    (p.evidence?'<p>一般の一食価格は未確認。予算・合計の対象外です。</p>':'')+
    (p.items?'<h3>支店のメニュー（税込）</h3>'+p.items.map(i=>
      '<p>'+esc(i.unit)+'　'+(i.regular==null?'':money(i.regular))+
      (i.student!=null?' 学生 '+money(i.student)+'<small>'+esc(i.eligibility)+' 予算・合計の対象外</small>':'')+
      (i.upgrade?'<small>'+esc(i.upgrade)+'</small>':'')+'</p>').join(''):'');
}
export function benefits(p,date=today()){
  const [start,end]=p.benefitPeriod||[];
  // Only the distribution window is known. Don't infer an expiry for existing cards.
  const [from,until]=p.distribution||[];
  return start&&(date<start||date>end)||from&&(date<from||date>until)?[]:p.perks||[];
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
function inBudget(price,budget){
  return price!=null&&(budget==='500to800'?price>=500&&price<=800:price<=Number(budget));
}
export function matchingMeal(p,f){
  const query=normalize(f.find||'');
  const other=p.evidence?.more?.find(([name,,genre])=>(query&&normalize(name).includes(query))||
    (genre&&f.genre===genre&&(!query||!normalize(p.unit).includes(query))));
  if(other)return {...p,unit:other[0],evidence:{...p.evidence,amount:other[1],genre:other[2],
    more:[[p.unit,p.evidence.amount,p.evidence.genre],...p.evidence.more.filter(row=>row!==other)]}};
  if(!p.items)return p;
  const matching=query?p.items.filter(i=>normalize(i.unit).includes(query)):[];
  const candidates=(matching.length?matching:p.items).filter(i=>!f.genre||!i.genre||i.genre===f.genre);
  const eligible=f.perk==='大盛無料'?candidates.filter(i=>i.upgrade):candidates;
  const pick=f.budget&&eligible.find(i=>inBudget(mealPrice(selectMeal(p,i.key)),f.budget));
  const item=pick||eligible[0]||candidates[0]||matching[0]||p.items[0];
  return selectMeal(p,item.key);
}
export function matches(place,f,station){
  const p=matchingMeal(place,f);
  const food=p.category==='食事', b=benefits(p), price=budgetPrice(p,f.includeReference);
  if(f.scope==='all'?!food:p.area!==station)return false;
  if(f.category&&p.category!==f.category)return false;
  if(f.genre&&!types(p).includes(f.genre))return false;
  const extra=p.items?.find(i=>i.key===p.selected);
  if(f.perk==='大盛無料'&&extra&&!extra.upgrade)return false;
  if(f.genre&&extra?.genre&&extra.genre!==f.genre)return false;
  if(f.genre&&f.genre!=='学食'&&p.evidence?.genre&&p.evidence.genre!==f.genre)return false;
  if(f.budget&&f.budget!=='unknown'&&p.reference&&f.genre&&p.reference.genre!==f.genre)return false;
  if(f.budget&&(!food||(f.budget==='unknown'?mealPrice(place)!=null:!inBudget(price,f.budget))))return false;
  if(f.perk==='student'?!b.some(x=>['学割','大学限定'].includes(x)):f.perk&&!b.includes(f.perk))return false;
  if(f.discount==='eligible'&&!(p.perks?b.some(x=>['学割','大学限定'].includes(x)):/学割|U25|組合員/.test(p.type)))return false;
  if(f.discount==='cheap'&&p.type!=='格安候補'&&!(mealPrice(p)!=null&&mealPrice(p)<=1000))return false;
  return normalize([p.name,byId[p.area].name,p.type,p.conditions,p.unit,extra?.upgrade,...types(p),...b].join(' ')).includes(normalize(f.find||''));
}
const options=names=>Object.fromEntries(names.map(x=>[x,x]));
export const foodFilters=f=>`<div class="grid">
  ${select('budget','一食の予算',{'':'指定なし',yen500:'500円以下',yen500to800:'500〜800円',yen800:'800円以下',yen1000:'1,000円以下',unknown:'支店価格未確認'},f.budget&&f.budget!=='unknown'?'yen'+f.budget:f.budget)}
  ${select('genre','料理ジャンル',{'':'すべて',...options(genres)},f.genre)}
  </div><label class="check"><input type="checkbox" id="includeReference" ${f.includeReference?'checked':''}>チェーン共通参考価格も含める</label>
  <small>参考額は支店未確認。総費用には含めません。最低価格・過去の価格は予算の対象外です。</small>
  ${select('perk','食事の特典',{'':'指定なし',student:'学生特典すべて',学割:'学割',大学限定:'大学限定支援',大盛無料:'大盛無料（条件付き含む）',おかわり:'ご飯のおかわり無料',施設優待:'施設利用優待'},f.perk)}
  <small>税込の一食例で検索。交通費・条件付き学割は除きます。特典の対象商品は詳細で確認してください。</small>`;
export function foodNotes(p,date=today()){
  const ref=p.reference,old=p.historical;
  const period=p.benefitPeriod||p.distribution;
  const links=[];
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
