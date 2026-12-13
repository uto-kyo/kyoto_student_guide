import {footpaths} from '../../../published/8bf5341c7d04b92a4ab0/data/footpaths.js';
import {routes} from '../../../published/345c46e3ab68fc6eab80/data/routes.js';
import {walks} from '../../../published/ecd3b67e59259ceeec6e/data/tips.js';
import {byId} from '../../../published/78d1eae0119a286ee217/data/stations.js';
import {measure,options} from '../../../published/12e853e59d9c0f31c457/assets/model.js';

// Explore up to three connected walking legs. Never connect station centroids.
export function explore(end,passes={},filter={}){
  const regular=options(end,passes,filter);
  const known=routes.filter(r=>r.end===end);
  const base=measure(known.find(r=>r.base),passes,filter);
  const found=new Map();
  function visit(chain,meters,minutes,hasSurface=false){
    if(chain.length===4)return;
    const stop=chain[0];
    for(const [from,to,m,t] of walks){
      if(to!==stop||chain.includes(from))continue;
      const next=[from,...chain],dist=meters+m,time=minutes+t;
      const signal=hasSurface||from!=='shijo'||to!=='kawara';
      const starts=from==='matsu'?[{mode:'foot',ride:0,fare:0,transfer:0,refs:[],outside:0,path:['matsu']}]:
        routes.filter(r=>r.end===from&&!r.via&&['rail','bus'].includes(r.mode));
      for(const r of starts){
        if(next.slice(1).some(p=>r.path.includes(p)))continue;
        if(known.some(x=>x.via===from&&x.mode===r.mode))continue;
        const key=from+r.mode;
        const train=measure(r,passes,filter);
        const walking=filter.speed?Math.ceil(dist/+filter.speed):time;
        const total=train.minutes+walking+(signal?+filter.signal||0:0);
        const outside=walking+train.outside;
        if((filter.walk&&outside>+filter.walk)||(filter.extra&&total-base.minutes>+filter.extra))continue;
        if(!found.has(key)||found.get(key).minutes>total)found.set(key,{
          title:(r.mode==='bus'?'市バス4号で':r.mode==='foot'?'全徒歩・':'地下鉄で')+
            next.map(p=>byId[p].name).join(' → '),meters:dist,cost:train.cost,
          minutes:total,outside,save:base.cost-train.cost,extra:total-base.minutes,round:train.round
        });
      }
      visit(next,dist,time,signal);
    }
  }
  visit([end],0,0);
  const list=[...found.values()];
  return list.filter(r=>!filter.pareto||![...regular,...list].some(o=>
    o.minutes<=r.minutes&&o.round<=r.round&&(o.minutes<r.minutes||o.round<r.round)))
    .sort((a,b)=>a.cost-b.cost||a.minutes-b.minutes);
}
// Only join ground paths at the identical, verified exit node.
export function toDoor(area,trail,passes,filter){
  if(area==='matsu')return [];
  const rows=[];
  const suffix=[trail];
  const speed=+filter.speed||75;
  function push(leg){
    const route=measure(leg,passes,filter);
    const meters=suffix.reduce((n,f)=>n+f.meters,0);
    const walk=Math.ceil(meters/speed)+(+filter.signal||0);
    rows.push({...route,walk,meters,minutes:route.minutes+walk});
  }
  routes.filter(r=>r.end===area&&!r.via&&r.mode==='rail').forEach(push);
  const east=footpaths.find(f=>f.id==='east');
  if(area==='kawara'&&trail.start==='hk86-4'&&east.points.at(-1).every((v,i)=>v===trail.points[0][i])){
    suffix.push(east);
    const shijo=routes.find(r=>r.id==='shijo-base');
    push({...shijo,id:'kawara-shijo',title:'四条2番から地上を歩く'});
  }
  return rows;
}
