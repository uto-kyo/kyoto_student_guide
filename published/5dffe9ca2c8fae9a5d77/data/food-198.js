import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
  {
    "name": "嵐山グランマルシェ 弥栄（千本今出川）",
    "source": "https://arashiyama-grandmarche.jp/access/",
    "address": "京都市上京区今出川通千本西入南上善寺町174",
    "lat": 35.0294289,
    "lng": 135.7411922,
    "menu": "ソースコロッケ丼（店内）",
    "yen": 700,
    "stationSource": "https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu155.htm",
    "priceSource": "https://arashiyama-grandmarche.jp/iyasaka/",
    "key": "iyasaka-senbon-imadegawa",
    "area": "foodarea-kamishichiken",
    "genre": "丼",
    "line": 206,
    "stop": "千本今出川",
    "minutes": 1,
    "positionSource": "https://r.gnavi.co.jp/m98nbs4d0000/map/",
    "position": "現住所の店舗地図にある建物代表点。旧嵐山店舗ではありません。",
    "access": "市バス千本今出川から徒歩約1分（店公式）。",
    "hours": "通常、木〜日12:00〜20:00。月〜水は予約のみ。年末年始・臨時変更は店舗案内で確認。",
    "note": "2026年11月23日付の現店舗公式お品書き。店内の通常税込価格で、ドリンクセット追加300円は任意。月〜水は予約のみのため通常の来店時間には含めない。年末年始の個別営業は未確認。"
  }
];
const id=r=>'food-'+r.key;
export const shops198=rows.map(r=>({id:id(r),area:r.area,name:r.name,category:'食事',type:r.genre,foodType:[r.genre],lat:r.lat,lng:r.lng,located:checked,address:r.address,source:r.source,positionSource:r.positionSource,position:r.position,access:r.access,accessSource:r.stationSource,walk:null,hours:r.hours}));
export const prices198=Object.fromEntries(rows.map(r=>[id(r),confirmed(r.priceSource,r.note,[['meal',r.menu,r.yen,r.genre,[{days:[0,4,5,6],opens:720,closes:1200}]]],checked)]));
export const transit198=rows.map(r=>[r.line,r.stop,id(r),r.minutes,r.stationSource]);
