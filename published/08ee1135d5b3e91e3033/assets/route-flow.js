import {byId,lines} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {routeModeName} from '../../../published/c92dbf30405a3467660b/assets/model.js';

export function routeFlow(r){
  if(!r||!byId[r.end]||r.end==='matsu')return [];
  const path=r.path||[], start=byId[path[0]], end=byId[r.end], via=byId[r.via];
  const list=[];
  if(start)list.push({label:'出発',value:start.name});
  if(r.mode==='rail'){
    const rail=via?path.slice(0,path.lastIndexOf(via.id)+1):path;
    const segments=rail.slice(1).map((id,i)=>lines.find(l=>l.ids.includes(rail[i])&&l.ids.includes(id)));
    const names=[...new Set(segments.filter(Boolean).map(l=>l.name))];
    const changes=rail.slice(1,-1).filter((_,i)=>segments[i]&&segments[i+1]&&segments[i]!==segments[i+1]);
    list.push({label:'乗車',value:segments.length&&segments.every(Boolean)?names.join('・'):routeModeName(r),minutes:r.ride});
    if(r.transfer)list.push({label:'乗換',value:changes.length===r.transfer?changes.map(id=>byId[id].name).join('・'):r.transfer+'回'});
  }else if(r.mode!=='foot'){
    list.push({label:r.mode==='bike'?'走行':'乗車',value:r.transfer?r.title:routeModeName(r),minutes:r.ride});
    if(r.transfer)list.push({label:'乗換',value:r.transfer+'回'});
  }
  if(via)list.push({label:'下車',value:via.name});
  if(r.mode==='foot'||r.outside>0)
    list.push({label:'徒歩',value:via||r.mode==='foot'?end.name+'まで':r.mode==='bus'?'乗降前後の合計':'地上徒歩',minutes:r.outside});
  list.push({label:'到着',value:end.name});
  return list;
}
