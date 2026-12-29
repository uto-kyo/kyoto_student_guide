import {compact} from '../data/compact.js';
// Cells overlap at way boundaries. Deduplicate before painting in screen units.
const cells=new Map();
// The publisher injects the immutable URL for each compressed and fallback cell.
const files=null;
function cellUrl(name){
  const path=files?files[name]:'../data/'+name;
  if(!path)throw Error('Unknown cell');
  return new URL(path,import.meta.url);
}
const layers=[
  ['park','#d4e7ce'],['water','#b0d9e8'],['river','#9ecfe3',34],['stream','#a3d6e5',5],
  ['building','#e1ddd4'],['rail','#adaaa3',2],
  ['main','#bfb59c',22],['street','#ccc8bd',8],
  ['main','#fff2c8',20],['street','#fff',6],['path','#fff',2]
];
async function readCell(key){
  if(typeof DecompressionStream==='function'&&compact.includes(key)){
    try{
      const res=await fetch(cellUrl('compact/'+key+'.gz'));
      if(res.ok){
        const bytes=new Uint8Array(await res.arrayBuffer());
        // Some web servers decode gzip before delivering the response.
        const blob=new Blob([bytes]);
        return await new Response(bytes[0]===31&&bytes[1]===139?
          blob.stream().pipeThrough(new DecompressionStream('gzip')):blob).json();
      }
    }catch{/* The ordinary JSON below is the fallback. */}
  }
  const r=await fetch(cellUrl('geo/'+key+'.json'));
  if(!r.ok)throw Error('Map file');
  return r.json();
}
// Both the main map and the comparison preview may await the same cell.
const waiting=new Map();
function load(key,a,b){
  waiting.set(key,new Set());
  cells.set(key,'loading');
  readCell(key)
    .then(rows=>cells.set(key,rows.map(([id,kind,name,data])=>{
      let top=-Infinity,bottom=Infinity,left=Infinity,right=-Infinity;
      for(let j=0;j<data.length;j+=2){
        const lat=(data[j]+a*1e5)/1e7,lng=(data[j+1]+b*1e5)/1e7;
        top=Math.max(top,lat);bottom=Math.min(bottom,lat);
        left=Math.min(left,lng);right=Math.max(right,lng);
      }
      return {id,kind,name,data,top,bottom,left,right};
    }))).catch(()=>cells.set(key,'failed')).finally(()=>{
      const listeners=waiting.get(key);
      waiting.delete(key);
      for(const redraw of listeners)redraw();
    });
}
export function retry(){for(const [key,value] of cells)if(value==='failed')cells.delete(key)}
export function background(map,el,redraw){
  const z=map.getZoom(),s=Math.pow(2,z-17),{x:w,y:h}=map.getSize();
  const dpr=Math.min(2,window.devicePixelRatio);
  if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){
    el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);
  }
  const ctx=el.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#f4f2eb';ctx.fillRect(0,0,w,h);
  const bounds=map.getBounds(),south=bounds.getSouth(),north=bounds.getNorth(),east=bounds.getEast(),west=bounds.getWest();
  const groups={},seen=new Set(),roads=[];
  let loading=false,failed=false;
  const visible=new Set();
  for(let a=Math.floor(south*100);a<=Math.floor(north*100);a++){
    for(let b=Math.floor(west*100);b<=Math.floor(east*100);b++){
      const key=a+'-'+b;
      visible.add(key);
      if(!cells.has(key))load(key,a,b);
      const cell=cells.get(key);
      if(cell==='failed'){failed=true;continue}
      if(cell==='loading'){waiting.get(key).add(redraw);loading=true;continue}
      for(const g of cell){
        if(seen.has(g.id)||g.left>east||g.right<west||g.top<south||g.bottom>north)continue;
        seen.add(g.id);
        if(z<16&&g.kind==='path')continue;
        const path=new Path2D();
        let prev;
        for(let j=0;j<g.data.length;j+=2){
          const {x,y}=map.latLngToContainerPoint([(a*1e5+g.data[j])/1e7,(b*1e5+g.data[j+1])/1e7]);
          if(!prev)path.moveTo(x,y);
          else{
            path.lineTo(x,y);
            if(g.name){
              const dx=x-prev.x,dy=y-prev.y;
              const len=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(len/80));
              for(let j=0;j<n;j++){
                const t=(j+.5)/n;
                roads.push({name:g.name,x:prev.x+t*dx,y:prev.y+t*dy,vertical:Math.abs(dx)<Math.abs(dy),
                  rank:(g.kind==='main'||g.name==='北山通'?500:0)+len});
              }
            }
          }
          prev={x,y};
        }
        (groups[g.kind]??=[]).push(path);
      }
    }
  }
  // Always keep the current viewport, evict older off-screen data only when cache grows.
  for(const [key,value] of cells){
    if(cells.size<=24)break;
    if(!visible.has(key)&&!waiting.has(key))cells.delete(key);
  }
  ctx.lineJoin=ctx.lineCap='round';
  for(const [kind,color,width] of layers){
    ctx.fillStyle=color;
    ctx.strokeStyle=width?color:'#c9c5bc';
    ctx.lineWidth=width?Math.max(1,width*s):.75;
    for(const shape of groups[kind]||[]){
      if(!width)ctx.fill(shape);
      if(width||kind==='building'&&z>=16.4)ctx.stroke(shape);
    }
  }
  return {hasFeatures:seen.size>0,roads:roads.sort((a,b)=>b.rank-a.rank),loading,failed};
}
