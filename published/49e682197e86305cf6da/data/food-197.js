import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
  {
    "name": "天ぷら和食処 四六時中 京都醍醐店",
    "source": "https://www.aeoneaheart.co.jp/shops/213",
    "address": "京都市伏見区醍醐高畑町30-1 パセオ・ダイゴロー西館3F",
    "lat": 34.95125567791982,
    "lng": 135.81052237978398,
    "menu": "このは丼（持ち帰り）",
    "yen": 745,
    "stationSource": "https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0125.htm",
    "priceSource": "https://www.paseo-daigoro.co.jp/news/shop_005682.html",
    "key": "shiroku-daigo",
    "area": "foodarea-daigo-ishida",
    "genre": "丼",
    "line": "tozai",
    "stop": "醍醐",
    "minutes": null,
    "positionSource": "https://tabelog.com/kyoto/A2601/A260602/26018897/dtlmap/",
    "position": "パセオ・ダイゴロー西館の施設代表点。3階の正確な入口位置ではありません。",
    "access": "地下鉄東西線 醍醐駅直結のパセオ・ダイゴロー西館3階。店頭までの徒歩分数は未確認。",
    "hours": "通常10:30〜21:00（L.O.20:30、施設公式）。店頭受取時間・年末年始は店舗案内を確認。",
    "note": "当該店の公式持ち帰り案内に載る通常の税込価格。曜日で価格が異なるお手頃天丼、店内、宅配とは別。"
  },
  {
    "name": "自家製麺 杵屋 京都パセオダイゴロー店",
    "source": "https://gourmet-kineya.co.jp/index.php/search/319",
    "address": "京都市伏見区醍醐高畑町30-1 パセオ・ダイゴロー西館3F",
    "lat": 34.95105445791988,
    "lng": 135.8103360597821,
    "menu": "かつ丼（持ち帰り）",
    "yen": 720,
    "stationSource": "https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0125.htm",
    "priceSource": "https://www.paseo-daigoro.co.jp/news/shop_006049.html",
    "key": "kineya-paseo-daigo",
    "area": "foodarea-daigo-ishida",
    "genre": "丼",
    "line": "tozai",
    "stop": "醍醐",
    "minutes": null,
    "positionSource": "https://tabelog.com/kyoto/A2601/A260602/26008443/dtlmap/",
    "position": "パセオ・ダイゴロー西館の施設代表点。3階の正確な入口位置ではありません。",
    "access": "地下鉄東西線 醍醐駅直結のパセオ・ダイゴロー西館3階。店頭までの徒歩分数は未確認。",
    "hours": "通常11:00〜21:00（L.O.20:30、施設公式）。店頭受取時間・年末年始は店舗案内を確認。",
    "note": "施設が掲出する当該支店の店頭持ち帰り税込価格。かつ丼定食・店内価格・配達とは別。"
  },
  {
    "name": "花たぬき 梅津店",
    "source": "https://hanatanuki.jp/hanatanuki-umezu/",
    "address": "京都市右京区梅津南町1-4",
    "lat": 35.0000669,
    "lng": 135.704618,
    "menu": "豚玉（持ち帰り、容器代込み）",
    "yen": 920,
    "stationSource": "https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu413.htm",
    "priceSource": "https://www.hotpepper.jp/strJ000963818/takeout/",
    "key": "hanatanuki-umezu",
    "area": "foodarea-umezu",
    "genre": "お好み焼き",
    "line": 3,
    "stop": "梅津段町",
    "minutes": 5,
    "positionSource": "https://hanatanuki.jp/hanatanuki-umezu/",
    "position": "店舗公式地図の建物代表点。",
    "access": "京都市バス 梅津段町から南へ徒歩約5分（店案内）。",
    "hours": "公式では通常17:00からの営業、月曜定休。店頭受取時間・祝日や年末年始の変更は店舗案内を確認。",
    "note": "店頭の持ち帰り専用。店舗の2026年11月27日更新表で豚玉税込890円＋必須の容器代30円＝920円。店内、宅配、旧価格777円とは別。"
  }
];
const id=r=>'food-'+r.key;
export const shops197=rows.map(r=>({id:id(r),area:r.area,name:r.name,category:'食事',type:r.genre,foodType:[r.genre],lat:r.lat,lng:r.lng,located:checked,address:r.address,source:r.source,positionSource:r.positionSource,position:r.position,access:r.access,accessSource:r.stationSource,walk:null,hours:r.hours}));
export const prices197=Object.fromEntries(rows.map(r=>[id(r),confirmed(r.priceSource,r.note,[['meal',r.menu,r.yen,r.genre]],checked)]));
export const transit197=rows.map(r=>[r.line,r.stop,id(r),r.minutes,r.stationSource]);
