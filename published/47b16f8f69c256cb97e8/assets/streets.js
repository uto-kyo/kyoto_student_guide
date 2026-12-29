import {compact} from '../../../published/253ed3f03390e0d74fe0/data/compact.js';
// Cells overlap at way boundaries. Deduplicate before painting in screen units.
const cells=new Map();
// The publisher injects the immutable URL for each compressed and fallback cell.
const files={"geo/3497-13572.json":"../../../published/b1f7d00f4d178c79ed1d/data/geo/3497-13572.json","geo/3497-13573.json":"../../../published/fc2dbb0e4e920c15a323/data/geo/3497-13573.json","geo/3497-13574.json":"../../../published/d36b7f797592cb7fdd3d/data/geo/3497-13574.json","geo/3497-13575.json":"../../../published/c804ce1ff7dc560fcc2f/data/geo/3497-13575.json","geo/3497-13576.json":"../../../published/1559988f941f1a0cf79d/data/geo/3497-13576.json","geo/3497-13577.json":"../../../published/05332a289d063e5844ae/data/geo/3497-13577.json","geo/3497-13578.json":"../../../published/364a4c32ca7b77a15b89/data/geo/3497-13578.json","geo/3497-13579.json":"../../../published/57cddf486b22cd51ef1f/data/geo/3497-13579.json","geo/3498-13572.json":"../../../published/0a0fb4b5b8419b3062ea/data/geo/3498-13572.json","geo/3498-13573.json":"../../../published/0648f91ab51c68dee3e8/data/geo/3498-13573.json","geo/3498-13574.json":"../../../published/2e0dfa655372b2808cc5/data/geo/3498-13574.json","geo/3498-13575.json":"../../../published/ff1efbfb3829a848d301/data/geo/3498-13575.json","geo/3498-13576.json":"../../../published/7705d39e6ff8163a49d0/data/geo/3498-13576.json","geo/3498-13577.json":"../../../published/5dc3b4ee342d94e32f66/data/geo/3498-13577.json","geo/3498-13578.json":"../../../published/9b26594172e93e27354b/data/geo/3498-13578.json","geo/3498-13579.json":"../../../published/11e05ea36479fde535c6/data/geo/3498-13579.json","geo/3499-13572.json":"../../../published/798f7fa2eaebe83bea71/data/geo/3499-13572.json","geo/3499-13573.json":"../../../published/08109bc1daf54f14e714/data/geo/3499-13573.json","geo/3499-13574.json":"../../../published/44ed9384563280e2cea0/data/geo/3499-13574.json","geo/3499-13575.json":"../../../published/f0f92191fcc544ec8c90/data/geo/3499-13575.json","geo/3499-13576.json":"../../../published/d4818f3d299f394363ae/data/geo/3499-13576.json","geo/3499-13577.json":"../../../published/4be8614465120cc0be73/data/geo/3499-13577.json","geo/3499-13578.json":"../../../published/20e861c3eda78cfdd934/data/geo/3499-13578.json","geo/3499-13579.json":"../../../published/4343ce9192c57b243cf2/data/geo/3499-13579.json","geo/3500-13572.json":"../../../published/cbe1fb0e9d54bc61082e/data/geo/3500-13572.json","geo/3500-13573.json":"../../../published/6e26c9655b65fd179a80/data/geo/3500-13573.json","geo/3500-13574.json":"../../../published/3d63d6685c59734ade7e/data/geo/3500-13574.json","geo/3500-13575.json":"../../../published/155c0381a4ecf656ce10/data/geo/3500-13575.json","geo/3500-13576.json":"../../../published/9b3270e35187af02ebf9/data/geo/3500-13576.json","geo/3500-13577.json":"../../../published/30a0b6ea9e8ef907164b/data/geo/3500-13577.json","geo/3500-13578.json":"../../../published/7b91a81fe73aeea2d68a/data/geo/3500-13578.json","geo/3500-13579.json":"../../../published/121c0e6581a651039847/data/geo/3500-13579.json","geo/3501-13572.json":"../../../published/910354b618f87e89bbcf/data/geo/3501-13572.json","geo/3501-13573.json":"../../../published/a23c08233a3acaa0f8af/data/geo/3501-13573.json","geo/3501-13574.json":"../../../published/cbe58034edd9da18b636/data/geo/3501-13574.json","geo/3501-13575.json":"../../../published/9b602b0ebf2ccfda571e/data/geo/3501-13575.json","geo/3501-13576.json":"../../../published/b7df4d13cec70c5e16c4/data/geo/3501-13576.json","geo/3501-13577.json":"../../../published/1aa248e522c7e9a3af39/data/geo/3501-13577.json","geo/3501-13578.json":"../../../published/9032639c2c425982bda5/data/geo/3501-13578.json","geo/3501-13579.json":"../../../published/e66ec42d8cad1c2943c8/data/geo/3501-13579.json","geo/3502-13572.json":"../../../published/edd50db55cd1c81098f8/data/geo/3502-13572.json","geo/3502-13573.json":"../../../published/9fb1604fa46a3eb26ca2/data/geo/3502-13573.json","geo/3502-13574.json":"../../../published/5ea281b286e9cc4a64fc/data/geo/3502-13574.json","geo/3502-13575.json":"../../../published/28d16626926e1da1be19/data/geo/3502-13575.json","geo/3502-13576.json":"../../../published/f7e47c629de3db149acb/data/geo/3502-13576.json","geo/3502-13577.json":"../../../published/a8998cfa3f408f4d9bad/data/geo/3502-13577.json","geo/3502-13578.json":"../../../published/1aaa5c81d26e5f88a91d/data/geo/3502-13578.json","geo/3502-13579.json":"../../../published/5ca94f8e947256037297/data/geo/3502-13579.json","geo/3503-13572.json":"../../../published/5930240d507b1777f480/data/geo/3503-13572.json","geo/3503-13573.json":"../../../published/db8f07b0030755665bc6/data/geo/3503-13573.json","geo/3503-13574.json":"../../../published/0329db3b0544ddea78de/data/geo/3503-13574.json","geo/3503-13575.json":"../../../published/7b471a9ecdfde6d99995/data/geo/3503-13575.json","geo/3503-13576.json":"../../../published/9848f7c2de8d08409311/data/geo/3503-13576.json","geo/3503-13577.json":"../../../published/2cd8e0d5d3e687355066/data/geo/3503-13577.json","geo/3503-13578.json":"../../../published/7aded1f13189b388ab8d/data/geo/3503-13578.json","geo/3503-13579.json":"../../../published/3a033cd4023fb280a328/data/geo/3503-13579.json","geo/3504-13572.json":"../../../published/c22c1fb487643b4c945c/data/geo/3504-13572.json","geo/3504-13573.json":"../../../published/660a008210b523eff50c/data/geo/3504-13573.json","geo/3504-13574.json":"../../../published/6c6d288a736d3d26e464/data/geo/3504-13574.json","geo/3504-13575.json":"../../../published/6449b01259ad7bff5445/data/geo/3504-13575.json","geo/3504-13576.json":"../../../published/843ec23b5f2f7e3fb034/data/geo/3504-13576.json","geo/3504-13577.json":"../../../published/a27464241cbf76eff063/data/geo/3504-13577.json","geo/3504-13578.json":"../../../published/113c7170102b62bc392d/data/geo/3504-13578.json","geo/3504-13579.json":"../../../published/e8ad90cd7be87d51069a/data/geo/3504-13579.json","geo/3505-13572.json":"../../../published/c416235820d1d1d73d13/data/geo/3505-13572.json","geo/3505-13573.json":"../../../published/e3df63455f38af7abaf0/data/geo/3505-13573.json","geo/3505-13574.json":"../../../published/3e33d5ae755316d758d1/data/geo/3505-13574.json","geo/3505-13575.json":"../../../published/1b2212aaf039805af90d/data/geo/3505-13575.json","geo/3505-13576.json":"../../../published/972f0594f186792ed9e7/data/geo/3505-13576.json","geo/3505-13577.json":"../../../published/c398ec1a5773e9ae03ed/data/geo/3505-13577.json","geo/3505-13578.json":"../../../published/16e1064c47f2814d98bb/data/geo/3505-13578.json","geo/3505-13579.json":"../../../published/70e573cbde96ab053709/data/geo/3505-13579.json","geo/3506-13572.json":"../../../published/021bb51bb555eb0dfc3f/data/geo/3506-13572.json","geo/3506-13573.json":"../../../published/8fb0a45d0ca221e9e65b/data/geo/3506-13573.json","geo/3506-13574.json":"../../../published/5977a5fbc1a652da975b/data/geo/3506-13574.json","geo/3506-13575.json":"../../../published/32ed955abea5d96ebfc7/data/geo/3506-13575.json","geo/3506-13576.json":"../../../published/4065cb0e260dd338bf93/data/geo/3506-13576.json","geo/3506-13577.json":"../../../published/27aad95e2e806167a698/data/geo/3506-13577.json","geo/3506-13578.json":"../../../published/a2ecfc672d9ac17febd4/data/geo/3506-13578.json","geo/3506-13579.json":"../../../published/54b9f29fb24c39db17d2/data/geo/3506-13579.json","compact/3498-13575.gz":"../../../published/db0c1ab26dfcd0790367/data/compact/3498-13575.gz","compact/3498-13576.gz":"../../../published/455d4f23bcad684158f2/data/compact/3498-13576.gz","compact/3499-13575.gz":"../../../published/0120bbcc5b647763ea04/data/compact/3499-13575.gz","compact/3499-13576.gz":"../../../published/cb309a5cdb5d1e80e032/data/compact/3499-13576.gz","compact/3500-13575.gz":"../../../published/db4193c768a6a46782a2/data/compact/3500-13575.gz","compact/3500-13576.gz":"../../../published/e36aaa52600fbfd1d56a/data/compact/3500-13576.gz","compact/3500-13577.gz":"../../../published/c08813cb95415009a442/data/compact/3500-13577.gz","compact/3504-13577.gz":"../../../published/81726d1c22f6b0248af3/data/compact/3504-13577.gz","compact/3504-13578.gz":"../../../published/90df29151036aeceb29a/data/compact/3504-13578.gz","compact/3505-13577.gz":"../../../published/48ae2ed2d2b3138eb792/data/compact/3505-13577.gz","compact/3505-13578.gz":"../../../published/65f6e58f051c5b114de5/data/compact/3505-13578.gz"};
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
