import {stations} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {exits} from '../../../published/5ee150df73a2bc173828/data/exits.js';
import {landmarks} from '../../../published/584d77eb0c4994c95618/data/landmarks.js';
import {footpaths} from '../../../published/8bf5341c7d04b92a4ab0/data/footpaths.js';
import {routes} from '../../../published/6d25ff86ef676d5ff8b6/data/routes.js';
import {places} from '../../../published/1887ee73339472cca160/data/places.js';
import {prices} from '../../../published/d68b188d150853c029be/data/prices.js';
import {observations} from '../../../published/971aa9e5b4078df1cae8/data/observations.js';
import {foodOnlyAreas} from '../../../published/3249b6fbedcf7a2c8dfa/data/food-areas.js';

// Count only registered data. A complete set of coordinates is not proof of completeness.
export const coverage=stations.map(s=>{
  const stops=exits.filter(e=>e.station===s.id);
  const spots=places.filter(p=>p.area===s.id);
  return {id:s.id,name:s.name,exits:stops.length,located:stops.filter(e=>e.osmId).length,
    missing:stops.filter(e=>!e.osmId).map(e=>e.code+' '+e.name),
    marks:landmarks.filter(m=>m.station===s.id).length,
    paths:footpaths.filter(f=>stops.some(e=>e.id===f.start)).length,
    routes:routes.filter(r=>r.end===s.id).length,places:spots.length,
    food:spots.filter(p=>p.category==='食事').length,meals:spots.filter(p=>prices[p.id].meal).length,
    prices:spots.filter(p=>prices[p.id].price==null).map(p=>p.name),
    hours:spots.filter(p=>!p.hours).length,
    observations:observations.filter(o=>o.station===s.id&&o.approved).length};
});
export const registeredFoodCount=places.filter(p=>p.category==='食事').length;
export function coverageView(){
  const sum=key=>coverage.reduce((n,c)=>n+(Array.isArray(c[key])?c[key].length:c[key]),0);
  const accessOnly=places.filter(p=>Object.hasOwn(foodOnlyAreas,p.area)).length;
  return '<p>掲載の食事 <strong id="registeredFoodCount">'+registeredFoodCount.toLocaleString('ja-JP')+'</strong>店（全掲載エリア・食事施設のみ）。</p>'+
    '<p>β版 ・ 徒歩の現地実測0件。出口未登録'+coverage.filter(c=>!c.exits).length+'駅、登録駅周辺の施設'+sum('places')+'件のうち価格未確認'+sum('prices')+'件。期間料金は別途日時を確認してください。</p>'+
    (accessOnly?'<small>最寄り交通のみ掲載の食事 '+accessOnly+'件。これらの経路・往復運賃は未登録です。</small>':'')+
    '<small>出口は座標を照合した数／登録数。各駅の全出口数は未確認。徒歩線は地上の参考経路。混雑は承認済みの観測数です。</small>'+
    '<p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> ・ <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a> ・ <a href="https://github.com/uto-kyo/kyoto_student_guide/blob/9a6e3c751de12692299f982ff998ebc319f09258/GEO.md" target="_blank" rel="noopener">地図の出典（基準版）</a></p>'+
    coverage.map(c=>'<button class="row" data-station="'+c.id+'"><span class="main">'+c.name+
      '<small>出口 '+(c.exits?c.located+'／'+c.exits:'未登録')+' ・ 目印 '+c.marks+' ・ 徒歩線 '+c.paths+' ・ '+(c.id==='matsu'?'出発駅':'経路 '+c.routes)+'</small>'+
      (c.missing.length?'<small>座標未確認　'+c.missing.join('、')+'</small>':'')+
      '<small>食事 '+c.food+'件 ・ 一食価格確認 '+c.meals+'件</small>'+
      '<small>施設 '+c.places+' ・ 営業時間未確認 '+c.hours+' ・ 混雑観測 '+c.observations+'</small>'+
      (c.prices.length?'<small>価格未確認　'+c.prices.join('、')+'</small>':'')+'</span></button>').join('');
}
