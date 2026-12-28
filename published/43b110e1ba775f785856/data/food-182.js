import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "sizuya-demachi",
    "demachi",
    "志津屋 叡電出町柳店",
    35.03046870785759,
    135.77310196061035,
    "京都市左京区賀茂大橋東詰 叡山電車出町柳駅構内",
    "https://www.sizuya.co.jp/shop/demachi.html",
    "https://www.sizuya.co.jp/menu/sandwich-28.html",
    "通常7:00〜20:00、12/31休。持ち帰り専門。",
    "カツミックスサンド（持ち帰り）",
    660,
    "eizan",
    "出町柳",
    null,
    "叡山電鉄 出町柳駅構内。座席なし。",
    "https://tabelog.com/kyoto/A2601/A260302/26018670/dtlmap/",
    "支店公式がカツミックスサンドの取扱を明記。公式メニューの通常税込。",
    "軽食",
    [
      "2026-12-31",
      "2026-12-31"
    ]
  ],
  [
    "sizuya-rakuhoku",
    "foodarea-takano",
    "志津屋 洛北阪急スクエア店",
    35.04110481,
    135.7790069,
    "京都市左京区高野西開町36 洛北阪急スクエア内",
    "https://www.sizuya.co.jp/shop/rakuhoku.html",
    "https://www.sizuya.co.jp/menu/sandwich-28.html",
    "通常10:00〜21:00、1/1は休。持ち帰り専門。",
    "カツミックスサンド（持ち帰り）",
    660,
    206,
    "高野橋東詰",
    null,
    "市バス206号系統ほか 高野橋東詰（洛北阪急スクエア前）。",
    "https://www.mapion.co.jp/phonebook/M02046/26103/22630593908/",
    "支店公式がビーフカツとのミックスサンドを紹介。公式メニューの通常税込。",
    "軽食",
    [
      "2027-01-01",
      "2027-01-01"
    ]
  ],
  [
    "sizuya-horikawa",
    "castle",
    "志津屋 堀川店",
    35.0171552378591,
    135.75127707049117,
    "京都市上京区下堀川町146 デイリーカナートイズミヤ堀川丸太町店内",
    "https://www.sizuya.co.jp/shop/horikawa.html",
    "https://www.sizuya.co.jp/menu/sandwich-34.html",
    "通常9:00〜22:00、1/1〜1/2休。持ち帰り専門。",
    "カスクート（持ち帰り）",
    500,
    9,
    "堀川丸太町",
    null,
    "市バス9号系統ほか 堀川丸太町。徒歩分数は未確認。",
    "https://tabelog.com/kyoto/A2601/A260203/26027781/dtlmap/",
    "支店公式がカスクートを紹介。ハムとチーズのバゲットサンド、公式メニュー通常税込。",
    "軽食",
    [
      "2027-01-01",
      "2027-01-02"
    ]
  ],
  [
    "litopa-pizza-kisshoin",
    "foodarea-kisshoin",
    "スイーツ＆ピザパン リトパ 吉祥院本店",
    34.971014537880635,
    135.72687078004222,
    "京都市南区吉祥院這登西町28 KOMANOビル1階",
    "https://www.litopa.com/sweets-pizzapan",
    "https://www.litopa.com/wp-content/uploads/2026/10/litopa-menu.png",
    "通常11:00〜18:00（売り切れ次第終了）、日・月休。持ち帰り専門。",
    "ペパロニサラミピザ（直径21cm・持ち帰り）",
    698,
    84,
    "吉祥院壱ノ段町",
    null,
    "市バス84号系統 吉祥院壱ノ段町。徒歩分数は未確認。",
    "https://tabelog.com/kyoto/A2601/A260604/26043933/dtlmap/",
    "吉祥院本店と墨染店を案内する店舗公式の持ち帰りピザ税込。小さいピザパンや宅配メニューと別。",
    "洋食",
    null
  ],
  [
    "litopa-pizza-sumizome",
    "foodarea-sumizome",
    "スイーツ＆ピザパン リトパ 墨染店",
    34.948480737908575,
    135.76967537978456,
    "京都市伏見区深草北新町654-1 ロアーヌ",
    "https://www.litopa.com/sweets-pizzapan",
    "https://www.litopa.com/wp-content/uploads/2026/10/litopa-menu.png",
    "通常11:00〜18:00（売り切れ次第終了）、日・月休。持ち帰り専門。",
    "ペパロニサラミピザ（直径21cm・持ち帰り）",
    698,
    "keihanMain",
    "墨染",
    2,
    "京阪墨染駅から徒歩約2分（現地取材）。",
    "https://tabelog.com/kyoto/A2601/A260601/26046079/dtlmap/",
    "公式メニューの持ち帰りピザ税込。吉祥院本店と別支店。小さいピザパンや宅配メニューと別。",
    "洋食",
    null
  ]
];

export const shops182=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,yen,service,stop,minutes,access,positionSource,note,genre,closure])=>({id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,positionSource,position:key==='litopa-pizza-kisshoin'?'店舗公式住所と同じ建物の代表点。店舗入口の実測ではありません。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',access,walk:null,...(closure?{closure:{from:closure[0],through:closure[1],label:'店舗公式の年末年始休業',source}}:{})}));
export const prices182=Object.fromEntries(rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,yen,service,stop,minutes,access,positionSource,note,genre])=>['food-'+key,{...confirmed(menu,note,[['meal',meal,yen,genre]],checked),basis:'公式メニューの通常持ち帰り税込'}]));
export const transit182=rows.map(([key,area,name,lat,lng,address,source,menu,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
