import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "honu-uzumasa",
    "foodarea-uzumasa-west",
    "Cafe Honu（太秦）",
    35.01289370784799,
    135.7078941004785,
    "京都市右京区太秦組石町3-63",
    "https://www.hotpepper.jp/strJ001279391/",
    "https://www.ekiten.jp/shop_57102473/menu/",
    "https://tabelog.com/kyoto/A2601/A260402/26025577/dtlmap/",
    "randenMain",
    "太秦広隆寺",
    1,
    "https://www.keifuku.co.jp/randen_timetable.php",
    "嵐電嵐山本線太秦広隆寺駅から南へ徒歩約1分（店舗掲載）。",
    "通常11:00〜17:00。火曜・木曜、第2・第4日曜休。祝日・臨時営業は店舗案内を確認。",
    "ミックスサンド（店内・軽食）",
    700,
    "店が公開する通常税込価格。サラダは追加200円、飲み物別。近隣の映画村の入場は不要。亀岡の同名店とは別。"
  ],
  [
    "suitofu-demachi",
    "demachi",
    "cafe SUItoFU（スイトフ）",
    35.03019829785804,
    135.77397274060698,
    "京都市左京区田中下柳町3",
    "https://suitofu.com/",
    "https://suitofu.com/menu/",
    "https://tabelog.com/kyoto/A2601/A260302/26041023/dtlmap/",
    "keihan",
    "出町柳",
    2,
    "https://www.keihan.co.jp/traffic/station/180/info.html",
    "京阪・叡電出町柳駅6番出口から徒歩約2分（店舗公式）。",
    "カフェは通常10:00〜15:00（L.O.14:30）。水〜日は16:00〜21:00の営業も案内。不定休・臨時営業と料理の提供時間は店舗で確認。",
    "たまごサンド（通常サイズ、店内）",
    850,
    "現行公式メニューと当該店が公開する税込メニューが同額。たまごサンドのハーフ550円やドリンク値引きは別。"
  ]
];
export const shops196=rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions])=>({id:'food-'+key,area,name,category:'食事',type:'軽食',foodType:['軽食'],lat,lng,located:checked,address,source,positionSource,position:'店舗住所と照合した地図上の店の代表点。',access,accessSource,walk:null,hours}));
export const prices196=Object.fromEntries(rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions])=>['food-'+key,confirmed(priceSource,conditions,[['meal',unit,regular,'軽食']],checked)]));
export const transit196=rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource])=>[line,station,'food-'+key,minutes,accessSource]);
