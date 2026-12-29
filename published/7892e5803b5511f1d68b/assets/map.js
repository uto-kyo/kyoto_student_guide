import {stations,byId,lines} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {mapBody,xy,railway} from '../../../published/2865a4766f75884c2f8d/assets/city.js';
import {$,esc} from '../../../published/b01814da7941011e5574/assets/ui.js';
import {opensSheet} from '../../../published/6aeffdeb7031f1c56979/assets/panel-sheet.js';
import {exits} from '../../../published/5ee150df73a2bc173828/data/exits.js';
import {landmarks} from '../../../published/584d77eb0c4994c95618/data/landmarks.js';
import {background,retry} from '../../../published/47b16f8f69c256cb97e8/assets/streets.js';

const canvas=$('canvas'),paper=$('paper');
const latlng=p=>[p.lat,p.lng];
const base=document.createElement('canvas');
base.id='streets';
let map,state,street=false,zoom=1,frame,lastCanvasW=0,lastCanvasH=0,pendingFit=false;
const pinChoice=new Map();
const visiblePins=new Set();
const pinEls=new Map();
const roadEls=new Map();
const discoveryEls=new Map();
let overlaySvg=null,walkEndEl=null;
let streetLayout=null, streetZooming=false, streetDeadline=0, streetWake=0, discoveryLayer=null, discoveryPress=null;
const mobileMap=()=>window.matchMedia('(max-width:620px)').matches;
function mobileTop(){
  const top=canvas.getBoundingClientRect().top;
  return Math.ceil(Math.max(...[...canvas.querySelectorAll('.layers,.scale')]
    .map(n=>n.getBoundingClientRect().bottom-top))+6);
}
let catalogLine=null, highlightedLine=null;
function redraw(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=null;if(street&&map)local()});
}
function resetOverlay(){
  streetLayout=null;streetDeadline=0;discoveryLayer?.remove();discoveryLayer=null;
  clearTimeout(streetWake);streetWake=0;
  pinChoice.clear();visiblePins.clear();pinEls.clear();roadEls.clear();discoveryEls.clear();
  overlaySvg=null;walkEndEl=null;
  $('overlay').replaceChildren();
}
function initialize(){
  const lib=$('leaf-js');
  if(!window.L&&lib.dataset.src&&!lib.hasAttribute('src')){
    lib.src=lib.dataset.src;
    lib.onerror=()=>{lib.dataset.failed='true';fit()};
  }
  if(map||!window.L||!$('leaf-css').sheet)return;
  map=L.map('map',{zoomControl:false,zoomSnap:.1,attributionControl:false,
    zoomAnimation:false,fadeAnimation:false,trackResize:!mobileMap(),minZoom:15.5,maxZoom:19,
    // 北端の3506区画にある宝ヶ池・西賀茂橋の店舗も表示範囲に含める。
    maxBounds:[[34.975,135.721],[35.069,135.797]],maxBoundsViscosity:1});
  $('map').prepend(base);
  L.control.attribution({prefix:false}).addTo(map).addAttribution(
    '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors');
  L.control.scale({imperial:false,maxWidth:94}).addTo(map);
  map.on('move zoom',redraw);
  map.on('zoomstart',()=>{streetZooming=true;});
  map.on('zoomend',()=>{streetZooming=false;redraw();});
}
function updateDiscoveryTabStops(w,h,clipTop,scale,dx,dy){
  for(const [id,{el,x,y}] of discoveryEls){
    const px=dx+x*scale,py=dy+y*scale,near=14*scale;
    el.tabIndex=pinEls.get('place:'+id)?.tabIndex===0?-1:
      px>=near&&px<=w-near&&py>=clipTop+near&&py<=h-20-near?0:-1;
  }
}
function shopPoints(layer,spots,project){
  const groups=new Map();
  for(const p of spots){
    if(!Number.isFinite(p.lat)||!Number.isFinite(p.lng))continue;
    const k=p.lat+','+p.lng;
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(p);
  }
  // Mount the complete locally eligible set; moving the map never re-selects
  // these controls or their names. Exact shared coordinates fan out slightly.
  for(const group of groups.values()){
    group.sort((a,b)=>a.id.localeCompare(b.id));
    group.forEach((p,i)=>{
      const {x:anchorX,y}=project(p);
      const x=anchorX+(i-(group.length-1)/2)*26;
      const el=document.createElement('button');
      el.type='button';el.className='discovery-point'+(p.areaOnly?' area-point':'');
      el.dataset.place=p.id;
      el.setAttribute('aria-label',p.name+(p.areaOnly?'（町域の中心・店舗位置未確認）':''));
      el.title=el.getAttribute('aria-label');
      el.style.left=x+'px';el.style.top=y+'px';
      layer.append(el);
      discoveryEls.set(p.id,{el,x,y});
    });
  }
}
function local(){
  const {station,place,spots,focus,trail}=state;
  const {x:w,y:h}=map.getSize(),z=map.getZoom(),compact=w<610;
  const {roads,loading,failed}=background(map,base,redraw);
  const project=p=>map.latLngToContainerPoint(latlng(p));
  const note=map.getBounds().getNorth()>35.062?'北端の道路・建物は一部未収録':'OSM 12/12 ・ 建物等は抜粋';
  $('mapnote').textContent=failed?'背景取得失敗・再試行は周辺地図':loading?'地図読込中':trail?'歩道網の参考線・未実測':note;
  const phone=mobileMap(), outer=$('overlay');
  if(phone&&streetLayout&&(streetLayout.zoom===z||streetZooming)){
    // Keep the selected layer in map coordinates. Viewport clipping, not
    // collision re-selection, determines when a label leaves the screen.
    const at=map.latLngToContainerPoint(streetLayout.anchor);
    const scale=map.getZoomScale(z,streetLayout.zoom);
    const dx=at.x-streetLayout.x*scale,dy=at.y-streetLayout.y*scale;
    const transform='translate('+dx+'px,'+dy+'px) scale('+scale+')';
    streetLayout.layer.style.transform=transform;
    if(discoveryLayer){
      discoveryLayer.style.setProperty('--discovery-top',mobileTop()+'px');
      discoveryLayer.firstElementChild.style.transform=transform;
    }
    const clipTop=mobileTop();
    for(const el of pinEls.values()){
      const {left,top,width}=el.style, x=dx+parseFloat(left)*scale,y=dy+parseFloat(top)*scale;
      el.tabIndex=x>=0&&x+parseFloat(width)*scale<=w&&y>=clipTop&&y+44*scale<=h-20?0:-1;
    }
    updateDiscoveryTabStops(w,h,clipTop,scale,dx,dy);
    return;
  }
  if(streetLayout)resetOverlay();
  if(phone&&loading&&!failed){
    // Give locally served road cells a short window to contribute to the
    // initial snapshot. A slow or unavailable background cannot block POIs.
    streetDeadline ||= performance.now()+350;
    if(performance.now()<streetDeadline){
      if(!streetWake)streetWake=setTimeout(()=>{streetWake=0;redraw();},streetDeadline-performance.now());
      return;
    }
  }
  const overlay=phone?document.createElement('div'):outer;
  if(phone){
    overlay.className='street-layout';
    outer.append(overlay);
    const anchor=map.getCenter(), at=map.latLngToContainerPoint(anchor);
    streetLayout={zoom:z,anchor,x:at.x,y:at.y,layer:overlay};
    if(!trail&&!place&&spots.length){
      discoveryLayer=document.createElement('div');
      discoveryLayer.className='discovery-layer';
      discoveryLayer.style.setProperty('--discovery-top',mobileTop()+'px');
      const points=document.createElement('div');
      points.className='discovery-points';
      discoveryLayer.append(points);
      $('map').append(discoveryLayer);
      // Inside the Leaflet container so a touch starting on a marker can pan.
      // A click synthesized at the end of a drag must not open a shop.
      points.addEventListener('click',e=>{
        const marker=e.target.closest('.discovery-point');
        if(e.detail!==0&&(marker!==discoveryPress?.marker||discoveryPress.moved||map.dragging.moved())){
          e.preventDefault();e.stopPropagation();
        }
        discoveryPress=null;
      });
      shopPoints(points,spots,project);
    }
  }
  let svg='';
  const nextPins=new Map(),nextRoads=new Map();
  let nextWalkEnd=null;
  const reserved=[[0,0,compact?156:191,compact?58:72],[w-70,0,w,196],
    [0,h-24,w,h],[0,h-60,110,h]];
  const hits=([a,b,c,d])=>reserved.some(([x,y,r,s])=>a<r&&c>x&&b<s&&d>y);
  if(phone)reserved.push([0,0,w,mobileTop()]);
  const routeBoxes=[];
  if(trail){
    const pts=trail.points.map(p=>map.latLngToContainerPoint(p));
    const path=pts.map(p=>p.x+','+p.y).join(' ');
    for(const [color,width] of [['white',10],['#b83e16',5]]){
      svg+='<polyline class="walk-path" points="'+path+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    }
    let span=0;
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
      for(let t=42-span;t<len;t+=84){
        const at='translate('+(a.x+dx*t/len)+' '+(a.y+dy*t/len)+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')';
        svg+='<path transform="'+at+'" d="M-6 -6L3 0L-6 6" stroke="#b83e16" stroke-width="4" fill="none"/>';
      }
      span=(span+len+42)%84-42;
    }
    const end=pts.at(-1);
    if(trail.id!=='east'){
      const last=pts.at(-2),horizontal=Math.abs(end.x-last.x)>Math.abs(end.y-last.y);
      const l=horizontal?Math.max(4,Math.min(end.x-50,w-102)):end.x>116?end.x-107:end.x+9;
      const t=horizontal?end.y+12:end.y-14;
      if(!hits([l,t,l+96,t+28])){
        reserved.push([l,t,l+96,t+28]);
        nextWalkEnd={l,t};
      }
    }
    svg+='<circle cx="'+end.x+'" cy="'+end.y+'" r="6" fill="#b83e16" stroke="white" stroke-width="2"/>';
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i];
      routeBoxes.push([Math.min(a.x,b.x)-3,Math.min(a.y,b.y)-3,Math.max(a.x,b.x)+3,Math.max(a.y,b.y)+3]);
    }
  }
  const added=new Set();
  const areaExits=exits.filter(e=>e.station===station&&e.lat!=null);
  const exitDots=areaExits.map(p=>({...project(p),id:p.id}));
  function pin(p,type,active=false){
    if(!p||p.lat==null||added.has(p.id))return;
    const {x,y}=project(p);
    const pinKey=type+':'+p.id;
    const wasVisible=visiblePins.has(pinKey);
    const pad=wasVisible?-12:4;
    const padB=wasVisible?4:20;
    if(x<pad||x>w-pad||y<pad||y>h-padB)return;
    const exit=type==='exit',shop=type==='place',stop=type==='station';
    const kind=exit?p.operator:shop?'施設':stop?'駅':p.kind;
    const label=exit?p.operator+' '+p.number:shop&&p.areaOnly?(p.pinName||p.name)+'（町中心）':shop&&p.chain?p.name.split(' ')[0]:p.name;
    const size=exit?14:active||stop?15:13;
    // 一文字の店名でも選択中の丸印と「町中心」が収まる幅を確保する。
    const minWidth=active&&shop&&p.areaOnly?128:46;
    const width=exit?68:Math.max(minWidth,Array.from(label).reduce((sum,ch)=>sum+(ch.charCodeAt(0)<128?.62:1),0)*size+(kind==='バス'?45:26));
    const color=exit?p.operator==='阪急'?'#7e2848':'#00644f':
      shop?'#ac3b15':p.kind==='バス'?'#255992':p.kind==='駐輪'?'#694586':'#213e4b';
    let pos,chosenIdx=-1;
    const choices=exit?[[0,-32],[0,32],[46,0],[-46,0],[0,0]]:[[width/2+10,0],[-width/2-10,0],[0,-32],[0,32]];
    for(const radius of (active?[46,68,90,122]:exit?[45,68]:[38,59])){
      for(const sign of [-1,1])for(const direction of [1,-1])choices.push([sign*(width/2+6),radius*direction]);
    }
    const order=choices.map((_,i)=>i);
    const prevIdx=pinChoice.get(pinKey);
    if(prevIdx!=null&&prevIdx<choices.length){
      order.splice(order.indexOf(prevIdx),1);
      order.unshift(prevIdx);
    }
    const edgeMin=wasVisible&&!(active&&shop)?-14:2;
    for(const idx of order){
      const [dx,dy]=choices[idx];
      const l=Math.round(x+dx-width/2),t=Math.round(y+dy-22);
      const box=[l-2,t,l+width+2,t+44];
      if(l<edgeMin||l+width>w-edgeMin||t<(wasVisible?-10:1)||hits(box))continue;
      if(exit&&z>=17.5&&exitDots.some(q=>q.id!==p.id&&q.x>l-8&&q.x<l+width+8&&q.y>t-6&&q.y<t+50))continue;
      if(routeBoxes.some(([a,b,c,d])=>l<c&&l+width>a&&t+6<d&&t+38>b))continue;
      reserved.push(box);pos=[l,t];chosenIdx=idx;break;
    }
    if(!pos)return;
    added.add(p.id);
    pinChoice.set(pinKey,chosenIdx);
    if(exit)reserved.push([x-6,y-6,x+6,y+6]);
    const [l,t]=pos;
    const title=exit?kind+byId[p.station].name+' '+p.name:kind+' '+p.name+(p.areaOnly?'（町域の中心・店舗位置未確認）':'');
    const anchor=Math.min(l+width-9,Math.max(l+9,x));
    if(t+22!==y||anchor!==x){
      svg+='<line x1="'+x+'" y1="'+y+'" x2="'+anchor+'" y2="'+(t+22)+'" stroke="'+color+'" stroke-width="1.5"/>';
      svg+='<circle cx="'+x+'" cy="'+y+'" r="'+(active?6:4)+'" fill="'+color+'" stroke="white" stroke-width="2"/>';
    }
    const prefix=kind==='駐輪'?'P ':kind==='バス'?'バス ':shop?'● ':'';
    const inner=exit?'<small>'+kind+'</small> <b>'+p.number+'</b>':esc(prefix+label);
    nextPins.set(pinKey,{type,id:p.id,active,title,color,l,t,width,size,inner});
  }
  const here=byId[station];
  const near=landmarks.filter(m=>m.station===station);
  function eastMarks(){
    for(const id of ['w205748651','n302168548','w344481002']){
      pin(landmarks.find(m=>m.id===id),'landmark');
    }
  }
  const selected=exits.find(e=>e.id===trail?.start);
  pin(selected,'exit',true);
  if(focus)pin(focus,focus.number?'exit':'landmark',true);
  pin(place,'place',true);
  if(trail?.id==='east'){pin(exits.find(e=>e.id==='hk86-4'),'exit',true);eastMarks()}
  if(compact&&state.tab==='route'&&!trail&&!place&&!focus)pin(here,'station',true);
  if(!place&&!trail&&state.tab==='places')spots.forEach(p=>pin(p,'place'));
  const roadNames=new Set();
  function streetName(r){
    const {name,x,y,vertical}=r;
    if(roadNames.has(name)||name.length>14)return;
    const length=name.length*13+10;
    const dx=vertical?10:length/2,dy=vertical?length/2:10;
    const box=[x-dx,y-dy,x+dx,y+dy];
    if(x<dx||x+dx>w||y<dy||hits(box))return;
    if(routeBoxes.some(([a,b,c,d])=>box[0]<c&&box[2]>a&&box[1]<d&&box[3]>b)){
      if(!r.shifted)streetName({...r,shifted:true,x:x+(vertical?-16:0),y:y-(vertical?0:16)});
      return;
    }
    roadNames.add(name);reserved.push(box);
    nextRoads.set(name,{name,x:Math.round(x),y:Math.round(y),vertical});
  }
  const key=({matsu:'k02-1',shijo:'k09-2',kawara:'hk86-4',kyoto:'k11-3'})[station];
  if(!trail)pin(areaExits.find(e=>e.id===key),'exit');
  if(!trail&&!place){
    if(!focus)pin(here,'station');
    if(state.tab!=='area')spots.forEach(p=>pin(p,'place'));
  }
  for(const r of roads)if(r.rank>=500)streetName(r);
  near.slice(0,3).forEach(p=>pin(p,'landmark'));
  if(!trail||z>18.5&&!compact)areaExits.forEach(e=>pin(e,'exit'));
  if(!trail&&!place&&state.tab==='area')spots.forEach(p=>pin(p,'place'));
  if(!trail&&!place||z>=17)near.slice(3).forEach(p=>{
    if(p.id==='n6002060399'&&spots.some(s=>s.id==='life-matsu')||p.id==='w205749166'&&place)return;
    if(!trail||p.kind!=='バス')pin(p,'landmark');
  });
  if(z>=16)roads.forEach(streetName);
  if(!overlaySvg||overlaySvg.parentNode!==overlay){
    overlaySvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    overlaySvg.setAttribute('width','100%');
    overlaySvg.setAttribute('height','100%');
    overlaySvg.setAttribute('aria-hidden','true');
    overlay.prepend(overlaySvg);
  }
  overlaySvg.innerHTML=svg;
  if(nextWalkEnd){
    if(!walkEndEl||walkEndEl.parentNode!==overlay){
      walkEndEl=document.createElement('span');
      walkEndEl.className='walk-end';
      walkEndEl.textContent='歩道案内ここまで';
      overlay.append(walkEndEl);
    }
    walkEndEl.style.left=nextWalkEnd.l+'px';
    walkEndEl.style.top=nextWalkEnd.t+'px';
  }else if(walkEndEl){walkEndEl.remove();walkEndEl=null;}
  visiblePins.clear();
  for(const [k,el] of pinEls){
    if(!nextPins.has(k)){el.remove();pinEls.delete(k);pinChoice.delete(k);}
  }
  for(const [k,info] of nextPins){
    visiblePins.add(k);
    let el=pinEls.get(k);
    if(!el||el.parentNode!==overlay){
      el=document.createElement('button');
      el.setAttribute('data-'+info.type,info.id);
      const span=document.createElement('span');
      el.append(span);
      overlay.append(el);
      pinEls.set(k,el);
    }
    const cls='pin '+info.type+(info.active?' chosen':'');
    if(el.className!==cls)el.className=cls;
    if(el.getAttribute('aria-label')!==info.title)el.setAttribute('aria-label',info.title);
    el.style.setProperty('--tone',info.color);
    el.style.left=info.l+'px';
    el.style.top=info.t+'px';
    el.style.width=info.width+'px';
    el.style.fontSize=info.size+'px';
    const span=el.firstElementChild;
    if(span.innerHTML!==info.inner)span.innerHTML=info.inner;
  }
  for(const [k,el] of roadEls){
    if(!nextRoads.has(k)){el.remove();roadEls.delete(k);}
  }
  for(const [k,info] of nextRoads){
    let el=roadEls.get(k);
    if(!el||el.parentNode!==overlay){
      el=document.createElement('span');
      el.textContent=info.name;
      overlay.append(el);
      roadEls.set(k,el);
    }
    const cls='road'+(info.vertical?' vertical':'');
    if(el.className!==cls)el.className=cls;
    el.style.left=info.x+'px';
    el.style.top=info.y+'px';
  }
  if(phone)updateDiscoveryTabStops(w,h,mobileTop(),1,0,0);
}
function diagramLabels(layer,priority,w,h,phone){
  const overlap=(a,b)=>a.left<b.right+2&&a.right>b.left-2&&a.top<b.bottom+2&&a.bottom>b.top-2;
  const cl=layer.getBoundingClientRect();
  const rect=el=>{
    const b=el.getBoundingClientRect();
    return {left:b.left-cl.left,top:b.top-cl.top,right:b.right-cl.left,bottom:b.bottom-cl.top};
  };
  const stationDots=[...layer.querySelectorAll('.node')].map(n=>{
    const b=rect(n),x=(b.left+b.right)/2,y=(b.top+b.bottom)/2;
    return {id:n.dataset.station,x,y,box:{left:x-5,right:x+5,top:y-5,bottom:y+5}};
  });
  const byStation=new Map(stationDots.map(n=>[n.id,n]));
  const order=[...layer.querySelectorAll('.stop')].sort((a,b)=>
    (priority.get(b.dataset.station)||0)-(priority.get(a.dataset.station)||0));
  const shown=[], leaders=[];
  const cardinal=['n','s','w','e'];
  // Try close placements first, then give crowded line names a little more
  // room without moving their station dots or dropping any selected stops.
  const offsets=[[0,0]];
  for(const d of [14,26,40,56,72]){
    offsets.push([0,-d],[0,d],[-d,0],[d,0],[-d,-d],[d,-d],[-d,d],[d,d]);
  }
  for(const stop of order){
    const id=stop.dataset.station, rank=priority.get(id)||0;
    const span=stop.firstElementChild, anchor=byStation.get(id);
    const direction=cardinal.find(d=>stop.classList.contains(d));
    const directions=rank||!phone?[direction,...cardinal.filter(d=>d!==direction)]:[direction];
    const bases=directions.map(dir=>{
      stop.classList.remove(...cardinal);stop.classList.add(dir);
      return {dir,box:rect(span)};
    });
    let chosen=null;
    for(const [dx,dy] of rank||!phone?offsets:[[0,0]]){
      for(const {dir,box:b} of bases){
        const box={left:b.left+dx,right:b.right+dx,top:b.top+dy,bottom:b.bottom+dy};
        if(box.left<2||box.top<2||box.right>w-2||box.bottom>h-2||
            shown.some(other=>overlap(box,other))||
            stationDots.some(n=>n.id!==id&&overlap(box,n.box)))continue;
        chosen={dir,box,dx,dy};break;
      }
      if(chosen)break;
    }
    if(!chosen){
      stop.classList.add('collision-muted');
      continue;
    }
    stop.classList.remove(...cardinal);stop.classList.add(chosen.dir);
    if(chosen.dx||chosen.dy){
      stop.classList.add('offset-label');
      stop.style.marginLeft=chosen.dx+'px';
      stop.style.marginTop='calc('+getComputedStyle(stop).marginTop+' + '+chosen.dy+'px)';
      const b=chosen.box;
      const x=Math.max(b.left,Math.min(anchor.x,b.right)),y=Math.max(b.top,Math.min(anchor.y,b.bottom));
      if(Math.hypot(x-anchor.x,y-anchor.y)>8)
        leaders.push('<path d="M'+anchor.x+' '+anchor.y+'L'+x+' '+y+'"/>');
    }
    shown.push(chosen.box);
  }
  // Context labels are secondary to stations; retain the artwork and remove
  // only decorative text whose actual rendered box crosses a station name.
  for(const label of layer.querySelectorAll('svg text')){
    if(shown.some(box=>overlap(rect(label),box)))label.style.visibility='hidden';
  }
  layer.querySelector('svg').insertAdjacentHTML('beforeend','<g class="station-leaders">'+leaders.join('')+'</g>');
}
function transferStations(route){
  const ids=route?.path;
  if(!route?.transfer||!ids)return [];
  return ids.filter((id,i)=>{
    if(!i||i===ids.length-1)return false;
    const before=lines.filter(line=>line.ids.includes(ids[i-1])&&line.ids.includes(id));
    const after=lines.filter(line=>line.ids.includes(id)&&line.ids.includes(ids[i+1]));
    return before.length&&after.length&&!before.some(line=>after.includes(line));
  });
}
function selectors(){
  const line=lines.find(x=>x.id===catalogLine);
  const list=line?line.ids.map(id=>byId[id]).filter(Boolean):stations;
  return '<div class="atlas-lines" role="group" aria-label="路線で絞る">'+
    [{id:'all',name:'すべて'},...lines].map(l=>'<button type="button" data-atlas-line="'+l.id+'" aria-pressed="'+(l.id===(catalogLine||'all'))+'">'+esc(l.name)+'</button>').join('')+'</div>'+
    (line?'<button type="button" id="atlasShowLine">'+esc(line.name)+'を地図で表示</button>':'')+
    '<div class="atlas-stations" aria-label="駅を選ぶ">'+list.map(st=>'<button type="button" data-station="'+esc(st.id)+'">'+esc(st.name)+'</button>').join('')+'</div>';
}
function setPaperInsets(){
  const a=canvas.getBoundingClientRect();
  const top=mobileTop();
  const legend=$('legend'), l=legend.getBoundingClientRect();
  const bottom=getComputedStyle(legend).display==='none'?4:a.bottom-l.top+5;
  paper.style.setProperty('--chart-top',Math.ceil(top)+'px');
  paper.style.setProperty('--chart-bottom',Math.ceil(bottom)+'px');
}
function atlas(){
  const phone=mobileMap();
  const r=state.route||state.preview,tip=r?.via;
  $('legendItems').innerHTML=lines.map(l=>'<span><b style="background:'+l.color+'"></b>'+l.name+'</span>').join('')+(tip?'<span>徒歩は周辺地図へ</span>':'');
  $('legendItems').tabIndex=phone?0:-1;
  setPaperInsets();
  const w=paper.clientWidth*zoom,h=paper.clientHeight*zoom;
  const compact=w<680;
  const focus=(phone?document.querySelector('main').dataset.sheet==='detail':h<325)&&r;
  const sx=phone?Math.max(.02,Math.min((w-26*zoom)/924,(h-20*zoom)/745)):Math.min(w/(compact?964:1000),h/720);
  const sy=phone?sx:Math.min(h/(compact?922:863),w/660);
  const ox=phone?(w-993*sx)/2:(w-1000*sx)/2,
    oy=phone?(h-771*sy)/2:(h-820*sy)/2;
  const project=id=>[ox+xy[id][0]*sx,oy+xy[id][1]*sy];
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
  }
  if(tip){
    const [a,b]=project(tip);
    const [c,d]=project(r.end);
    // A transfer annotation at the departure stop, never a walking geometry.
    if(!focus){
      const x=tip==='shijo'&&r.end==='kawara'?(a+c)/2:a;
      const y=tip==='shijo'&&r.end==='kawara'?b-15:b-20;
      drawing+='<rect x="'+(x-18)+'" y="'+(y-11)+'" width="36" height="20" fill="#fff"/><text x="'+x+'" y="'+(y+4)+'" font-weight="700" text-anchor="middle" font-size="12" fill="#a73915">徒歩</text>';
    }
  }
  const highlighted=lines.find(l=>l.id===highlightedLine);
  if(highlighted){
    drawing+='<path data-selected-line="'+highlighted.id+'" transform="translate('+ox+' '+oy+') scale('+sx+' '+sy+')" d="'+railway[highlighted.id]+'" stroke="'+highlighted.color+'" stroke-width="16" fill="none" stroke-linecap="round"/>';
  }
  const nodes=[];
  for(const s of stations){
    if(!xy[s.id])continue;
    if(focus&&!phone&&!['matsu',state.station,tip].includes(s.id))continue;
    const [x,y]=project(s.id);
    const active=s.id===state.station,origin=s.id==='matsu';
    const dir=({
      matsu:focus?'w':'n',kitayama:'n',sai:'n',castle:'s',nijo:'n','uzumasa-tenjingawa':'n','nishioji-oike':'s',city:'n',kawara:'s',
      demachi:'e',seven:'e',gion:'e',sanjo:'e',east:'n',ima:'w',
      mototanaka:'e',chayama:'e',ichijoji:'e',shugakuin:'e',kokusaikaikan:'w',takaragaike:'w',hachiman:'w',iwakura:'s',kino:'s',seika:'s'
    })[s.id]||'w';
    const main=active||origin;
    const radius=main?9:compact?4.6:6.5;
    const fill=origin?'#194057':active?'#c54320':'#fff';
    drawing+='<circle cx="'+x+'" cy="'+y+'" r="'+(radius+1.4)+'" fill="white"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+(main?fill:'#fff')+'" stroke="'+(main?fill:'#193746')+'" stroke-width="'+(compact?2:3)+'"/>';
    if(main)drawing+='<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="white"/>';
    let title=compact?({sanjo:'三条',shijo:'四条',city:'市役所前',kawara:'河原町',seika:'精華大前'})[s.id]||s.name:s.name;
    nodes.push('<button tabindex="-1" class="node" data-station="'+s.id+'" aria-label="'+s.name+'の駅点" style="left:'+x+'px;top:'+y+'px"></button>');
    nodes.push('<button data-station="'+s.id+'" aria-label="'+s.name+'" class="stop '+dir+
      (origin?' start':active?' finish':'')+'" style="left:'+x+'px;top:'+y+'px"><span>'+title+'</span></button>');
  }
  const layer=$('atlas');
  layer.classList.toggle('compact',compact);
  layer.classList.toggle('phone-atlas',phone);
  layer.classList.toggle('low-detail',phone&&zoom<1.5);
  layer.style.width=w+'px';layer.style.height=h+'px';
  layer.innerHTML='<svg width="'+w+'" height="'+h+'" aria-hidden="true">'+drawing+'</svg>'+nodes.join('');
  $('mapnote').textContent=byId[state.station].localMap===false?'模式図・縮尺なし／この駅周辺の地図は未収録':'模式図・縮尺なし';
  const priority=new Map((highlighted?.ids||[]).map(id=>[id,1]));
  for(const id of transferStations(r))priority.set(id,2);
  if(tip)priority.set(tip,2);
  priority.set('matsu',4);
  priority.set(state.station,4);
  diagramLabels(layer,priority,w,h,phone);
}
function fit(){
  if(!state)return;
  if(mobileMap()&&!canvas.clientWidth){pendingFit=true;return;}
  pendingFit=false;
  if(byId[state.station].localMap===false&&!state.place&&!state.focus)street=false;
  paper.hidden=$('legend').hidden=street;
  $('map').hidden=$('overlay').hidden=$('north').hidden=!street;
  $('street').setAttribute('aria-pressed',street);
  $('diagram').setAttribute('aria-pressed',!street);
  if(!street){atlas();return}
  initialize();
  if(mobileMap())$('overlay').style.setProperty('--street-top',mobileTop()+'px');
  if(!map){
    $('mapnote').textContent=!window.L&&!$('leaf-js').dataset.failed?'地図読込中':'背景地図を取得できません。出口・周辺の一覧へ';
    resetOverlay();return;
  }
  const {station,trail,focus,place}=state;
  if(mobileMap())resetOverlay();
  map.invalidateSize({pan:false});
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const center=latlng(focus?.lat?focus:place||byId[station]);
  if(!focus&&!place&&station==='matsu')center[1]+=0.0024;
  if(trail){
    const bounds=[...trail.points,...(place?[latlng(place)]:[])];
    map.fitBounds(bounds,{animate:false,maxZoom:19,paddingTopLeft:[Math.min(90,w*.19),Math.min(102,h*.28)],
      paddingBottomRight:[Math.min(110,w*.21),Math.min(80,h*.22)]});
  }else if(!focus&&place?.lat>35.062){
    // 北端は背景が疎なため、ピンの南側に収録済みの街路を見せる。
    const zoom=15.5;
    const point=map.project(center,zoom);
    // 長い店名も右の地図操作ボタンに重ならない高さに保つ。
    point.y+=Math.min(130,Math.max(0,h/2-200));
    map.setView(map.unproject(point,zoom),zoom,{animate:false});
  }else{
    const span=focus?195:place?255:station==='matsu'?790:station==='kyoto'?840:680;
    const level=Math.log2(128000*Math.min(w,h)/span);
    map.setView(center,Math.min(19,Math.max(15.7,level)),{animate:false});
  }
  redraw();
}
export function display(s,useStreet){
  state=s;
  if(useStreet!=null){street=useStreet;zoom=1;highlightedLine=null}
  fit();
}
export function setup(){
  canvas.addEventListener('pointerdown',e=>{
    const marker=e.target.closest('.discovery-point');
    discoveryPress=marker?{marker,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}:null;
  },true);
  canvas.addEventListener('pointermove',e=>{
    const p=discoveryPress;
    if(p?.id===e.pointerId&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>8)p.moved=true;
  },true);
  canvas.addEventListener('pointercancel',()=>{discoveryPress=null;},true);
  const catalog=$('atlasPicker');
  $('atlasBrowse').onclick=()=>{$('atlasCatalog').innerHTML=selectors();catalog.showModal();};
  $('atlasClose').onclick=()=>catalog.close();
  $('atlasCatalog').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.atlasLine){
      catalogLine=b.dataset.atlasLine==='all'?null:b.dataset.atlasLine;
      $('atlasCatalog').innerHTML=selectors();
      $('atlasCatalog').querySelector('[aria-pressed=true]')?.focus();
    }
    if(b.id==='atlasShowLine'&&catalogLine){
      catalog.close();highlightedLine=catalogLine;street=false;zoom=1;fit();
      paper.focus({preventScroll:true});
    }
  };
  $('legendToggle').onclick=()=>{
    const toggle=$('legendToggle');
    const left=paper.scrollLeft, top=paper.scrollTop;
    toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
    atlas();
    paper.scrollTo(left,top);
  };
  $('diagram').onclick=()=>{
    // Switching map layers must not change the user's visible sheet.
    street=false;zoom=1;fit();
  };
  $('street').onclick=()=>{street=true;retry();fit()};
  $('reset').onclick=()=>{if(state.walk)$('walkOnly')?.click();opensSheet(false);$('diagram').click()};
  document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{
    const delta=Number(b.dataset.zoom);
    if(street&&map)map.setZoom(map.getZoom()+delta);
    else{
      if(street){street=false;zoom=1}
      const firstZoom=zoom===1;
      const width=paper.clientWidth,height=paper.clientHeight;
      const ratio=(x,d)=>(x+d/2)/zoom;
      const x=ratio(paper.scrollLeft,width),y=ratio(paper.scrollTop,height);
      zoom=Math.max(1,Math.min(3,zoom+.5*delta));fit();
      const selected=firstZoom&&lines.find(l=>l.id===highlightedLine);
      if(selected&&zoom>1){
        const nodes=selected.ids.map(id=>paper.querySelector('.node[data-station="'+id+'"]')).filter(Boolean);
        const xs=nodes.map(n=>parseFloat(n.style.left)),ys=nodes.map(n=>parseFloat(n.style.top));
        paper.scrollTo((Math.min(...xs)+Math.max(...xs)-width)/2,(Math.min(...ys)+Math.max(...ys)-height)/2);
      }else paper.scrollTo(x*zoom-width/2,y*zoom-height/2);
    }
  });
  for(const id of ['leaf-js','leaf-css'])$(id).addEventListener('load',fit);
  let sheet=document.querySelector('main').dataset.sheet;
  new ResizeObserver(()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const nextSheet=document.querySelector('main').dataset.sheet, sheetChange=sheet!==nextSheet;
    sheet=nextSheet;
    if(mobileMap()&&!w)return;
    if(pendingFit){lastCanvasW=w;lastCanvasH=h;fit();return;}
    if(w===lastCanvasW&&h===lastCanvasH)return;
    const sameMobileWidth=mobileMap()&&lastCanvasW>0&&w===lastCanvasW;
    lastCanvasW=w;lastCanvasH=h;
    if(sameMobileWidth){
      if(street&&map){
        $('overlay').style.setProperty('--street-top',mobileTop()+'px');
        map.invalidateSize({pan:false});redraw();
      }else if(!street)setPaperInsets(true);
      return;
    }
    if(sheetChange&&street&&map){map.invalidateSize({pan:false});redraw();return;}
    fit();
  }).observe(canvas);
}

// Draw an independent, non-interactive location preview. Keep the main map,
// its selection and its zoom untouched while the comparison stays open.
export function shopMap(p){
  const box=$('shopMap');
  if(!box||p.areaOnly)return;
  const lib=$('leaf-js');
  const draw=()=>{
    if(!box.isConnected||!box.clientWidth||!window.L)return;
    const size=L.point(box.clientWidth,box.clientHeight),zoom=17;
    const crs=L.CRS.EPSG3857,origin=crs.latLngToPoint(L.latLng(p.lat,p.lng),zoom).subtract(size.divideBy(2));
    const view={
      getZoom:()=>zoom,getSize:()=>size,
      getBounds:()=>L.latLngBounds(crs.pointToLatLng(origin,zoom),crs.pointToLatLng(origin.add(size),zoom)),
      latLngToContainerPoint:coords=>crs.latLngToPoint(L.latLng(coords),zoom).subtract(origin)
    };
    const tile=document.createElement('canvas');
    const {loading,failed,hasFeatures}=background(view,tile,draw);
    if(loading)return;
    if(failed||!hasFeatures){box.hidden=true;return;}
    box.replaceChildren(tile);
    const credit=document.createElement('a');
    credit.href='https://www.openstreetmap.org/copyright';
    credit.target='_blank';credit.rel='noopener noreferrer';
    credit.textContent='© OpenStreetMap contributors';
    box.append(credit);
  };
  if(window.L)draw();
  else if(lib.dataset.failed)box.hidden=true;
  else{
    lib.addEventListener('load',draw,{once:true});
    lib.addEventListener('error',()=>{box.hidden=true;},{once:true});
    if(!lib.hasAttribute('src'))initialize();
  }
}
