import {stations,byId,lines} from '../data/stations.js';
import {mapBody,xy} from './city.js';
import {$,esc} from './ui.js';

const canvas=$('canvas');
const paper=$('paper');
const pathPoints=ids=>ids.map(id=>byId[id]);
const latlng=p=>[p.lat,p.lng];
const byColor=s=>lines.find(l=>l.ids.includes(s.id))?.color||'#b05c23';
let map,tiles,failed=false,state,street=false,zoom=1;
const available=()=>map&&!failed;
const bounds=()=>state.route?pathPoints(state.walk?state.route.path.slice(-2):state.route.path):
  state.place?[byId[state.station],state.place]:[byId[state.station],...state.spots];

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
  const stop=()=>{failed=true;tiles.remove();fit()};
  tiles.on('loading',()=>{loaded=0;errors=0});
  tiles.on('tileload',()=>loaded++);
  tiles.on('tileerror',()=>errors++);
  tiles.on('load',()=>{if(errors&&errors>=loaded)stop()});

  map.on('move zoom',()=>{if(street)local()});
}
function fallbackProject(){
  const points=bounds(),w=canvas.clientWidth,h=canvas.clientHeight;
  const x=points.map(p=>p.lng*.82),y=points.map(p=>p.lat);
  const mid=a=>(Math.min(...a)+Math.max(...a))/2;
  const scale=Math.min((w-96)/Math.max(.006,Math.max(...x)-Math.min(...x)),
    Math.max(80,h-110)/Math.max(.005,Math.max(...y)-Math.min(...y)));
  return p=>[w/2+(p.lng*.82-mid(x))*scale,h/2-(p.lat-mid(y))*scale];
}
function local(){
  const real=available(),{station,route,place,spots}=state;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const project=real?p=>{const pt=map.latLngToContainerPoint(latlng(p));return [pt.x,pt.y]}:fallbackProject();
  $('map').style.visibility=real?'visible':'hidden';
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
    line(pts,l.color,3,'',route||place?0.35:0.95);
  }
  function segment(a,b,dash){
    const pts=[a,b].map(project);
    line(pts,'white',9);
    line(pts,dash?'#a8470c':'#075844',5,dash?'7 8':'');
  }
  if(route)route.path.slice(1).forEach((id,i)=>segment(byId[route.path[i]],byId[id],
    route.via===route.path[i]||['bus','bike'].includes(route.mode)));
  if(place)segment(byId[station],place,true);

  const occupied=[[6,4,180,61],[w-60,8,w,165],
    [0,h-21,w,h]];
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
    const tries=hide?[]:[0,8,-8,26,-26,46,-46,65,-65,88,-88];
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

function atlas(){
  const w=paper.clientWidth*zoom,h=paper.clientHeight*zoom;
  const compact=w<680;
  const focus=h<325&&(state.route||state.preview);
  const sx=Math.min(w/(compact?964:1000),h/720);
  const sy=Math.min(h/(compact?922:863),w/660);
  const ox=(w-1000*sx)/2,oy=(h-820*sy)/2;
  const project=id=>[ox+xy[id][0]*sx,oy+xy[id][1]*sy];
  const r=state.route||state.preview;
  const tip=r?.via;
  let drawing='<g transform="translate('+ox+' '+oy+') scale('+sx+' '+sy+')">'+mapBody+'</g>';
  if(focus)drawing+='<rect width="100%" height="100%" fill="#fffef9" opacity=".5"/>';
  if(r?.path&&r.mode==='rail'){
    const ids=r.path.slice(0,tip?-1:undefined).filter(id=>xy[id]);
    const railPath=ids.map((id,i)=>{
      if(id==='kita')return 'H474Q406 94 406 167V171';
      if(id==='city')return 'H512Q536 494 551 484T578 478';
      if(id==='sanjo')return 'Q606 476 616 480L679 504Q686 508 702 508';
      return (i?'L':'M')+xy[id].join(' ');
    }).join(' ');
    drawing+='<path transform="translate('+ox+' '+oy+') scale('+sx+' '+sy+')" d="'+railPath+'" stroke="#132f46" stroke-width="3.6" fill="none" stroke-linejoin="round"/>';
  }else if(r&&['bus','bike'].includes(r.mode)){
    const [a,b]=project('matsu'),[c,d]=project(r.end);
    drawing+='<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="#273e55" stroke-dasharray="7 5" stroke-width="4" fill="none"/>';
  }
  if(tip&&xy[tip]&&xy[r.end]){
    const [a,b]=project(tip),[c,d]=project(r.end);
    const line='M'+a+' '+b+'L'+c+' '+d;
    drawing+='<path d="'+line+'" stroke="#fff" stroke-width="9"/><path d="'+line+'" stroke="#c4491e" stroke-linecap="round" stroke-dasharray="3 6" stroke-width="5"/>';
  }
  const nodes=[];
  for(const s of stations){
    if(!xy[s.id])continue;
    if(focus&&!['matsu',state.station,tip].includes(s.id))continue;
    const [x,y]=project(s.id);
    const active=s.id===state.station,origin=s.id==='matsu';
    const dir=({
      matsu:focus?'w':'n',kitayama:'n',sai:'n',castle:'s',nijo:'n',city:'n',kawara:'s',
      demachi:'e',seven:'e',gion:'e',sanjo:'e',east:'n',ima:'w'
    })[s.id]||'w';
    const main=active||origin;
    const radius=main?9:compact?4.6:6.5;
    const fill=origin?'#194057':active?'#c54320':'#fff';
    drawing+='<circle cx="'+x+'" cy="'+y+'" r="'+(radius+1.4)+'" fill="white"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+(main?fill:'#fff')+'" stroke="'+(main?fill:'#193746')+'" stroke-width="'+(compact?2:3)+'"/>';
    if(main)drawing+='<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="white"/>';
    let title=compact?({sanjo:'三条',shijo:'四条',city:'市役所前',kawara:'河原町'})[s.id]||s.name:s.name;
    nodes.push('<button tabindex="-1" class="node" data-station="'+s.id+'" aria-label="'+s.name+'の駅点" style="left:'+x+'px;top:'+y+'px"></button>');
    nodes.push('<button data-station="'+s.id+'" aria-label="'+s.name+'" class="stop '+dir+
      (origin?' start':active?' finish':'')+'" style="left:'+x+'px;top:'+y+'px"><span>'+title+'</span></button>');
  }
  const layer=$('atlas');
  layer.classList.toggle('compact',compact);
  layer.style.width=w+'px';layer.style.height=h+'px';
  layer.innerHTML='<svg width="'+w+'" height="'+h+'" aria-hidden="true">'+drawing+'</svg>'+nodes.join('');
  $('mapnote').textContent='駅と街の位置を示す概略図';
  $('legend').innerHTML=lines.map((l,i)=>'<span><b style="background:'+['#279365','#e05c37','#833652','#236f9a'][i]+'"></b>'+l.name+'</span>').join('')+(tip?'<span><b class="dots"></b>徒歩</span>':r?.mode==='bus'?'<span>破線＝バス</span>':r?.mode==='bike'?'<span>破線＝自転車</span>':'');
}
function fit(){
  if(!state)return;
  paper.hidden=street;
  $('legend').hidden=street;
  $('map').hidden=$('overlay').hidden=!street;
  $('street').setAttribute('aria-pressed',street);
  $('diagram').setAttribute('aria-pressed',!street);
  if(!street){atlas();return}
  initialize();
  if(available()){
    map.invalidateSize({pan:false});
    map.fitBounds(bounds().map(latlng),{animate:false,paddingTopLeft:[60,66],paddingBottomRight:[62,50],
      maxZoom:state.place||state.walk?17:16});
    if(!map.hasLayer(tiles))tiles.addTo(map);
  }
  local();
}
export function display(s,useStreet){
  state=s;
  if(useStreet!=null){street=useStreet;zoom=1}
  fit();
}
export function setup(){
  $('diagram').onclick=()=>{
    document.querySelector('main').classList.remove('expanded');
    $('handle').setAttribute('aria-expanded','false');
    $('handle').setAttribute('aria-label','案内を広げる');
    street=false;zoom=1;fit();
  };
  $('street').onclick=()=>{street=true;failed=false;fit()};
  $('reset').onclick=()=>{if(state.walk)$('walkOnly')?.click();$('diagram').click()};
  document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{
    const delta=Number(b.dataset.zoom);
    if(street&&available())map.setZoom(map.getZoom()+delta);
    else{
      if(street){street=false;zoom=1}
      const ratio=(x,d)=>(x+d/2)/zoom;
      const x=ratio(paper.scrollLeft,canvas.clientWidth),y=ratio(paper.scrollTop,canvas.clientHeight);
      zoom=Math.max(1,Math.min(3,zoom+.5*delta));fit();
      paper.scrollTo(x*zoom-canvas.clientWidth/2,y*zoom-canvas.clientHeight/2);
    }
  });
  for(const id of ['leaf-js','leaf-css'])$(id).addEventListener('load',fit);
  new ResizeObserver(fit).observe(canvas);
}
