import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const priceSource='https://kitchen-origin.toshu.co.jp/detailm4bhiborxtat3dah?area=west';
const conditions='持ち帰り1個。西日本公式の標準価格は税込399.60円（予算比較では約400円）。店別の取扱・会計、複数購入時の端数は店頭優先。宅配や冷凍食品ではありません。';
const stores=[["origin-kyoto-family","sai","オリジンデリカ イオン京都西店",35.0044459,135.7209849,"京都市右京区山ノ内池尻町1-1 イオン京都西（京都ファミリー）","6117","8:00〜22:00。元日9:00開店の公式案内あり。","hankyu","西院",10,"https://kyotofamily.com/access/","京都ファミリーの施設代表点。オリジン売場は館内案内を参照。","市バス四条葛野大路停留所前"],["origin-aeon-gojo","sai","キッチンオリジン イオン京都五条店",34.99753,135.72697,"京都市右京区西院追分町25-1 イオンモール京都五条","989","9:00〜23:00。弁当等の注文は21:00まで。","hankyu","西京極",15,"https://kyotogojo.aeonmall.jp/access","イオンモール京都五条の施設代表点。オリジン売場は館内案内を参照。","市バス中ノ橋五条停留所からは施設公式案内を参照"],["origin-nagitsuji","nagitsuji","オリジンデリカ イオンフードスタイル山科椥辻店",34.973414,135.815983,"京都市山科区椥辻草海道町15-1 イオンフードスタイル山科椥辻","6145","通常9:00〜21:50。元日などは施設公式の営業案内を優先。","tozai","椥辻",2,"https://www.aeontown.co.jp/yamashinanagitsuji/access/","イオンタウン山科椥辻の施設代表点。オリジン売場は1階。","京阪バス椥辻停留所から施設まで徒歩2分"]];
const storeUrl=code=>'https://shop.toshu.co.jp/toshu/spot/detail?code='+code;
export const shops178=stores.map(([key,area,name,lat,lng,address,code,hours,service,stop,minutes,accessUrl,position,via])=>({
  id:'food-'+key,area,name,category:'食事',type:'弁当',foodType:['弁当'],lat,lng,located:checked,address,
  source:storeUrl(code),hours,position,positionSource:accessUrl,
  access:stop+'駅から施設まで徒歩'+minutes+'分。'+via+'。館内移動は別。',walk:null
}));
export const prices178=Object.fromEntries(stores.map(([key])=>{
  const p=confirmed(priceSource,conditions,[['meal','タルタルのり弁当（持ち帰り）',400,'弁当']],checked);
  p.items[0].serviceUnknown=true;
  return ['food-'+key,{...p,basis:'支店リンクの西日本公式標準税込価格・単品目安'}];
}));
export const transit178=stores.map(([key,area,name,lat,lng,address,code,hours,service,stop,minutes,accessUrl,position,via])=>
  [service,stop,'food-'+key,minutes,accessUrl,via+'／施設入口まで、館内移動別']);

shops178.push({...{"id":"food-hokka-nishioji-nanajo","area":"foodarea-nishioji-south","name":"ほっかほっか亭 西大路七条店","category":"食事","type":"弁当","foodType":["弁当"],"lat":34.989352347870415,"lng":135.73137025022427,"address":"京都市下京区西七条北衣田町13-29 ブランシェ八甲1F","source":"https://store.hokkahokka-tei.jp/store/260108","hours":"通常9:00〜21:30。年末年始や売切れは店舗公式を確認。","position":"店舗名と住所を照合した売場の代表点。","positionSource":"https://tabelog.com/kyoto/A2601/A260604/26024099/dtlmap/","access":"市バス202号系統 西大路七条。停留所からの徒歩分は未確認。JR西大路駅からは徒歩13分（公式支店案内）。","walk":null},located:checked});
prices178['food-hokka-nishioji-nanajo']={...confirmed('https://www.hht-kyoto-shiga-co.jp/16564881509697','店頭持ち帰り。京滋地区公式の通常税込価格。店別の取扱・価格例外や配達料金は別。',[['meal','のり弁当（持ち帰り）',530,'弁当']],checked),basis:'地区公式の通常税込価格'};
prices178['food-hokka-nishioji-nanajo'].items[0].serviceUnknown=true;
transit178.push([202,'西大路七条','food-hokka-nishioji-nanajo',null,'https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu237.htm','JR西大路駅から公式案内で徒歩13分（市バス停からの分数は未確認）']);
