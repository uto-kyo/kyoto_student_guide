import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "seisyuan-arashiyama",
    "foodarea-arashiyama-town",
    "かづら野 清修庵 嵐山店",
    35.01386650783804,
    135.67860725050886,
    "京都市右京区嵯峨天龍寺造路町37-1 三十六峰かづら野2階",
    "https://kaduranoarashiyamaten.owst.jp/map",
    "https://kaduranoarashiyamaten.owst.jp/foods",
    "通常10:00〜16:30（料理L.O.16:00）。",
    "ざるそば（単品）",
    935,
    "randenMain",
    "嵐山",
    2,
    "嵐電嵐山本線 嵐山駅から徒歩約2分（支店公式。掲載媒体により徒歩表記差あり）。",
    "https://tabelog.com/kyoto/A2601/A260403/26007721/dtlmap/",
    "店舗の現行料理欄の税込。旧ギャラリーの880円ではなく現行メニューの935円。"
  ],
  [
    "seisyuan-kiyomizu",
    "kiyomizu-gojo",
    "清修庵 清水店",
    34.9963286370762,
    135.78036117909863,
    "京都市東山区清水2丁目211-4 三十六峰清水店2階",
    "https://kiyomizuten.owst.jp/map",
    "https://kiyomizuten.owst.jp/foods",
    "営業時間・臨時変更は店舗公式案内。",
    "ざるそば（単品）",
    935,
    206,
    "清水道",
    null,
    "市バス206号系統ほか 清水道。停留所からの徒歩分数は未確認。",
    "https://tabelog.com/kyoto/A2601/A260301/26026928/dtlmap/",
    "店舗の現行料理欄の通常単品税込。"
  ],
  [
    "seisyuan-suina",
    "shijo",
    "蕎麦酒場 清修庵 烏丸SUINA室町店",
    35.003469467870026,
    135.758304090348,
    "京都市下京区函谷鉾町78 SUINA室町B1階",
    "https://sobasakaba.owst.jp/",
    "https://sobasakaba.owst.jp/#lunch",
    "通常の昼メニュー。提供時間・年末年始は店舗案内。",
    "ミニ釜揚げしらす丼ランチ（かけそば・小鉢付き）",
    913,
    "hankyu",
    "烏丸",
    null,
    "阪急烏丸駅・地下鉄四条駅から直結（店舗公式）。",
    "https://tabelog.com/kyoto/A2601/A260201/26032036/dtlmap/",
    "該当支店公式ランチ税込。夜の単品・コースと別。",
    true
  ]
];

export const shops180=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes,access,positionSource])=>({id:'food-'+key,area,name,category:'食事',type:'そば',foodType:['そば'],lat,lng,located:checked,address,source,hours,positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',access,walk:null}));
export const prices180=Object.fromEntries(rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes,access,positionSource,note,lunch])=>{
 const q=confirmed(menu,note,[['meal',meal,amount,'そば']],checked);
 if(lunch)q.items[0].serviceUnknown=true;
 return ['food-'+key,{...q,basis:'支店公式メニューの通常税込'}];
}));
export const transit180=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,amount,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
