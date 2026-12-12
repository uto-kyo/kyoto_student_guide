import assert from 'node:assert/strict';
import {xy} from '../assets/city.js';
import {stations,byId,sources,lines,around} from '../data/stations.js';
import {prices,terms} from '../data/prices.js';
import {places} from '../data/places.js';
import {walks} from '../data/tips.js';
import {routes} from '../data/routes.js';
import {guidance,observations} from '../data/observations.js';
import {prompts,kinds} from '../data/submission.js';
import {existsSync} from 'node:fs';

const check=(ok,msg)=>assert.ok(ok,msg);
function unique(items){
  const ids=new Set();
  for(const {id} of items){
    check(/^[a-z][a-z0-9-]*$/.test(id||'')&&!ids.has(id),'Invalid or duplicate ID '+id);
    ids.add(id);
  }
}
function text(row,keys){
  for(const k of keys)check(typeof row[k]==='string'&&row[k].trim()&&!/[<>]/.test(row[k]),(row.id||'record')+' invalid field '+k);
}
function date(s){
  check(/^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s).toISOString().slice(0,10)===s,'Invalid date '+s);
}
function amount(v,nullable=false){
  check((nullable&&v===null)||(Number.isSafeInteger(v)&&v>=0),'Invalid amount or time '+v);
}
function point(p){
  check(Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.lat>34.8&&p.lat<35.35&&p.lng>135.4&&p.lng<136,'Invalid point '+p.id);
}
function station(id){check(Object.hasOwn(byId,id),'Unknown station '+id)}
function source(id){check(Object.hasOwn(sources,id),'Unknown source '+id)}
function url(s){assert.equal(new URL(s).protocol,'https:')}
unique([...stations,...places,...routes,...observations]);
unique(lines.map(l=>({id:l.id.toLowerCase()})));
for(const [name,u] of Object.values(sources)){check(name,'Missing label');url(u)}
assert.deepEqual(Object.keys(xy).sort(),stations.map(s=>s.id).sort());
for(const s of stations){
  const [x,y]=xy[s.id];
  check(Number.isFinite(x)&&x>=0&&x<=1000&&Number.isFinite(y)&&y>=0&&y<=820,s.id+' invalid atlas position');
  text(s,['name','code','kana']);point(s);date(s.checked);
  amount(s.fare,true);amount(s.ride,true);
  assert.equal(s.fare==null,s.ride==null);
  assert.equal(routes.filter(r=>r.base&&r.end===s.id).length,s.id==='matsu'?0:1,s.id);
  check(lines.some(l=>l.ids.includes(s.id)),s.id);
}
for(const l of lines){l.ids.forEach(station);assert.equal(new Set(l.ids).size,l.ids.length)}
for(const [id,[note,...keys]] of Object.entries(around)){station(id);check(note,id);keys.forEach(source)}
for(const [a,b,m,t,note,ref] of walks){
  station(a);station(b);assert.notEqual(a,b);amount(m);amount(t);check(note&&m&&t,a+b);if(ref)source(ref);
}
for(const r of routes){
  text(r,['title','mode']);station(r.end);date(r.checked);
  assert.equal(r.path.at(-1),r.end);assert.equal(r.path[0],'matsu');
  r.path.forEach(station);r.refs.forEach(source);
  check(r.mode==='foot'||r.refs.length,r.id);
  if(r.via)assert.equal(r.path.at(-2),r.via);
  if(r.parking!=null)amount(r.parking);
  for(const k of ['ride','outside','transfer','fare'])amount(r[k]);
  amount(r.meters,true);
}
assert.deepEqual(new Set(Object.keys(prices)),new Set(places.map(p=>p.id)));
for(const p of places){
  text(p,['name','category','type','address','access']);point(p);station(p.area);url(p.source);
  if(p.accessSource)url(p.accessSource);
  check(p.hours===null||p.hours?.trim(),p.id);amount(p.walk,true);
  const q=prices[p.id];date(q.checked);text(q,['unit','conditions','basis']);
  for(const k of ['price','regular','surcharge'])amount(q[k],true);
  if(q.member!=null)amount(q.member);
  if(q.discount!=null){amount(q.discount);check(q.discount<=100,p.id)}
  if(q.validUntil){date(q.validUntil);check(q.validUntil>=q.checked,p.id)}
  assert.equal(p.chain,q.group);
  if(q.group){
    const t=terms[q.group];check(t,q.group);text(t,['product','day','slot','duration','party','period']);
    check(Object.keys(t.kinds).length,p.id);
    for(const k of Object.keys(t.kinds))amount(q[k],true);
    const match=Object.values(prices).find(row=>row.group===q.group);
    for(const k of ['unit','checked','validUntil'])assert.equal(q[k],match[k],p.id);
  }
}
for(const [name,note,ref] of guidance){check(name&&note,ref);source(ref)}
for(const o of observations){
  date(o.date);station(o.station);text(o,['target','time','note','weather','evidence']);
  check(o.approved===true,o.id);
}
for(const id of Object.keys(kinds)){
  check(prompts[id]&&existsSync(new URL('../.github/ISSUE_TEMPLATE/'+id+'.md',import.meta.url)),id);
}
console.log('Validated',stations.length,'stations,',places.length,'places,',routes.length,'routes,',walks.length,'walks,',observations.length,'observations');
