// Cells overlap at way boundaries. Deduplicate before painting in screen units.
const cells=new Map();
const layers=[
  ['park','#d4e7ce'],['water','#b0d9e8'],['river','#9ecfe3',34],['stream','#a3d6e5',5],
  ['building','#e1ddd4'],['rail','#adaaa3',2],
  ['main','#bfb59c',22],['street','#ccc8bd',8],
  ['main','#fff2c8',20],['street','#fff',6],['path','#fff',2]
];
function load(key,a,b,redraw){
  cells.set(key,'loading');
  fetch(new URL('../data/geo/'+key+'.json',import.meta.url))
    .then(r=>{if(!r.ok)throw Error('Map file');return r.json()})
    .then(rows=>cells.set(key,rows.map(([id,kind,name,data])=>{
      const points=[];
      let top=-Infinity,bottom=Infinity,left=Infinity,right=-Infinity;
      for(let j=0;j<data.length;j+=2){
        const lat=(data[j]+a*1e5)/1e7,lng=(data[j+1]+b*1e5)/1e7;
        points.push([lat,lng]);
        top=Math.max(top,lat);bottom=Math.min(bottom,lat);
        left=Math.min(left,lng);right=Math.max(right,lng);
      }
      return {id,kind,name,points,top,bottom,left,right};
    }))).catch(()=>cells.set(key,'failed')).finally(redraw);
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
  for(let a=Math.floor(south*100);a<=Math.floor(north*100);a++){
    for(let b=Math.floor(west*100);b<=Math.floor(east*100);b++){
      const key=a+'-'+b;
      if(!cells.has(key))load(key,a,b,redraw);
      const cell=cells.get(key);
      if(cell==='failed'){failed=true;continue}
      if(cell==='loading'){loading=true;continue}
      for(const g of cell){
        if(seen.has(g.id)||g.left>east||g.right<west||g.top<south||g.bottom>north)continue;
        seen.add(g.id);
        if(z<16&&g.kind==='path')continue;
        const path=new Path2D();
        let prev;
        for(const p of g.points){
          const {x,y}=map.latLngToContainerPoint(p);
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
  return {roads:roads.sort((a,b)=>b.rank-a.rank),loading,failed};
}
