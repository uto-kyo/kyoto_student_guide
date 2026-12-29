import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const mini='food-mini-nepal-higashiyama';
const ann='food-new-annapurna-kyoto';
const miniAccess='https://map.yahoo.co.jp/v3/place/RGsuFLhwnWQ';
const annStation='https://timetable.jr-odekake.net/station-timetable/2784011001';
export const shops204=[
 {
  id:mini,area:'east',name:'ミニ・ネパール Dining&Bar',category:'食事',type:'定食',foodType:['定食'],
  lat:35.00979897787251,lng:135.7787136903976,located:'2026-12-29',
  address:'京都市東山区分木町57 ラメール三条1F',
  source:'https://page.line.me/772sjbqi',
  positionSource:'https://tabelog.com/kyoto/A2601/A260301/26038320/dtlmap/',
  position:'店舗の住所と照合した地図上の店の代表点',
  access:'地下鉄東西線 東山駅から徒歩約1分。',accessSource:miniAccess,walk:1,
  hours:'店内で昼夜営業。営業時間と年末年始の例外は店案内を確認。'
 },{
  id:ann,area:'foodarea-umekoji',name:'ニューアンナプルナ 京都店',category:'食事',type:'カレー',foodType:['カレー','定食'],
  lat:34.98796854787729,lng:135.75019985019708,located:'2026-12-29',
  address:'京都市下京区黒門通木津屋橋上る徹宝町395',
  source:'https://annapurna-kyoto.owst.jp/',
  positionSource:'https://tabelog.com/kyoto/A2601/A260101/26044884/dtlmap/',
  position:'店舗の住所と照合した地図上の店の代表点',
  access:'JR京都駅から西側へ。公式店舗案内に徒歩約12分とあるが旧改札名を案内しているため、現在の改札からの徒歩分数は未確認。',accessSource:annStation,walk:null,
  hours:'通常11:00〜23:00（L.O.22:30）、第1火曜休。年末年始・臨時休業は店案内を確認。'
 }];
export const prices204={
 [mini]:confirmed('https://page.line.me/772sjbqi/showcase/1220145701682960/item/1220159521019921','分木町の店公式LINEに掲載の税込額。カジャは白ご飯を使わないネパールの軽食。パニールチリを選んだ場合。ダルバード・配達・学生料金とは別。',[['meal','パニールチリのカジャセット（店内・軽めの食事）',800,'定食']],'2026-12-29'),
 [ann]:confirmed('https://annapurna-kyoto.owst.jp/foods','徹宝町の京都店が掲載する税込の通常店内メニュー。ダルカレー・ライス・サグ炒め・サラダ・1ドリンク付き。キッズ用650円、要予約の別セットや深草・十条の料金とは別。',[['meal','ダルバートセット（通常店内）',890,'カレー']],'2026-12-29')
};
export const transit204=[['tozai','東山',mini,1,miniAccess],['jr','京都',ann,null,annStation]];
