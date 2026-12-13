import {exits} from '../../../published/5ee150df73a2bc173828/data/exits.js';
import {landmarks} from '../../../published/584d77eb0c4994c95618/data/landmarks.js';
import {footpaths} from '../../../published/8bf5341c7d04b92a4ab0/data/footpaths.js';
import {byId} from '../../../published/78d1eae0119a286ee217/data/stations.js';
import {link,icon,esc} from '../../../published/b01814da7941011e5574/assets/ui.js';

const gsi=p=>link('https://maps.gsi.go.jp/#18/'+p.lat+'/'+p.lng,'地理院地図');
const osm=id=>link('https://www.openstreetmap.org/'+({n:'node',w:'way',r:'relation'})[id[0]]+'/'+id.slice(1),'OSMの位置');
const official='https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/tika/pop_station_map.html';
const title=e=>{
  const name=e.code==='K09'?'四条':e.code==='HK85'?'烏丸':byId[e.station].name.replace(/駅$/,'');
  return e.operator+name+'駅 '+e.code+'　'+e.name;
};
export const getExit=id=>exits.find(e=>e.id===id);
export const getTrail=id=>footpaths.find(e=>e.id===id);
export const trailsFor=id=>footpaths.filter(e=>e.places.includes(id)).sort((a,b)=>a.meters-b.meters);
export const forPlace=id=>trailsFor(id)[0];
export const getMark=id=>landmarks.find(e=>e.id===id);
const local=e=>[e.road,e.side,e.building,e.nearby].filter(Boolean).join(' ・ ');
const arrow=icon('right');
function pathButton(f){
  return '<button class="row" data-trail="'+f.id+'">'+icon('walk')+'<span class="main">'+f.title+
    '<small>'+title(getExit(f.start))+'から 約'+f.meters+'m</small></span>'+arrow+'</button>';
}
export function area(s){
  const rows=exits.filter(e=>e.station===s.id);
  const marks=landmarks.filter(m=>m.station===s.id);
  const paths=footpaths.filter(f=>getExit(f.start).station===s.id).sort((a,b)=>a.meters-b.meters);
  return '<h2>出口 '+rows.length+'件　座標あり '+rows.filter(e=>e.osmId).length+'件</h2>'+
    '<p class="small">一部調査中。番号は事業者別です。工事・閉鎖は現地の掲示を優先してください。</p>'+
    '<div class="refs">'+link(official,'地下鉄構内図一覧')+gsi(s)+'</div>'+
    (paths.length?'<h3>地上の歩き方</h3>'+paths.map(pathButton).join(''):'')+
    '<h3>出口を選ぶ</h3>'+
    (rows.map(e=>'<button class="row" data-exit="'+e.id+'"><span class="main">'+title(e)+
      '<small>'+esc(local(e)||'接続道路は調査中')+'</small></span>'+(e.osmId?'':'座標未確認')+arrow+'</button>').join('')||'<p>出口データは未登録です。</p>')+
    '<h3>建物・目印</h3>'+
    (marks.map(m=>'<button class="row" data-landmark="'+m.id+'"><span class="main">'+esc(m.name)+'</span><small>'+esc(m.kind)+'</small>'+arrow+'</button>').join('')||'<p>目印は調査中です。</p>');
}
const back='<button class="back" data-tab="area">'+icon('back')+'出口・周辺に戻る</button>';
export function pointDetail(p){
  if(!p.number)return back+'<h2>'+esc(p.name)+'</h2><p>'+esc(p.kind)+' ・ '+byId[p.station].name+'周辺</p>'+
    '<p>OSMの'+(p.id[0]==='n'?'登録点':'範囲の代表点')+'。入口・営業状況は未確認です。</p><small>'+p.checked+' 参照</small><div class="refs">'+osm(p.id)+gsi(p)+'</div>';
  const flag=x=>x==null?'未確認':x?'あり':'なし';
  return back+'<h2>'+title(p)+'</h2><p>'+esc(local(p)||'接続道路は調査中')+'</p>'+
    '<p>'+p.underground+'に接続<br>階段 '+flag(p.stairs)+' ・ エレベーター '+flag(p.elevator)+'<br>利用時間 '+(p.hours||'未確認')+'</p>'+
    '<small>'+p.position+' ・ '+p.checked+'<br>'+(p.osmId?p.lat+' / '+p.lng+'　現地未測量':'番号と地上位置の対応が未確定のため地図には表示しません。')+
    '</small><div class="refs">'+link(p.source,'公式構内図')+(p.osmId?osm('n'+p.osmId)+gsi(p):'')+'</div>'+
    footpaths.filter(f=>f.start===p.id).map(pathButton).join('');
}
export function walkGuide(f,speed=75){
  const start=getExit(f.start);
  const note=f.id==='east'?'地下鉄四条2番 → 四条通南側を東へ → 阪急京都河原町4番':
    f.id.startsWith('kawa')?'河原町通を東へ渡り、ガーデン側を南へ':'';
  return '<section class="steps">'+(note?'<p><b>'+note+'</b></p>':'')+'<h3>'+esc(f.title)+'　約'+f.meters+'m</h3>'+
    '<button class="row" data-exit="'+start.id+'"><span class="main">'+title(start)+'から'+
    '<small>'+esc(local(start))+'</small></span>'+arrow+'</button>'+
    (f.id==='kit'?link('https://www.kit.ac.jp/uni_index/access/','大学の案内図・1番から約8分'):'')+
    '<p>徒歩 約'+Math.ceil(f.meters/speed)+'分（分速'+speed+'m、信号待ち別）</p>'+
    '<ol>'+f.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'+
    '<small>© OpenStreetMap contributors ・ OSM歩道網の参考線 ・ '+f.checked+'。現地通行・工事・段差・建物入口までの接続は未確認。構内・地下道は描いていません。</small>'+
    '<div class="refs">'+link(start.source,'出口構内図')+osm('n'+start.osmId)+gsi(start)+link('https://www.openstreetmap.org/copyright','OSM利用条件')+'</div></section>';
}
export function trailDetail(f,speed){return back+walkGuide(f,speed)}
