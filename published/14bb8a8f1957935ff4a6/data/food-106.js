import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const rows=[
["karafune-kumano", "east", "からふね屋珈琲 熊野店", "カレー", 35.01816962786702, 135.77817968048254, "京都市左京区聖護院山王町34", "https://karafuneya.jp/shop/", "https://karafuneya.jp/wp/wp-content/uploads/2026/12/2612kumano.pdf#page=8", "7:30〜21:00（L.O.20:30）。臨時変更あり。", "ビーフカレー（店内）", 980, 206, "熊野神社前", null, "熊野店のビーフカレー単品。小学生以上は一人一品以上。セットドリンクや追加トッピングは別料金。喫煙は専用ブース。", "https://tabelog.com/kyoto/A2601/A260302/26004033/dtlmap/", "2026年12月熊野店公式メニュー・税込", null, "2026-12-29"],
["cafe-triangle-ono", "ono", "Café Triangle（カフェ・トライアングル）", "カレー", 34.95993378791487, 135.81228469987042, "京都市山科区勧修寺東出町75 からしだね館1F", "https://karashidane.or.jp/project/job-assistance/cafe-triangle/", "https://karashidane.or.jp/project/job-assistance/cafe-triangle/", "11:00〜17:00（L.O.16:20）、日曜・第3木曜・年末年始休。", "トライアングルカレー（店内）", 750, "tozai", "小野", null, "事業者公式の通常食価格。ドライカレー・チキンカレーや弁当価格とは別。", "https://tabelog.com/kyoto/A2601/A260603/26012003/dtlmap/", "事業者の通常表示額（本文に税込の語なし）"],
["cafe-alza-shiyakusho", "city", "カフェ アルザ（Cafe ALZA）", "定食", 35.01131653786874, 135.7699040804192, "京都市中京区一之船入町537-31", "https://tabelog.com/kyoto/A2601/A260202/26031726/", "https://www.kyoto-shiyakusho-lunch.net/archives/9976", "日替わりの提供時間、臨時休業は店案内を確認。", "日替わりランチ（店内・実注文例）", 900, "tozai", "京都市役所前", null, "2026年8月の現地取材で税込900円。大盛・他の主菜は別。京都市役所前の地上側、徒歩分数は確定しない。", "https://tabelog.com/kyoto/A2601/A260202/26031726/dtlmap/", "2026年8月店内注文額・税込"],
["lighthouse-wakuwaku-suzaku", "nishioji-oike", "ふれあいカフェ わくわく（ライトハウス朱雀）", "定食", 35.00915246, 135.73243871, "京都市中京区西ノ京新建町3 ライトハウス朱雀1F", "https://www.kyoto-lighthouse.or.jp/service/suzaku/wakuwaku/", "https://www.kyoto-lighthouse.or.jp/service/suzaku/wakuwaku/", "平日営業、ランチ11:45〜14:00（事業者案内）。休業や提供状況は施設で確認。", "ランチセット（平日昼・施設併設カフェ）", 500, "tozai", "西大路御池", 5, "事業者公式が案内する地域向け喫茶の通常の一食。デイサービス利用者用の700円食事、トースト400円、ほかの『わくわく』とは別。徒歩5分は施設アクセス案内。", "https://www.mapion.co.jp/phonebook/M51012/26104/88965817_ipcbl/", "公式カフェ表示額（本文に税込の語なし）", [{days:[1,2,3,4,5],opens:705,closes:840}], "2026-12-29"]
];
export const shops106=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices106=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows,menuChecked=checked])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],menuChecked),...(basis?{basis}:{})}]));
export const transit106=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
