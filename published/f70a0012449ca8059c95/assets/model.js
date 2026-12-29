import {footpaths} from '../../../published/8bf5341c7d04b92a4ab0/data/footpaths.js';
import {routes} from '../../../published/6d25ff86ef676d5ff8b6/data/routes.js';
export const money = n=>n==null?'未確認':n.toLocaleString('ja-JP')+'円';
export const today = ()=> new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
import {schedule} from '../../../published/8bedd2a5d1020add93b0/data/schedule.js';
export function departure(mode,day,ready){
  const table=schedule[mode]?.[mode.startsWith('rail')?Math.min(1,day):day];
  if(!table)return null;
  for(let h=Math.floor(ready/60);h<=21;h++){
    const minute=table[h]?.find(m=>60*h+m>=ready);
    if(minute!=null)return h*60+minute;
  }
  return null;
}
export function measure(r,passes={},filter={}) {
  if(r.id==='kawara-shijo'&&filter.surface){
    const {meters}=footpaths.find(f=>f.id==='east');
    r={...r,title:'四条2番から地上を歩く',meters,outside:Math.ceil(meters/75),
      refs:r.refs.filter(id=>id!=='walk'),note:'四条通南側のOSM歩道をたどる別案。地下道の時間は含みません。'};
  }
  const rail=r.mode==='rail',bus=r.mode==='bus',railFirst=rail||r.boardingMode==='rail';
  const speed=+filter.speed||0;
  const scale=m=>speed?Math.ceil(m*75/speed):m;
  const outside=speed&&r.meters?Math.ceil(r.meters/speed):
    bus&&!railFirst?scale(4)+scale(r.outside-4):scale(r.outside);
  const signal=r.meters&&(r.id!=='kawara-shijo'||filter.surface)?+filter.signal||0:0;
  const access=railFirst?2:bus?scale(4):0;
  const change=rail?4*r.transfer:0;
  const inside=railFirst?4+change:r.mode==='bike'?3:0;
  const ready=+filter.time+access;
  const depart=filter.time&&(rail||bus)?departure(r.scheduleKey||r.mode,+filter.day||0,ready):null;
  const wait=depart!=null?depart-ready:railFirst?4:bus?15:0;
  const connection=railFirst?r.transfer*(filter.connection==null?(r.connectionDefault??4):+filter.connection):0;
  const minutes=r.ride+wait+inside+outside+connection+signal;
  const cost=passes[r.id]??r.fare;
  return {...r,wait:wait+connection,initialWait:wait,inside,minutes,cost,connection,signal,depart,outside,change,round:2*cost+(r.parking||0)};
}
export function options(end,passes={},filter={}) {
  const rows=routes.filter(r=>r.end===end).map(r=>measure(r,passes,filter));
  const base=rows.find(r=>r.base);
  const all=rows.map(r=>({...r,save:base.cost-r.cost,extra:r.minutes-base.minutes,
    savedRound:base.round-r.round,
    optimal:!rows.some(o=>o.minutes<=r.minutes && o.round<=r.round &&
      (o.minutes<r.minutes || o.round<r.round))}));
  const score=r=>({
    cheap:r.round,fast:r.minutes,balance:r.round/2+10*r.minutes,
    // No comparable observations yet. Unknown crowding is never evidence of a quiet trip.
    crowd:r.round/2+10*r.minutes
  })[filter.order||'balance'];
  return all.filter(r=>(!filter.walk||r.outside<=+filter.walk)&&(!filter.extra||r.extra<=+filter.extra)
    &&(!filter.pareto||r.optimal)).sort((a,b)=>score(a)-score(b)||a.minutes-b.minutes||a.round-b.round);
}
export function routeModeName(r){
  if(r.modeLabel)return r.modeLabel;
  if(r.mode==='bus')return r.scheduleKey==='busNorth8'?'市バス北8号':r.refs.includes('eidenFare')||r.refs.includes('eidenNorthFare')?'市バス4号＋叡山電鉄':'市バス4号';
  if(r.mode==='foot')return '松ヶ崎';
  if(r.mode==='bike')return '自転車';
  return r.refs.includes('hk')||r.refs.includes('sai')?'地下鉄＋阪急':'地下鉄';
}
export function crowdNote(r,f={}){
  const rush=(+f.time>=420&&+f.time<540||+f.time>=1020&&+f.time<1140)&&!(+f.day);
  if(r.mode==='bus'&&(rush||f.season==='busy'))return {status:'注意情報あり',note:'市バスは通勤通学・春秋の混雑に注意（京都市観光Navi）。'};
  if(f.season==='festival'&&(r.mode==='bus'||['kawara','shijo','gion'].includes(r.end)))
    return {status:'注意情報あり',note:'祇園祭の交通規制・迂回事例あり。当日の規制を確認。'};
  return {status:'混雑未確認',note:'この方向・条件の混雑は未確認です。'};
}
export function expired(p,date=today()) {return !!p.validUntil && date>p.validUntil}
const jst=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export const useTime=(now=new Date())=>jst.format(now).replace(' ','T');
// Meal times are local order times, independent of the duration of a booking.
export function mealRestriction(p){
  const {mealDay,mealTime,affiliation}=p.plan||{};
  const facility=p.facility;
  const item=p.items?.find(i=>i.key===p.selected)??p.items?.[0];
  if(item?.serviceUnknown&&(mealTime||(mealDay!=null&&mealDay!=='')))return '提供曜日・時間未確認';
  if(!facility&&!item?.service&&!p.opening&&!p.standardPriceWindow)return '';
  const day=mealDay==null||mealDay===''?null:Number(mealDay);
  if(mealTime&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(mealTime))return '利用時刻を確認';
  const at=mealTime?Number(mealTime.slice(0,2))*60+Number(mealTime.slice(3)):null;
  const fits=w=>at===null||w.opens<=at&&at<w.closes;
  if(p.standardPriceWindow&&!fits(p.standardPriceWindow))
    return at<300||at>=1320?'深夜加算のため通常価格の対象外':'通常営業時間外';
  const days=day===null?[0,1,2,3,4,5,6]:[day];
  if(p.opening&&!days.some(d=>p.opening.some(w=>w.days.includes(d)&&fits(w))))return '通常営業時間外';
  if(p.uncertainDays?.includes(day))return '週により休業・営業日要確認';
  if(facility?.uncertain.includes(day))return '営業時間未確認';
  if(!days.some(d=>[facility?.hours,item?.service].every(slots=>!slots||slots.some(w=>w.days.includes(d)&&fits(w)))))
    return '提供曜日・時間外';
  if(facility&&affiliation!==facility.affiliation&&at!==null&&at>=facility.from&&at<facility.until)
    return '京大関係者以外は利用を控える時間帯（所属未指定も試算対象外）';
  return '';
}
// A dated example is valid only if the whole booking fits its verified window.
export function unavailable(p,at=useTime()){
  if(p.category==='食事'||p.meal){
    // 曜日だけの検索では具体的な訪問日は未指定。照合済みの休業期間中は通常週の額を使わない。
    const c=p.closure,date=at?.slice(0,10);
    if(c?.asOfOnly&&date>c.from)return c.from+'に臨時休業を確認（再開は要確認）';
    if(c&&c.from<=date&&(!c.through||date<=c.through))return c.through?c.through+'まで休業':'臨時休業中（再開日未発表）';
    const item=p.items?.find(i=>i.key===p.selected)??p.items?.[0];
    if(item?.priceThrough&&date>item.priceThrough)return '掲載期間終了（現在価格は要確認）';
    const exception=item?.serviceException;
    if(exception&&exception.from<=date&&date<=exception.through)return exception.reason;
    return mealRestriction(p);
  }
  if(!p.validUntil&&!p.validFrom&&!p.window)return '';
  if(!p.validUntil||!p.validFrom||!p.window)return '条件未確認';
  if(!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(at))return '利用日時を指定';
  const [date,time]=at.split('T');
  const d=new Date(date+'T00:00:00Z');
  if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==date)return '日付を確認';
  if(date<p.validFrom)return '対象期間前';
  if(expired(p,date))return '期限切れ';
  const {days,opens,closes,duration}=p.window;
  if(!days.includes(d.getUTCDay()))return '曜日対象外';
  const [h,m]=time.split(':').map(Number),start=60*h+m;
  return start>=opens&&start+duration<=closes?'':'時間帯対象外';
}
// 松ヶ崎エリアを徒歩だけで往復する場合の試算。未登録の他駅は無料扱いしない。
export function fareChoices(area,passes={}){
  if(area==='matsu')return [{id:'local',title:'松ヶ崎から徒歩',round:0,base:true}];
  return options(area,passes,{order:'cheap'});
}
export function total(p,route,kind='price',extra=0,at=useTime()){
  if(!['price','regular','member'].includes(kind)||p.reference||p.historical||p.evidence||
    (p.category==='食事'&&!p.meal)||unavailable(p,at))return null;
  if(![route?.round,p[kind],p.surcharge,extra].every(n=>Number.isSafeInteger(n)&&n>=0))return null;
  return route.round+p[kind]+p.surcharge+extra;
}
export function score(p,at=useTime()) {
  if(unavailable(p,at)||p.price==null||!p.regular)return null;
  return Math.round(50*Math.max(0,1-p.price/p.regular)+(p.access.includes('直結')?30:
    p.walk==null?0:Math.max(0,30-3*p.walk))+20);
}
