import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-29';
const rows=[
  {
    "name": "鳥焼肉 鳥さこ",
    "source": "https://torisako.com/info",
    "address": "京都市北区紫野上御所田町53",
    "lat": 35.04200068784352,
    "lng": 135.75191363074168,
    "menu": "カラアゲ定食（店内・昼営業時）",
    "yen": 800,
    "stationSource": "https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu044.htm",
    "priceSource": "https://tabelog.com/kyoto/A2601/A260503/26029950/dtlmenu/lunch/",
    "key": "torisako-kitaoji-horikawa",
    "area": "kita",
    "genre": "定食",
    "line": 205,
    "stop": "北大路堀川",
    "minutes": 3,
    "positionSource": "https://tabelog.com/kyoto/A2601/A260503/26029950/dtlmap/",
    "position": "当該店舗の建物代表点。",
    "access": "市バス北大路堀川から徒歩約3分、地下鉄北大路駅から徒歩約10分（店案内）。",
    "hours": "店掲載の昼メニューは11:30〜14:00。公式の基本営業時間は夜のみ記載のため、昼営業日・年末年始は来店前に店舗の案内を確認。",
    "note": "2026年11月26日更新の店別通常ランチ税込800円。昼営業日が確定していないため、提供曜日・時間確定の絞り込み対象にはしない。夜メニューのラーメン、お通し、持ち帰りの料金とは別。",
    "channel": "in-store",
    "date": "2026-11-26"
  },
  {
    "name": "リベルテ・パティスリー・ブーランジェリー 京都店",
    "source": "https://libertejapon.com/kyoto/",
    "address": "京都市中京区東洞院通六角下る御射山町273 プラウド京都東洞院1F",
    "lat": 35.00698703706324,
    "lng": 135.76087507921994,
    "menu": "クロックムッシュ（ベーコン・持ち帰り）",
    "yen": 677,
    "stationSource": "https://www.hankyu.co.jp/station/karasuma.html",
    "priceSource": "https://libertejapon.com/kyoto/boulangerie/",
    "key": "liberte-kyoto-rokkaku",
    "area": "shijo",
    "genre": "軽食",
    "line": "hankyu",
    "stop": "烏丸",
    "minutes": 6,
    "positionSource": "https://tabelog.com/kyoto/A2601/A260202/26031295/dtlmap/",
    "position": "当該店舗の建物代表点。清水店ではありません。",
    "access": "阪急京都線 烏丸駅から徒歩約6分（店舗地図の案内）。",
    "hours": "ショップ通常9:00〜19:00。年末年始の営業時間と商品の在庫は店舗案内で確認。",
    "note": "京都店のブーランジェリー公式に掲載の持ち帰り税込677円。店内カフェや京都清水店の税込620円、菓子類、追加ドリンクとは別。",
    "channel": "pickup",
    "date": "2026-12-29"
  }
];
const id=r=>'food-'+r.key;
export const shops200=rows.map(r=>({id:id(r),area:r.area,name:r.name,category:'食事',type:r.genre,foodType:[r.genre],lat:r.lat,lng:r.lng,located:checked,address:r.address,source:r.source,positionSource:r.positionSource,position:r.position,access:r.access,accessSource:r.stationSource,walk:null,hours:r.hours}));
export const prices200=Object.fromEntries(rows.map(r=>[id(r),confirmed(r.priceSource,r.note,[['meal',r.menu,r.yen,r.genre]],checked)]));
export const transit200=rows.map(r=>[r.line,r.stop,id(r),r.minutes,r.stationSource]);
