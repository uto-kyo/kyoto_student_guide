import {today,unavailable,money} from './model.js';
import {byId} from '../data/stations.js';
import {esc,link,select} from './ui.js';

export const genres=['定食','丼','ラーメン','うどん','弁当','軽食','学食','食べ放題','洋食'];
export const perks=['学割','大学限定','大盛無料','おかわり','施設優待'];
export const types=p=>p.foodType||(p.id==='ortus'?['学食']:p.chain==='saiz'?['洋食']:[]);
export function mealPrice(p){
  return p.meal&&p.price!=null&&p.surcharge!=null&&!unavailable(p)?p.price+p.surcharge:null;
}
export function benefits(p,date=today()){
  const [start,end]=p.benefitPeriod||[];
  // Only the distribution window is known. Don't infer an expiry for existing cards.
  const [from,until]=p.distribution||[];
  return start&&(date<start||date>end)||from&&(date<from||date>until)?[]:p.perks||[];
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
export function matches(p,f,station){
  const food=p.category==='食事', b=benefits(p), price=mealPrice(p);
  if(f.scope==='all'?!food:p.area!==station)return false;
  if(f.category&&p.category!==f.category)return false;
  if(f.genre&&!types(p).includes(f.genre))return false;
  if(f.budget&&(!food||(f.budget==='unknown'?price!=null:price==null||price>Number(f.budget))))return false;
  if(f.perk==='student'?!b.some(x=>['学割','大学限定'].includes(x)):f.perk&&!b.includes(f.perk))return false;
  if(f.discount==='eligible'&&!(p.perks?b.some(x=>['学割','大学限定'].includes(x)):/学割|U25|組合員/.test(p.type)))return false;
  if(f.discount==='cheap'&&p.type!=='格安候補'&&!(price!=null&&price<=1000))return false;
  return normalize([p.name,byId[p.area].name,p.type,p.conditions,p.unit,...types(p),...b].join(' ')).includes(normalize(f.find||''));
}
const options=names=>Object.fromEntries(names.map(x=>[x,x]));
export const foodFilters=f=>`<div class="grid">
  ${select('budget','一食の予算',{'':'指定なし',yen500:'500円以下',yen800:'800円以下',yen1000:'1,000円以下',unknown:'一食価格未確認'},f.budget&&f.budget!=='unknown'?'yen'+f.budget:f.budget)}
  ${select('genre','料理ジャンル',{'':'すべて',...options(genres)},f.genre)}
  </div>${select('perk','食事の特典',{'':'指定なし',student:'学生特典すべて',学割:'学割',大学限定:'大学限定支援',大盛無料:'大盛無料（条件付き含む）',おかわり:'ご飯のおかわり無料',施設優待:'施設利用優待'},f.perk)}
  <small>税込の一食例で検索。交通費・参考額・条件付き学割は含みません。特典は別商品が対象の場合があります。</small>`;
export function foodNotes(p,date=today()){
  const ref=p.reference,old=p.historical;
  const period=p.benefitPeriod||p.distribution;
  const links=[];
  if(p.priceSource&&p.priceSource!==p.source)links.push(link(p.priceSource,'支店メニュー'));
  if(p.benefitSource&&p.benefitSource!==p.source&&p.benefitSource!==ref?.source)links.push(link(p.benefitSource,'特典の条件'));
  if(ref)links.push(link(ref.source,'チェーン共通メニュー'));
  if(old)links.push(link(old.source,'過去の掲載'));
  if(p.osmId)links.push(link('https://www.openstreetmap.org/'+(p.osmId[0]==='w'?'way/':'node/')+p.osmId.slice(1),
    (p.osmId[0]==='w'?'建物':'店舗')+'の代表点（OSM）'));
  return (period?'<p>'+ (p.distribution?'カード配布':'支援期間')+'　'+period.join(' 〜 ')+
    (date>period[1]?'（終了）':date<period[0]?'（開始前）':'')+(p.distribution?'。カードの利用期限は未確認。':'')+'</p>':'')+
    (ref?'<p>チェーン共通参考　'+money(ref.amount)+'（支店未確認）</p>':'')+
    (old?'<p>過去の掲載　'+money(old.amount)+'（'+old.asOf+'・現価格未確認）</p>':'')+
    (p.osmId?'<small>位置照合 '+esc(p.located)+' ・ 入口の位置は未確認</small>':'')+
    '<div class="refs">'+links.join('')+'</div>';
}
