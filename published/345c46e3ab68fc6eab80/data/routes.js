import {stations,byId,lines,checked} from '../../../published/78d1eae0119a286ee217/data/stations.js';
import {walks} from '../../../published/ecd3b67e59259ceeec6e/data/tips.js';

export const routes = [];
const [K,T] = lines;
function subway(end) {
  const eastWest = T.ids.includes(end) && end!=='oike';
  const connection = eastWest ? ['oike',end] : [];
  return {
    end, path: eastWest ? [...K.ids.slice(0,K.ids.indexOf('oike')),...connection] :
      K.ids.slice(0,K.ids.indexOf(end)+1),
    title: eastWest ? '烏丸御池で東西線に乗換' : '烏丸線で直通',
    fare:byId[end].fare,ride:byId[end].ride,transfer:eastWest?1:0,mode:'rail',
    refs:['fare','time'],checked, outside:0,meters:0,
  };
}
function add(r,base=false) {
  routes.push({...r,base,id:r.end+'-'+(base?'base':r.via||r.mode)});
}
for (const s of stations.filter(s=>s.fare>0)) add(subway(s.id),true);
function hankyu(end) {
  const west=end==='sai';
  return {...subway('shijo'),end,title:'四条から阪急烏丸へ乗換',
    path:[...subway('shijo').path,end],fare:430,ride:14+(west?3:2),
    transfer:1,refs:['fare','time',west?'sai':'hk']};
}
for (const id of ['kawara','sai']) add(hankyu(id),true);
for(const [end,ride,outside,ref,stop] of [
  ['demachi',12,3,'bDemachi','出町柳駅前'],['kawara',28,3,'bKawara','四条河原町'],['kyoto',39,6,'bKyoto','京都駅前']
]){
  add({end,title:'市バス4号で'+stop+'へ',path:['matsu',end],mode:'bus',ride,
    outside:outside+4, meters:null,fare:230,transfer:0,refs:['bus','flat',ref],checked,
    note:'松ヶ崎駅前へ徒歩4分、降車後に徒歩'+outside+'分を仮定。乗車分は検索例からの目安。'},end==='demachi');
}
for(const [via,end,meters,outside,note,ref] of walks){
  const first=via==='kawara'?hankyu(via):subway(via);
  const onFoot=via==='matsu';
  add({...first,via,end,meters,outside,note,mode:onFoot?'foot':'rail',
    path:[...first.path,end],title:byId[via].name+'から歩く',
    refs:onFoot?[]:[...first.refs,...(ref?[ref]:[])]},
    (via==='kyoto'&&end==='seven')||(via==='kawara'&&end==='gion'));
}
add({end:'demachi',mode:'bike',title:'自分の自転車で出町柳へ',fare:0,parking:150,
  ride:16,outside:3,meters:null,transfer:0,path:['matsu','demachi'],refs:['cycle'],checked,
  note:'約3kmを想定。駐輪・徒歩に計6分。出町柳駐輪場で当日1回150円。空き状況・走行経路は未確認。'});
