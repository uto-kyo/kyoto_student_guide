import {stations,byId,lines,checked,eidenFromDemachiFare,eidenNorth} from '../../../published/1ece1385baf2f7ce6dae/data/stations.js';
import {walks} from '../../../published/ecd3b67e59259ceeec6e/data/tips.js';

export const routes = [];
const [K,T] = lines;
function subway(end) {
  if(end==='kokusaikaikan')return {end,path:['matsu',end],title:'烏丸線・国際会館行で1駅',fare:byId[end].fare,ride:byId[end].ride,transfer:0,mode:'rail',
    refs:['fare','time','kokusaikaikan','matsuNorthTimetable'],checked:byId[end].checked,outside:0,meters:0,scheduleKey:'railNorth',
    note:'松ヶ崎2番線から国際会館方面へ。公式標準2分。初乗り時刻は平日・土休日の6〜21時台を収録し、範囲外の待ち時間は参考値です。'};
  if(end==='nishioji-oike'||end==='uzumasa-tenjingawa'){
    const terminal=end==='uzumasa-tenjingawa';
    const south=K.ids.slice(K.ids.indexOf('matsu'),K.ids.indexOf('oike')+1);
    const west=T.ids.slice(T.ids.indexOf(end),T.ids.indexOf('oike')).reverse();
    return {end,path:[...south,...west],title:'烏丸御池で東西線・太秦天神川方面へ乗換',fare:byId[end].fare,ride:byId[end].ride,
      transfer:1,mode:'rail',refs:['fare','time',terminal?'uzumasaTenjingawa':'nishiojiOike'],checked:byId[end].checked,outside:0,meters:0,
      note:terminal?'烏丸線12分＋東西線8分。乗車20分に待ち時間・烏丸御池構内の移動は含みません。':'烏丸線12分＋東西線6分。乗車18分に待ち時間・烏丸御池構内の移動は含みません。'};
  }
  const eastExtension={keage:'tozaiKeage',misasagi:'tozaiMisasagi',yamashina:'tozaiYamashina',higashino:'tozaiHigashino',nagitsuji:'tozaiNagitsuji',ono:'tozaiOno'};
  if(Object.hasOwn(eastExtension,end)){
    const station=byId[end];
    const south=K.ids.slice(K.ids.indexOf('matsu'),K.ids.indexOf('oike')+1);
    const east=T.ids.slice(T.ids.indexOf('oike')+1,T.ids.indexOf(end)+1);
    const through=['keage','misasagi'].includes(end);
    return {end,path:[...south,...east],title:through?'烏丸御池で東西線2番線（蹴上・御陵方面）へ':'烏丸御池で東西線・六地蔵行へ',
      fare:station.fare,ride:station.ride,transfer:1,mode:'rail',outside:0,meters:0,
      refs:['fare','time','tozaiConnect','tozaiRokujizo',eastExtension[end]],checked:station.checked,
      note:'烏丸線12分＋東西線'+(station.ride-12)+'分。烏丸御池で改札を出ずに乗換。待ち時間・構内移動は別。'+(through?'六地蔵行とびわ湖浜大津行のいずれも停車します。':'六地蔵行を選択。びわ湖浜大津行は御陵から京津線へ入り、この駅には停まりません。')};
  }
  const southRefs={'karasuma-kujo':'karasumaKujo','karasuma-jujo':'karasumaJujo',kuinabashi:'karasumaKuinabashi','karasuma-takeda':'karasumaTakeda'};
  if(Object.hasOwn(southRefs,end)){
    const station=byId[end];
    return {end,path:K.ids.slice(K.ids.indexOf('matsu'),K.ids.indexOf(end)+1),title:'烏丸線・竹田方面へ乗換なし',
      fare:station.fare,ride:station.ride,transfer:0,mode:'rail',scheduleKey:'rail',outside:0,meters:0,
      refs:['fare','time',southRefs[end]],checked:station.checked,
      note:'松ヶ崎1番線から京都・竹田方面へ。移動は普通大人地下鉄運賃と標準乗車時分。待ち時間・構内移動は別。'+(end==='karasuma-jujo'?'近鉄の十条とは別の駅です。':end==='karasuma-takeda'?'近鉄線にそのまま乗車する場合の追加運賃は含みません。':'')};
  }
  const start=K.ids.indexOf('matsu');
  const eastWest = T.ids.includes(end) && end!=='oike';
  const connection = eastWest ? ['oike',end] : [];
  return {
    end, path: eastWest ? [...K.ids.slice(start,K.ids.indexOf('oike')),...connection] :
      K.ids.slice(start,K.ids.indexOf(end)+1),
    title: eastWest ? '烏丸御池で東西線に乗換' : '烏丸線で直通',
    fare:byId[end].fare,ride:byId[end].ride,transfer:eastWest?1:0,mode:'rail',
    refs:['fare','time'],checked, outside:0,meters:0,
  };
}
function add(r,base=false) {
  routes.push({...r,base,id:r.end+'-'+(base?'base':r.via||r.mode)});
}
for (const s of stations.filter(s=>s.fare>0)) add(subway(s.id),true);
// 2026-03-20実施公式ダイヤの平日13:36→13:47の同方向例。
const sevenSubway=subway('maru');
add({end:'maru-seven', title:'丸太町で市バス204号（円町・金閣寺方面）へ',
  path:[...sevenSubway.path,'maru-seven'],mode:'bus',scheduleKey:'rail',boardingMode:'rail',
  modeLabel:'地下鉄烏丸線＋市バス204号',fare:sevenSubway.fare+230,ride:sevenSubway.ride+11,
  outside:3,meters:null,transfer:1,connectionDefault:8,
  refs:['fare','time','flat','bus204Maru','bus204Seven','maruSevenMap','cityICPoints'],checked:'2026-12-27',
  note:'烏丸線260円・約10分＋市バス204号230円。市バス乗車11分は公式平日13:36発→13:47丸太町七本松発の例。乗換徒歩3分とバス待ち8分は目安です。表示は普通大人の支払額で、登録制ICポイントや一日券は差し引きません。帰路は銀閣寺・高野方面。'},true);
// 京都市交通局の12:22発の南行。一本松は同一便の12:30着を照合。
add({end:'ipponmatsu-bus',title:'市バス4号で一本松へ（京都駅方面）',
  path:['matsu','ipponmatsu-bus'],mode:'bus',fare:230,ride:8,transfer:0,outside:4,meters:null,
  refs:['bus','flat','bus4Ippon','bus4IpponMap','bus4IpponReturn','bus4IpponPair'],checked:'2026-12-27',
  note:'松ヶ崎駅前から市バス4号（京都駅方面）。約8分は平日の同一便12:22発→12:30着の照合例、普通大人230円。出発バス停まで徒歩4分は目安。帰路は松ヶ崎経由便（括弧印）を公式時刻表で確認。'},true);
// 2026-03-20実施ダイヤの平日例。松ヶ崎駅前12:22→府立医大病院前12:39→荒神口12:41。
for(const [end,ride,arrival,stopRef,mapRef] of [
  ['fuidai-bus',17,'12:39','bus4Fuidai','bus4FuidaiMap'],['kojin-bus',19,'12:41','bus4Kojin','bus4KojinMap']
]){
  const name=byId[end].name;
  add({end, title:'市バス4号で'+name+'へ（京都駅方面）',
    path:end==='fuidai-bus'?['matsu','ipponmatsu-bus','demachi',end]:['matsu','ipponmatsu-bus','demachi','fuidai-bus',end],
    mode:'bus',fare:230,ride,transfer:0,outside:4,meters:null,
    refs:['bus','flat',stopRef,mapRef,'bus4KojinReturn'],checked:'2026-12-27',
    note:'松ヶ崎駅前から市バス4号（京都駅方面）。乗車約'+ride+'分は公式平日12:22発→'+arrival+'の例。普通大人230円。出発バス停まで徒歩4分は目安。帰路は松ヶ崎経由便（時刻表の括弧印）を確認。年末年始は公式時刻表を優先。'},true);
}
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

// 叡山電鉄 叡山本線（出町柳乗換）および京都市バス北8号（松ヶ崎駅前→修学院駅前）
// 松ヶ崎駅前→紫野泉堂町。松ヶ崎駅前の逆のりばで乗車、北8号の別方向。
add({end:'sendo-bus',title:'市バス北8号で紫野泉堂町へ（佛教大学方面）',path:['matsu','kitayama','sendo-bus'],
  mode:'bus',modeLabel:'市バス北8号（佛教大学方面）',fare:230,ride:15,transfer:0,outside:4,meters:null,scheduleKey:'busNorth8West',
  refs:['flat','busKita8StopOrder','busSendoMap','busSendoMatsu','busSendoArrive','busSendoReturn'],checked:'2026-12-27',
  note:'西向きの佛教大学・北大路バスターミナル方面。公式平日10:19発→10:34着の例で乗車約15分、普通大人230円。出発バス停へ徒歩4分は目安。帰路は反対側の松ヶ崎駅方面。6〜21時台を収録、年末年始は公式を確認。'},true);
const eidenChecked='2026-12-27';
for(const [end,name,eidenRide,path,isBase] of [
  ['mototanaka','元田中',3,['matsu','demachi','mototanaka'],true],
  ['chayama','茶山・京都芸術大学',5,['matsu','demachi','mototanaka','chayama'],true],
  ['ichijoji','一乗寺',7,['matsu','demachi','mototanaka','chayama','ichijoji'],true],
  ['shugakuin','修学院',9,['matsu','demachi','mototanaka','chayama','ichijoji','shugakuin'],false],
]){
  const eidenFare=eidenFromDemachiFare[end];
  routes.push({
    id:end+'-'+(isBase?'base':'eiden'),base:isBase,end,
    title:'市バス4号→出町柳で叡山電鉄に乗換（'+name+'）',
    path,mode:'bus',fare:230+eidenFare,ride:12+eidenRide,transfer:1,
    outside:7,meters:null,refs:['bus','flat','bDemachi','eidenFare','eidenTime'],checked:eidenChecked,
    note:'市バス4号（230円・約12分）で出町柳駅前へ出て叡山電鉄叡山本線（'+eidenFare+'円・標準'+eidenRide+'分）に乗換。出町柳での乗換徒歩3分を仮定。'
  });
}
// 同期する公式の両停留所の欄で平日10:29→10:31。松ヶ崎橋を通過し、松ヶ崎大黒天で降車。
add({end:'daikoku-bus',title:'市バス北8号で松ヶ崎大黒天へ（高野方面）',path:['matsu','daikoku-bus'],mode:'bus',fare:230,ride:2,transfer:0,outside:4,meters:null,scheduleKey:'busNorth8',
  refs:['flat','busKita8','busKita8DaikokuEast','busKita8DaikokuWest','busKita8DaikokuMap','busKita8StopOrder'],checked:'2026-12-27',
  note:'公式平日ダイヤの例は松ヶ崎駅前10:29発→松ヶ崎大黒天10:31着、普通大人片道230円。出発バス停まで徒歩4分は目安。帰路は反対側の松ヶ崎駅前・佛教大学方面。年末年始は公式確認。'},true);
routes.push({
  id:'shugakuin-base',base:true,end:'shugakuin',
  title:'市バス北8号で修学院駅前へ',
  path:['matsu','daikoku-bus','shugakuin'],mode:'bus',fare:230,ride:5,transfer:0,scheduleKey:'busNorth8',
  outside:6,meters:null,refs:['busKita8','flat','busKita8Travel'],checked:'2026-12-27',
  note:'松ヶ崎駅前（高野・北大路バスターミナル行）から市バス北8号（均一230円）。乗車約5分は同一区間の検索例。発車時刻は松ヶ崎駅前の専用北8号時刻表を参照し、年末年始の変更は公式で確認してください。松ヶ崎駅前へ徒歩4分・降車後徒歩2分を仮定。'
});

// 松ヶ崎駅前→出町柳、京阪で清水五条。京阪は停車種別を公式で確認。
add({end:'kiyomizu-gojo',title:'市バス4号→出町柳で京阪（清水五条）',
  path:['matsu','demachi','sanjo','gion','kiyomizu-gojo'],mode:'bus',fare:530,ride:23,transfer:1,
  outside:7,meters:null,refs:['bus','flat','bDemachi','kiyomizuKeihan','kiyomizuKeihanFare','kiyomizuKeihanRide'],checked:'2026-12-27',
  note:'市バス4号230円＋京阪300円。京阪は準急・普通など停車する電車を選択（特急は通過）。乗車約23分はバス12分＋準急11分の例。待ち時間と出町柳の駅構内移動は別。徒歩は乗場まで4分・出町柳で3分の目安。'},true);

// 鞍馬方面は宝ケ池で分岐する。出町柳で鞍馬方面を選べば宝ケ池での乗換は不要。
const localEidenPath=['matsu','demachi','mototanaka','chayama','ichijoji','shugakuin','takaragaike','hachiman','iwakura','kino','seika'];
for(const [end,{fare,ride}] of Object.entries(eidenNorth)){
  const name=byId[end].name;
  add({end,title:'市バス4号→出町柳で叡山電鉄（'+name+'）',
    path:localEidenPath.slice(0,localEidenPath.indexOf(end)+1),mode:'bus',
    fare:230+fare,ride:12+ride,transfer:1,outside:7,meters:null,
    refs:['bus','flat','bDemachi','eidenNorthFare','eidenNorthTime','eiden_'+end],checked:eidenChecked,
    note:'市バス4号（230円・乗車約12分は検索例）で出町柳駅前へ。叡山電鉄の鞍馬方面へ乗換、宝ケ池での乗換は不要（電車片道'+fare+'円・昼間標準'+ride+'分）。バス停まで徒歩4分・出町柳乗換徒歩3分の仮定。待ち時間は含みません。'},true);
}
