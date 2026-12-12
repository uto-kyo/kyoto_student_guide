import {stations,byId,lines} from '../data/stations.js';
import {$,esc} from './ui.js';
const canvas=$('canvas');
let map,tiles,failed=false,manual=false,ready=false;
let state={spots:[]};
const pathPoints=ids=>ids.map(id=>byId[id]);
const latlng=p=>[p.lat,p.lng];
const street=()=>map&&!failed&&!manual;
const byColor=s=>lines.find(l=>l.ids.includes(s.id))?.color||'#b05c23';
const bounds=()=>state.route?pathPoints(state.walk?state.route.path.slice(-2):state.route.path):
  state.place?[byId[state.station],state.place]:state.station?[byId[state.station],...state.spots]:stations;
function fit(){
  if(street()){
    map.invalidateSize({pan:false});
    const points=bounds().map(latlng);
    map.fitBounds(points,{animate:false,paddingTopLeft:[55,68],paddingBottomRight:[58,73],
      maxZoom:state.place||state.walk?17:state.station?16:14});
  }
  draw();
}
function fallbackProject(){
  const points=bounds(),w=canvas.clientWidth,h=canvas.clientHeight;
  const x=points.map(p=>p.lng*.82),y=points.map(p=>p.lat);
  const mid=a=>(Math.min(...a)+Math.max(...a))/2;
  const scale=Math.min((w-116)/Math.max(.006,Math.max(...x)-Math.min(...x)),
    Math.max(80,h-146)/Math.max(.005,Math.max(...y)-Math.min(...y)));
  return p=>[w/2+(p.lng*.82-mid(x))*scale,h/2-(p.lat-mid(y))*scale];
}
function draw(){
  const real=street(),{station,route,place,spots}=state;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const project=real?p=>{const pt=map.latLngToContainerPoint(latlng(p));return [pt.x,pt.y]}:fallbackProject();
  $('map').style.visibility=real?'visible':'hidden';
  $('street').setAttribute('aria-pressed',!!real);
  $('diagram').setAttribute('aria-pressed',!real);
  $('street').disabled=!map;
  $('zoom').hidden=!real;
  $('mapnote').textContent=(real?'':failed?'地図を読めないため概略表示・':'概略表示・')+
    (route||place?'破線は移動区間の目安':'路線は模式表示');
  let svg='',html='';
  function line(points,color,width,dash='',opacity=1){
    svg+='<polyline points="'+points.map(a=>a.join(',')).join(' ')+'" stroke="'+color+'" stroke-width="'+width+
      '" stroke-dasharray="'+dash+'" fill="none" opacity="'+opacity+'" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  if(!real){
    const river=[[35.06,135.752],[35.05,135.758],[35.04,135.764],[35.03,135.771],[35.011,135.7715],[34.986,135.766],[34.96,135.762]];
    line(river.map(([lat,lng])=>project({lat,lng})),'#bddfe7',9);
    line([[35.06,135.79],[35.03,135.771]].map(([lat,lng])=>project({lat,lng})),'#bddfe7',7);
  }
  for(const l of lines){
    const pts=pathPoints(l.ids).map(project);
    line(pts,'white',7);
    line(pts,l.color,4,'',route||place?0.35:0.95);
  }
  function segment(a,b,dash){
    const pts=[a,b].map(project);
    line(pts,'white',9);
    line(pts,dash?'#a8470c':'#075844',5,dash?'7 8':'');
  }
  if(route)route.path.slice(1).forEach((id,i)=>segment(byId[route.path[i]],byId[id],
    route.via===route.path[i]||['bus','bike'].includes(route.mode)));
  if(place)segment(byId[station],place,true);

  const occupied=[[6,4,144,56],[w-133,4,w-3,56],[0,h-57,Math.min(w,344),h],
    [w-62,h-158,w,h]];
  const overlaps=box=>occupied.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]);
  const priority=[station,route?.via,'matsu','kawara','shijo','kyoto','kita','demachi','ima','oike','sai','nijo','seven','gion','east'];
  const rank=s=>priority.includes(s.id)?priority.indexOf(s.id):99;
  let pins=[...stations].sort((a,b)=>rank(a)-rank(b));
  if(route)pins=pins.filter(s=>route.path.includes(s.id));
  if(place)pins=[place,byId[station]];
  else if(!route&&station)pins=[byId[station],...spots,...pins.filter(s=>s.id!==station)];
  const centers=[];
  const dots=pins.map(p=>project(p));
  const dense=w<620||h<490;
  // Reserve station circles separately from the larger transparent touch areas.
  const touchesDot=(left,top,width)=>dots.some(([a,b])=>
    a>left-8&&a<left+width+8&&b>top-2&&b<top+46);
  const routeStops=route?[station,'matsu',route.via,'oike','shijo']:[];
  for(const p of pins){
    const [x,y]=project(p);
    if(x<0||x>w||y<0||y>h)continue;
    const selected=p.id===station||p.id===place?.id;
    const origin=p.id==='matsu',color=byColor(p);
    const title=p.chain?p.name.split(' ')[0]:p.area&&p.name.length>11?p.name.slice(0,10)+'…':p.name;
    const width=Math.max(54,title.length*14+20);
    const right=['demachi','matsu','kawara','gion','east','seven','sanjo','city','kitayama'].includes(p.id)||p.area;
    let pos;
    const hide=(dense&&!station&&['castle','city','sanjo','gion','maru','gojo','kura'].includes(p.id))
      ||(route&&dense&&!routeStops.includes(p.id));
    const tries=hide?[]:[0,-26,26,-46,46,-65,65,-88,88];
    for(const dy of tries){
      for(const side of (right?[1,-1]:[-1,1])){
        const left=Math.max(5,Math.min(w-width-5,x+(side===1?10:-10-width)));
        const top=y+dy-22,box=[left,top,left+width,top+44];
        if(top<2||top+44>h-19||overlaps(box)||touchesDot(left,top,width))continue;
        if(!dense&&p.id==='gion'&&side<0)continue;
        if(Math.abs(dy)<23&&left<x&&left+width>x)continue;
        pos=[left,top];occupied.push(box);break;
      }
      if(pos)break;
    }
    const attr=(p.area?'data-place':'data-station')+'="'+p.id+'"';
    if(pos){
      const [l,t]=pos;
      if(Math.abs(t+22-y)>4)line([[x,y],[Math.max(l+6,Math.min(l+width-6,x)),t+22]],color,1.5);
      html+='<button '+attr+' class="pin '+(selected||origin?'chosen':'')+'" style="left:'+l+'px;top:'+t+'px;width:'+width+'px" aria-label="'+esc(p.name)+'"><span>'+esc(title)+'</span></button>';
    }
    if(!centers.some(([a,b])=>Math.hypot(a-x,b-y)<15)){
      centers.push([x,y]);
      html+='<button '+attr+' class="point" aria-label="'+esc(p.name)+'の位置" tabindex="-1" style="left:'+x+'px;top:'+y+'px;--line:'+color+'"><b class="'+(selected||origin?'large':'')+'"></b></button>';
    }
  }
  $('overlay').innerHTML='<svg width="100%" height="100%" aria-hidden="true">'+svg+'</svg>'+html;
}
function initialize(){
  if(map||!window.L||$('leaf-css').media!=='all')return;
  map=L.map('map',{zoomControl:false,zoomSnap:0.1,attributionControl:false,
    scrollWheelZoom:false,zoomAnimation:false,fadeAnimation:false,minZoom:10,maxZoom:18});
  L.control.attribution({prefix:false}).addTo(map);
  tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin'
  });
  let loaded=0,errors=0;
  const stop=()=>{failed=true;tiles.remove();draw()};
  tiles.on('loading',()=>{loaded=0;errors=0});
  tiles.on('tileload',()=>loaded++);
  tiles.on('tileerror',()=>errors++);
  tiles.on('load',()=>{if(errors&&errors>=loaded)stop()});
  map.on('move zoom',draw);
  fit();
  if(!manual) tiles.addTo(map);
}
export function setup(){
  $('legend').innerHTML=lines.map(l=>'<span><b style="background:'+l.color+'"></b>'+l.name+'</span>').join('');
  $('diagram').onclick=()=>{manual=true;tiles?.remove();draw()};
  $('street').onclick=()=>{manual=false;failed=false;fit();tiles.addTo(map)};
  document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>map.setZoom(map.getZoom()+Number(b.dataset.zoom)));
  for(const id of ['leaf-js','leaf-css'])$(id).addEventListener('load',initialize);
  initialize();
  new ResizeObserver(fit).observe(canvas);
  ready=true;
}
export function display(s){state=s;if(ready)fit()}
