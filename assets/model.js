import {routes} from '../data/routes.js';
export const money = n=>n==null?'未確認':n.toLocaleString('ja-JP')+'円';
export const today = ()=> new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
export function measure(r,passes={}) {
  const wait = r.mode==='rail'?4+4*r.transfer:r.mode==='bus'?15:0;
  const inside = r.mode==='rail'?4+4*r.transfer:r.mode==='bike'?3:0;
  const minutes=r.ride+wait+inside+r.outside;
  const cost=passes[r.id]??r.fare;
  return {...r,wait,inside,minutes,cost,round:2*cost+(r.parking||0)};
}
export function options(end,passes={},filter={}) {
  const rows=routes.filter(r=>r.end===end).map(r=>measure(r,passes));
  const base=rows.find(r=>r.base);
  const all=rows.map(r=>({...r,save:base.cost-r.cost,extra:r.minutes-base.minutes,
    savedRound:base.round-r.round,
    optimal:!rows.some(o=>o.minutes<=r.minutes && o.round<=r.round &&
      (o.minutes<r.minutes || o.round<r.round))}));
  const score=r=>({
    cheap:r.round,fast:r.minutes,balance:r.round/2+10*r.minutes,
    crowd:({foot:0,bike:0,rail:1+r.transfer,bus:3})[r.mode]
  })[filter.order||'balance'];
  return all.filter(r=>(!filter.walk||r.outside<=+filter.walk)&&(!filter.extra||r.extra<=+filter.extra)
    &&(!filter.pareto||r.optimal)).sort((a,b)=>score(a)-score(b)||a.minutes-b.minutes||a.round-b.round);
}
export function expired(p,date=today()) {return !!p.validUntil && date>p.validUntil}
export function total(p,route,kind='price',extra=0,date=today()){
  if(!route||expired(p,date)||p[kind]==null||p.surcharge==null||!Number.isInteger(extra)||extra<0) return null;
  return route.round+p[kind]+p.surcharge+extra;
}
export function score(p) {
  if(expired(p)||p.price==null||!p.regular)return null;
  return Math.round(50*Math.max(0,1-p.price/p.regular)+(p.access.includes('直結')?30:
    p.walk==null?0:Math.max(0,30-3*p.walk))+20);
}
