import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
  [
    "slow-page-bookhome",
    "oike",
    "SLow Page BOOKHOME店",
    35.00685803786887,
    135.76142938038,
    "京都市中京区東洞院通六角下る御射山町262 ウィングス京都1階 BOOKHOME",
    "https://book-home.jp/",
    "https://www.kyoto-shiyakusho-lunch.net/archives/11995",
    "https://tabelog.com/kyoto/A2601/A260202/26046230/dtlmap/",
    "karasuma",
    "烏丸御池",
    5,
    "https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0218.htm",
    "地下鉄烏丸御池駅5番出口から徒歩約5分（施設公式）。",
    "施設公式では8:00〜16:00。サンドはランチ時間帯。年末年始・料理の終了時刻は施設・店案内を確認。",
    "メープルベーコンと玉子焼きのサンドウィッチ（店内・昼）",
    720,
    "2026年12月の店頭実食税込。単品の食事額で、飲み物と会員向け施設料金は別。一般エリアのため入場料・会員登録は不要。施設はキャッシュレス決済のみ。",
    "ウィングス京都／BOOKHOMEの施設代表点。"
  ],
  [
    "kissa-muucho-teramachi",
    "kawara",
    "喫茶 むーちょ。",
    35.00415953787245,
    135.76726968034868,
    "京都市中京区新京極通四条上る中之町565 テルヌーラ内",
    "https://tabelog.com/kyoto/A2601/A260201/26046177/",
    "https://www.kyoto-shiyakusho-lunch.net/archives/11688",
    "https://tabelog.com/kyoto/A2601/A260201/26046177/dtlmap/",
    "hankyu",
    "京都河原町",
    1,
    "https://www.hankyu.co.jp/station/kawaramachi.html",
    "阪急京都河原町駅から徒歩約1分（現地取材）。",
    "水曜のみ不定期、開催日12:00〜17:00の案内。毎週の営業ではないため、店のInstagram（@kissa.muucho）で日付を確認。",
    "ホットサンド＋ホットコーヒー（喫茶営業日）",
    1300,
    "1人1ドリンク制。ハムとチーズのホットサンド700円とホットコーヒー600円の注文例。ミルクは300円、バタートーストは450円。食事にはミニサラダ付き。喫茶営業日のみ。",
    "間借り先を照合した場所の代表点。"
  ]
];
export const shops195=rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions,position])=>({id:'food-'+key,area,name,category:'食事',type:'軽食',foodType:['軽食'],lat,lng,located:checked,address,source,positionSource,position,access,accessSource,walk:null,hours}));
export const prices195=Object.fromEntries(rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource,access,hours,unit,regular,conditions])=>[
  'food-'+key,key==='kissa-muucho-teramachi'?{
    ...confirmed(priceSource,conditions,[
      ['meal',unit,regular,'軽食'],
      ['milk','ホットサンド＋ミルク',1000,'軽食'],
      ['toast','バタートースト＋ミルク',750,'軽食']
    ],'2026-12-29'),basis:'店頭メニュー写真と注文例・税込'
  }:confirmed(priceSource,conditions,[['meal',unit,regular,'軽食']],checked)
]));
export const transit195=rows.map(([key,area,name,lat,lng,address,source,priceSource,positionSource,line,station,minutes,accessSource])=>[line,station,'food-'+key,minutes,accessSource]);
