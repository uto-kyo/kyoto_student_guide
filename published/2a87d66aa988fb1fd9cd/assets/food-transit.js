import {foodTransit,services,takanobashi} from '../../../published/517af688b7097c36b449/data/food-transit.js';
import {byId} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {foodOnlyAreas} from '../../../published/45a81e749f22229901a0/data/food-areas.js';
import {esc,link} from '../../../published/b01814da7941011e5574/assets/ui.js';

// area は費用比較の起点。最寄りを area から自動補完しない。
const isBus=s=>Boolean(s.number||s.busCode);
export function accessFor(p){
  const entry=foodTransit[p.id];
  if(!entry)return null;
  const service=services[entry.service];
  const stop=entry.stop+(isBus(service)?'':'駅');
  const walk=entry.minutes==null?'':'徒歩約'+entry.minutes+'分';
  const lines=[service,...(entry.also||[]).map(key=>services[key])];
  const route=service.operator+' '+service.line+lines.slice(1).map(s=>'・'+s.number+'号系統').join('');
  return {service,lines,route,stop,walk,label:route+' ・ '+stop,via:entry.via,source:entry.source||p.accessSource||p.source};
}
export function accessSummary(p){
  const a=accessFor(p);
  return a?[a.label,a.walk].filter(Boolean).join(' ・ '):'';
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s・「」]/g,'').replace(/ケ/g,'ヶ');
export function matchesAccess(p,query){
  const a=accessFor(p);
  if(!a||!query)return false;
  const {service:s,stop}=a;
  const q=normalize(query);
  // 「京都バス」は別会社。「高野」も「高野橋東詰」とは別の停留所。
  if(isBus(s)&&q.startsWith('京都バス'))return false;
  if(stop===takanobashi.stop&&q.endsWith('高野'))return false;
  // 5号系統を205号系統に部分一致させない。
  const number=q.match(/^(?:京都市交通局)?(?:京都)?(?:市バス|バス)?(\d+)(?:号)?(?:系統)?(.*)$/);
  if(number)return a.lines.some(line=>line.number===Number(number[1]))&&normalize(stop).includes(number[2]);
  const names=[s.operator,...(isBus(s)?['京都市バス']:[]),...a.lines.flatMap(line=>[line.line,...line.aliases])];
  return [a.label,stop,...names.map(n=>n+stop)].some(value=>normalize(value).includes(q));
}
export function transitDetail(p){
  const a=accessFor(p);
  if(!a)return '';
  const {service:s,stop,via,walk,source}=a;
  const last=[via,walk].filter(Boolean).join(' ・ ');
  const origin=(isBus(s)?'京都市バス ':s.line+' ')+stop+(isBus(s)?' バス停':'')+' 京都市';
  const params=new URLSearchParams({api:'1',origin,destination:p.name+' '+p.address,travelmode:'walking'});
  const map='https://www.google.com/maps/dir/?'+params;
  const official=a.lines.map(line=>link(line.source,a.lines.length>1?line.number+'号公式':isBus(s)?'公式の停留所':'公式の駅案内')).join('');
  const guide=s.operator===takanobashi.operator&&stop===takanobashi.stop
    ?link(takanobashi.source,'京都市バス 高野橋東詰の行先を選ぶ'):'';
  return '<section class="tip food-transit"><small>'+esc(a.route)+'</small>'+
    '<strong>'+esc(stop)+'</strong>'+(last?' ・ '+esc(last):' 下車')+
    '<div class="refs">'+link(map,'徒歩地図')+
    official+guide+
    link(source,'店舗資料')+'</div></section>';
}
export function hasFareAnchor(p){return Object.hasOwn(byId,p.area);}
export function foodAreaLabel(id){return byId[id]?.name||foodOnlyAreas[id]?.label||'';}
export function foodContext(p,currentStation){return hasFareAnchor(p)?p.area:currentStation;}
export function comparisonNote(p){
  if(!hasFareAnchor(p))return 'このエリアは最寄り交通のみ掲載しています。経路検索・往復運賃は未登録です。';
  const a=accessFor(p);
  if(!a||(!isBus(a.service)&&a.stop===byId[p.area].name+'駅'))return '';
  return '費用比較は'+byId[p.area].name+'駅を基準に計算。'+a.stop+'までの別途乗車分は含みません。';
}
