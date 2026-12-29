// © OpenStreetMap contributors (ODbL). 建物の外接矩形中心。入口・館内の移動は未照合。
import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-26';
export const shops10=[],prices10={};
function add(key,area,name,address,[osmId,lat,lng],foodType,source,hours,access,price){
  const id='food-'+key;
  shops10.push({id,area,name,address:'京都市左京区'+address,category:'食事',type:foodType[0],foodType,
    osmId,lat,lng,located:checked,source,hours,access,walk:null});
  prices10[id]={checked,price:null,regular:null,surcharge:null,perks:[],...price};
}
add('minamoto','kita','そば・うどん処 みなもと','下鴨上川原町2',
  ['w1100799967',35.0439424,135.7634896],['うどん','丼'],
  'https://a-dos.ne.jp/gourmet/minamoto/index.html','11:30〜翌1:00',
  '北大路橋東詰の北側。市バス「植物園前」から徒歩1分（店の案内）。',
  {unit:'衣笠丼',basis:'店舗案内・価格未確認',
    conditions:'きつねうどんや衣笠丼を掲載。通常の単品価格は店頭でご確認ください。'});

add('shiomi-tonton','matsu','塩見家 とんとん','下鴨東本町28-9',
  ['w1112241868',35.04389065,135.7736051],['中華','丼'],
  'https://page.line.me/tjl1645z','平日11:30〜15:00・17:00〜21:00、土日11:30〜21:00。木曜休（木曜が祝日なら水曜休）',
  '市バス「下鴨東本町」下車。徒歩分数は未確認。',
  {unit:'天津飯',basis:'店舗掲載メニュー・税込（資料間で相違）',
    conditions:'食べログの店舗掲載額と、ヒトサラの天津飯・炒飯各800円が異なります。現行価格は店頭でご確認ください。',
    evidence:{kind:'conflict',amount:770,genre:'丼',asOf:'2026-05-15',
      source:'https://tabelog.com/kyoto/A2601/A260503/26024237/dtlmenu/',
      alternate:'https://hitosara.com/0031255552/food.html',more:[['ヤキメシ',770,'中華']]}});

add('maru-rakuhoku','matsu','丸亀製麺 洛北阪急スクエア店','高野西開町36 洛北阪急スクエア2階',
  ['w153529789',35.04087315,135.7791094],['うどん'],
  'https://stores.marugame.com/111262','通常10:00〜21:00（L.O.20:30）。12/31は20時閉店、1/1〜2は休館。',
  '市バス「高野橋東詰」から施設まで徒歩1分（施設案内）。2階フードコートまでの館内移動は別途。',
  confirmed('https://stores.marugame.com/111262','支店の「うどんメニュー」で店内の並を確認。持ち帰りは別途容器代50円。',
    [['meal','きつねうどん（並）',590,'うどん']],'2026-12-29'));
shops10.find(p=>p.id==='food-maru-rakuhoku').closure={from:'2027-01-01',through:'2027-01-02',label:'施設休館',
  source:'https://hankyu-square.jp/event/detail.html?id=11478'};
