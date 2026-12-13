export const checked = '2026-12-13';
export const sources = {
  fare: ['地下鉄運賃（松ヶ崎を選択）','https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_tika.html'],
  time: ['地下鉄所要時分（乗換を除く）','https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/tika/travel_time.html'],
  bus: ['松ヶ崎駅前・4号時刻表','https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/70410001.htm'],
  flat: ['市バス均一運賃','https://www.city.kyoto.lg.jp/kotsu/page/0000204850.html'],
  kit: ['工繊大アクセス','https://www.kit.ac.jp/uni_index/access/'],
  exit: ['松ヶ崎駅構内図','https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0212.htm'],
  walk: ['京都市観光Navi・四条地下道（逆向き約13分）','https://ja.kyoto.travel/feature/traffic/access.php?id=10'],
  hk: ['ジョルダン・烏丸→京都河原町','https://www.jorudan.co.jp/norikae/route/烏丸_京都河原町.html'],
  sai: ['駅探・烏丸→西院','https://ekitan.com/rail-company/593/fare/sf-5105/st-5310'],
  bDemachi: ['NAVITIME・出町柳駅前','https://www.navitime.co.jp/diagram/depArrTimeList?arrival=00056595&departure=00056810&line=00025004&updown=0'],
  bKawara: ['NAVITIME・四条河原町','https://www.navitime.co.jp/transfer/searchlist?defaultCondition=0&dnvStationCode=00001061&orvStationCode=00056810'],
  bKyoto: ['ジョルダン・京都駅方面','https://www.jorudan.co.jp/norikae/route/松ヶ崎（京都）_京都.html'],
  cycle: ['京都市サイクルサイト・出町柳駐輪場','https://kyoto-bicycle.com/parking/105'],
  peak: ['京都市交通局・烏丸線の増便（PDF）','https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000335/335841/houdou_zoubin.pdf'],
  season: ['京都市観光Navi・バスの混雑','https://ja.kyoto.travel/feature/traffic/bus.php'],
  festival: ['京都市交通局・祇園祭の交通規制','https://www.city.kyoto.lg.jp/kotsu/page/0000355768.html'],
  comfort: ['京都観光快適度マップ','https://ja.kyoto.travel/comfort/'],
};
// 概略位置。複合駅は代表点。地下鉄の大人片道運賃・乗車分は松ヶ崎発。
const records = [
  ['matsu','松ヶ崎','まつがさき 松ケ崎 工繊大','K02',35.0516054,135.7760697,0,0],
  ['kitayama','北山','きたやま','K03',35.0513,135.7669,220,2],
  ['kita','北大路','きたおおじ','K04',35.0448,135.7585,220,4],
  ['kura','鞍馬口','くらまぐち','K05',35.0377,135.7596,220,6],
  ['ima','今出川','いまでがわ','K06',35.0297,135.7594,260,8],
  ['maru','丸太町','まるたまち','K07',35.0177,135.7596,260,10],
  ['oike','烏丸御池','からすまおいけ','K08 / T13',35.0105,135.7596,260,12],
  ['shijo','四条・烏丸','しじょう からすま','K09 / HK85',35.002469,135.7596526,260,14],
  ['gojo','五条','ごじょう','K10',34.9953,135.7595,290,16],
  ['kyoto','京都駅','きょうと','K11',34.9861909,135.7600629,290,18],
  ['nijo','二条','にじょう','T15',35.0118,135.742,290,16],
  ['castle','二条城前','にじょうじょうまえ','T14',35.011,135.7501,260,14],
  ['city','京都市役所前','きょうとしやくしょまえ','T12',35.011,135.7688,260,14],
  ['sanjo','三条・三条京阪','さんじょう けいはん','T11 / KH40',35.0092,135.7734,290,15],
  ['east','東山','ひがしやま','T10',35.0093,135.7801,290,17],
  ['sai','西院','さいいん','HK83',35.0036,135.732, null,null],
  ['kawara','京都河原町','きょうとかわらまち','HK86',35.0037633,135.769608,null,null],
  ['demachi','出町柳','でまちやなぎ','KH42',35.0301,135.7731,null,null],
  ['gion','祇園四条','ぎおんしじょう','KH39',35.0037,135.7722,null,null],
  ['seven','七条','しちじょう ななじょう','KH37',34.9895,135.7679,null,null],
];
export const stations = records.map(([id,name,kana,code,lat,lng,fare,ride]) =>
  ({id,name,kana,code,lat,lng,fare,ride,checked}));
export const byId = Object.fromEntries(stations.map(s=>[s.id,s]));
export const lines = [
  {id:'K',name:'烏丸線',color:'#339447',ids:['matsu','kitayama','kita','kura','ima','maru','oike','shijo','gojo','kyoto']},
  {id:'T',name:'東西線',color:'#d84c31',ids:['nijo','castle','oike','city','sanjo','east']},
  {id:'H',name:'阪急',color:'#86254c',ids:['sai','shijo','kawara']},
  {id:'E',name:'京阪',color:'#007d8a',ids:['demachi','sanjo','gion','seven']},
];
export const around = {
  matsu:['工繊大へは1番出口から東へ。4つ目の信号を南へ180m、大学まで約8分。2番出口側に地下駐輪場。市バス4号は松ヶ崎駅前から。','kit','exit','bus'],
  kitayama:['歴彩館へは1番出口から南へ約4分。'],
  shijo:['京都シネマへは2番出口直結。河原町へは四条地下道を東へ。','walk'],
  kawara:['四条河原町バス停から駅までは検索例で徒歩3分。祇園四条へは四条大橋を東へ。','bKawara'],
  demachi:['出町座は5番出口から徒歩5分。市バス4号は出町柳駅前。自転車は田中上柳町の出町柳駐輪場へ。','bus','cycle'],
  kyoto:['市バス4号は京都駅前。ジャンカラは中央口側、T・ジョイは八条口側。','bus'],
  oike:['東西線への乗換は構内移動と次の電車の待ち時間を見込もう。','time'],
};
