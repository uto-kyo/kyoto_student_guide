import {byId,stations} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {foodTransit} from '../../../published/123fc1953ab586570680/data/food-transit.js';
import {accessFor,transitDetail} from '../../../published/49c6c7ecf67e434650f7/assets/food-transit.js';
import {options,routeModeName,money,unavailable} from '../../../published/f70a0012449ca8059c95/assets/model.js';
import {mealDetail,foodNotes} from '../../../published/8f1de1121b3e35204989/assets/food.js';
import {esc,link} from '../../../published/b01814da7941011e5574/assets/ui.js';

const stationLabel=s=>s.code.startsWith('市バス')||s.name.endsWith('駅')?s.name:s.name+'駅';
export const canPin=p=>!p.areaOnly&&Number.isFinite(p.lat)&&Number.isFinite(p.lng);

// Compare only contiguous legs. A fare area can differ from the documented stop.
// In particular, the local zero-fare option says nothing about walking time.
export function shopJourney(p,via,filter={}){
  const a=accessFor(p), anchor=byId[p.area];
  const walk=a?foodTransit[p.id].minutes:p.category==='食事'?null:p.walk;
  const last=a?a.stop+(a.service.mode==='bus'?'バス停':''):anchor?stationLabel(anchor):'';
  const matches=anchor&&(!a||stationLabel(anchor)===a.stop&&
    (a.service.mode==='bus')===anchor.code.startsWith('市バス'));
  let end=anchor;
  // Some local entries have a separate, documented Eizan station on our network.
  const subwayAccess=p.id==='food-purukogi'&&anchor?.id==='matsu';
  if(subwayAccess)end=byId.kokusaikaikan;
  else if(anchor?.id==='matsu'&&!matches&&a?.service.operator==='叡山電鉄'){
    end=stations.find(s=>s.code.startsWith('E')&&stationLabel(s)===a.stop)||anchor;
  }
  const rows=end?options(end.id,{},filter):[];
  const route=rows.find(r=>r.id===via)||rows.find(r=>r.base);
  const alternative=end!==anchor;
  // A zero in the model for an unrecorded connection is not a zero-minute wait.
  const missingWait=!!route?.transfer&&!route.connection;
  // The subway exit and the primary walking stop are distinct.
  const minutes=!subwayAccess&&!missingWait&&Number.isFinite(walk)&&(matches||alternative)?
    end.id==='matsu'?walk:route?route.minutes+walk:null:null;
  return {route,alternative,minutes,walk,last,end,missingWait,subwayAccess};
}

export function journeyLabel(p,via,filter){
  const {last,walk,minutes,alternative}=shopJourney(p,via,filter);
  if(minutes!=null&&!alternative)return '経路の目安　松ヶ崎駅から片道約'+minutes+'分';
  if(!last)return '所要時間不明';
  return last+'から'+(Number.isFinite(walk)?'徒歩約'+walk+'分':'の徒歩時間不明');
}

function trip(p,via,filter,refs){
  const {route:r,alternative,minutes,walk,last,end,missingWait,subwayAccess}=shopJourney(p,via,filter);
  const local=end?.id==='matsu',access=accessFor(p);
  const when=filter.time?['平日','土曜','日祝'][Number(filter.day||0)]+' '+Math.floor(filter.time/60)+':'+String(filter.time%60).padStart(2,'0')+' 松ヶ崎駅着':'時刻指定なし';
  const caution='<small>運行本数や待ち時間は便によって変わります。最短経路・リアルタイム検索ではありません。</small>';
  if(subwayAccess&&r){
    return '<section class="tip shop-trip"><strong>松ヶ崎駅からの経路例</strong>'+
      '<p>地下鉄烏丸線 2番線から国際会館方面へ<br>国際会館駅まで乗車約'+r.ride+'分<br>5番出口から徒歩約12分</p>'+
      '<small>待ち時間と駅構内の移動は含みません。この乗車分は比較の往復料金に含まれません。</small>'+
      '<p>叡山電鉄を利用する場合<br>'+esc(last)+'から'+esc(access.walk)+'</p>'+
      caution+'<details><summary>経路の出典</summary><div class="refs">'+
      link('https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0212.htm','松ヶ崎駅の時刻表')+
      link('https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000073/73257/05_sonota02.pdf#page=56','京都市の駅間所要時間（PDF）')+
      link('https://purukogi.owst.jp/map','店舗公式のアクセス')+'</div></details></section>';
  }
  if(missingWait){
    return '<section class="tip shop-trip"><strong>'+esc(last)+(Number.isFinite(walk)?'から徒歩約'+walk+'分':'からの徒歩時間は不明')+'</strong>'+
      '<p>松ヶ崎駅からの所要時間は不明です。乗換待ちの時間が未確認のため、合計を表示していません。</p>'+
      '<small>経路例　'+esc(r.title)+'</small>'+
      (alternative?'<small>この乗車分は比較の往復料金に含まれません。</small>':'')+
      caution+'<details><summary>経路の出典</summary>'+refs(r.refs)+'</details></section>';
  }
  const parts=r&&[
    r.ride&&(r.mode==='bike'?'走行':'乗車')+r.ride+'分',
    r.inside&&(r.mode==='bike'?'駐輪':'構内')+r.inside+'分',
    r.outside&&'徒歩'+r.outside+'分',r.signal&&'信号'+r.signal+'分',
    (r.mode==='rail'||r.mode==='bus')&&'待ち'+r.wait+'分'
  ].filter(Boolean);
  return '<section class="tip shop-trip"><strong>'+(minutes==null?'':'経路の目安　')+'松ヶ崎駅から '+(minutes==null?'所要時間不明':'片道約'+minutes+'分')+'</strong>'+
    (alternative?'<small>最寄り駅経由の別案です。この乗車分は比較の往復料金に含まれません。</small>':'')+
    (r?'<p>'+esc(stationLabel(end))+'まで約'+r.minutes+'分 ・ '+esc(r.mode==='foot'?'徒歩':routeModeName(r))+'</p>'+
      '<small>'+esc(r.title)+'<br>'+parts.join(' ＋ ')+'</small>':
      !local?'<small>出発駅からの経路は未登録です。</small>':'')+
    '<p>'+esc(last||'最寄り駅・バス停')+'から'+(Number.isFinite(walk)?'徒歩約'+walk+'分':'の徒歩時間は不明')+'</p>'+
    (access?.via&&Number.isFinite(walk)?'<small>'+esc(access.via)+'</small>':'')+
    (minutes==null&&Number.isFinite(walk)&&end?'<small>比較の基準地点から最寄りまでの時間は未確認です。</small>':'')+
    (r?'<details><summary>試算条件・経路の出典</summary><small>'+when+'。'+
      (r.depart!=null?'初乗りは収録時刻表を使用。':'')+
      (r.note?'区間の資料　'+esc(r.note)+'<br>':'')+'</small>'+refs(r.refs)+'</details>':'')+
    (r&&['rail','bus'].includes(r.mode)?caution:'')+
    '</section>';
}

export function costShopView(p,via,filter,refs){
  const destination=p.name+' '+p.address;
  const search='https://www.google.com/maps/search/?'+new URLSearchParams({api:'1',query:destination});
  const directions='https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin:'松ヶ崎駅 京都市',destination,travelmode:'transit'});
  const food=p.category==='食事';
  return '<section class="shop-address"><p>'+esc(p.address)+'</p>'+
    (food?'<button type="button" class="quiet" id="showMenu">メニュー・価格と出典へ ↓</button>':'')+
    (canPin(p)?'<div id="shopMap" role="group" aria-label="'+esc(p.name)+'の代表位置"></div><small>店舗・建物の代表点です。入口の位置は未確認です。</small>':
      '<small>店舗位置は未確認です。店名と住所でご確認ください。</small>')+
    '<div class="refs">'+link(search,'Google マップで場所を見る')+link(directions,'松ヶ崎駅からの経路を見る')+'</div></section>'+
    trip(p,via,filter,refs)+
    (food?'<div id="costMenu" tabindex="-1">'+mealDetail(p)+'</div>':'<p class="money">'+esc(p.unit)+'　'+esc(unavailable(p)||money(p.price))+'</p>')+
    '<p>'+esc(p.conditions)+'</p><small>'+esc(p.notes)+'</small>'+
    '<small>'+esc(p.basis)+' ・ '+esc(p.checked)+'</small><div class="refs">'+link(p.source,food?'店舗・施設情報':'施設・料金出典')+'</div>'+
    (food?foodNotes(p):'')+
    '<h3>営業時間・アクセス</h3><p>'+esc(p.hours||'未確認')+'</p><p>'+esc(p.access)+'</p>'+
    (p.accessSource?link(p.accessSource,'アクセス出典'):'')+transitDetail(p);
}
