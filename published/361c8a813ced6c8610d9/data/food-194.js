import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "kitchen-iine-omiya",
    "nijo",
    "キッチンいいね",
    "弁当",
    35.00607295786542,
    135.74904019038078,
    "京都市中京区四坊大宮町184-2 いいねビル1F",
    "https://highrisk.co.jp/contents/restaurant-management/kitcheniine/",
    "https://iine-kyoto.com/bento/",
    "https://tabelog.com/kyoto/A2601/A260203/26045713/dtlmap/",
    "hankyu",
    "大宮",
    3,
    "https://www.hankyu.co.jp/station/omiya.html",
    "阪急大宮駅から北へ徒歩約3分（2026年11月の現地取材）。",
    "店頭は通常11:30〜17:00、L.O.16:30（現地取材）。不定休。年末年始は12月26日〜1月7日休み、1月8日再開。",
    "からあげ弁当（持ち帰り）",
    650,
    "店舗運営者の2026年7月改定後の税込通常価格。ご飯付き。おかずのみ500円や配送条件とは別。公式サイトからの注文は3日前の正午まで。",
    null,
    {
      "from": "2026-12-26",
      "through": "2027-01-07",
      "label": "年末年始休業",
      "source": "https://iine-kyoto.com/news/iine-news-2/"
    }
  ],
  [
    "nuu-kuinabashi",
    "kuinabashi",
    "Cafe＆Bal Nuu.",
    "軽食",
    34.963757977896385,
    135.76187968994438,
    "京都市伏見区竹田久保町20-6 2F",
    "https://nuu-cafe-kyoto.com/",
    "https://nuu-cafe-kyoto.com/menu/",
    "https://tabelog.com/kyoto/A2601/A260601/26044497/dtlmap/",
    "karasuma",
    "くいな橋",
    6,
    "https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0224.htm",
    "地下鉄烏丸線くいな橋駅から徒歩約6分（店舗公式）。",
    "火〜土10:00〜21:00。日・月休。臨時営業は店舗案内を確認。",
    "ぽたま1個と日替わりスープのセット（最安構成）",
    700,
    "店内のセットは税込700円から。ポークたまごおにぎりとスープの軽食。選ぶ具材により加算。単品450円やスイーツセットとは別。",
    [{"days":[2,3,4,5,6],"opens":600,"closes":1260}],
    null
  ],
  [
    "kawama-shokudo-kiyomizu",
    "kiyomizu-gojo",
    "川間食堂",
    "軽食",
    34.99498874787825,
    135.76721507025607,
    "京都市下京区都市町141-2",
    "https://kawama-cafe.owst.jp/",
    "https://kawama-cafe.owst.jp/#food",
    "https://tabelog.com/kyoto/A2601/A260301/26033846/dtlmap/",
    "keihanMain",
    "清水五条",
    3,
    "https://www.keihan.co.jp/traffic/station/161/info.html",
    "京阪本線清水五条駅1番出口から徒歩約3分（店舗公式）。",
    "通常は日月8:00〜17:00、火〜土9:00〜17:00。料理L.O.16:30。臨時営業は公式確認。",
    "キンパ風ライスバーガー（店内・軽食）",
    650,
    "店舗公式の通常税込単品。席料なし。持ち帰り額、セット額、季節限定品は別。",
    [{"days":[0,1],"opens":480,"closes":990},{"days":[2,3,4,5,6],"opens":540,"closes":990}],
    null
  ]
];
export const shops194=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions,service,closure])=>({id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,positionSource,position:'店舗住所と照合した地図上の店の代表点。',access,accessSource,walk:null,hours,...(closure?{closure}:{})}));
export const prices194=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions,service])=>['food-'+key,confirmed(priceSource,conditions,[['meal',unit,regular,genre,service??undefined]],checked)]));
export const transit194=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource])=>[line,station,'food-'+key,minutes,accessSource]);
