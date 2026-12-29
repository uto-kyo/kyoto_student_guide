import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "ohsho-kyoto-higashi-inter",
    "higashino",
    "餃子の王将 京都東インター店",
    34.9814778079034,
    135.81925416008315,
    "京都市山科区東野北井ノ上町6-16",
    "https://map.ohsho.co.jp/b/ohsho/info/1184/",
    "https://www.ohsho.co.jp/menu/west/post_395.html",
    "通常11:00〜22:30（L.O.22:00）。年末年始は公式店舗案内。",
    "炒飯（店内）",
    638,
    "tozai",
    "東野",
    4,
    "地下鉄東西線 東野駅から徒歩約4分（店舗掲載の交通案内）。",
    "https://tabelog.com/kyoto/A2601/A260603/26006291/dtlmap/",
    "関西の通常店内公式税込。持ち帰り価格・容器代とは別。"
  ],
  [
    "gyoza-ohsho-karasuma-oike",
    "oike",
    "GYOZA OHSHO 烏丸御池店",
    35.010513577865645,
    135.75857891041895,
    "京都市中京区両替町通姉小路上ル龍池町430",
    "https://map.ohsho.co.jp/b/ohsho/info/1458/",
    "https://r.gnavi.co.jp/3jd8ucpa0000/menu10/",
    "通常11:00〜23:00（L.O.22:30）。年末年始は公式店舗案内。",
    "炒飯（店内）",
    638,
    "karasuma",
    "烏丸御池",
    null,
    "地下鉄烏丸線・東西線 烏丸御池駅。徒歩分数は未確認。",
    "https://tabelog.com/kyoto/A2601/A260202/26027053/dtlmap/",
    "当該店舗掲載と関西公式通常価格はいずれも638円。持ち帰り・容器代とは別。"
  ]
];

export const shops181=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes,access,positionSource])=>({id:'food-'+key,area,name,category:'食事',type:'中華',foodType:['中華'],lat,lng,located:checked,address,source,hours,positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',access,walk:null}));
export const prices181=Object.fromEntries(rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes,access,positionSource,note,lunch])=>{
 const q=confirmed(menu,note,[['meal',meal,amount,'中華']],checked);
 if(lunch)q.items[0].serviceUnknown=true;
 return ['food-'+key,{...q,basis:'支店公式メニューの通常税込'}];
}));
export const transit181=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
