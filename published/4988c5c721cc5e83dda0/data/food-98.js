import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["sukiya-oshikoji", "oike", "すき家 烏丸押小路店", "丼", 35.01215095603594, 135.75988285518815, "京都市中京区烏丸御池上ル二条殿町538 ヤサカ烏丸御池ビル1F", "https://maps.sukiya.jp/jp/detail/1532.html", "https://www.sukiya.jp/menu/in/gyudon/100100/index.html", "通常4:00〜翌3:00。22:00〜翌5:00は加算対象。", "牛丼 並盛（店内・深夜加算前）", 480, "karasuma", "烏丸御池", 2, "公式通常税込、22〜翌5時は7%加算、店舗差あり。市交通局の1番出口と店舗まで徒歩約2分の公開地図を照合。", "https://map.yahoo.co.jp/v3/place/7KGtviWrQVw/map", "公式全国店内税込"],
["yayoiken-karasuma-oike", "oike", "やよい軒 烏丸御池店", "定食", 35.010611897866475, 135.76140178041797, "京都市中京区東洞院通御池下る笹屋町436-4 永和御池ビル1F", "https://store.yayoiken.com/b/yayoiken/info/2145/", "https://www.yayoiken.com/menu_list/index/26", "通常7:00〜23:00（L.O.22:30）。2027/1/5〜1/9は店舗メンテナンス休業。1/10は10時再開。", "5種の野菜 肉野菜炒め定食（店内）", 990, "karasuma", "烏丸御池", 1, "公式の京都府向け通常税込。3-2出口から徒歩約1分は公開地図。朝食・持帰り・デリバリーとは別。", "https://map.yahoo.co.jp/v3/place/99IIISoyB5U", "店舗からリンクされる京都府用の公式税込"],
["sizuya-karasuma-oike", "oike", "志津屋 烏丸御池店", "パン", 35.01067044786589, 135.75967881041976, "京都市中京区虎屋町地先 地下鉄烏丸御池駅構内（改札内）", "https://www.sizuya.co.jp/shop/karasumaoike.html", "https://www.sizuya.co.jp/menu/sandwich-29.html", "通常7:00〜21:00、1月1日休。改札内販売。", "オリジナルサンド（持ち帰り）", 630, "karasuma", "烏丸御池", null, "公式通常税込のミックスサンド。改札の外からそのまま買えるとは扱わない。喫茶席・入場のみの条件・売切は別。駅構内のため地上の出口経路なし。", "https://tabelog.com/kyoto/A2601/A260202/26018610/dtlmap/", "公式通常持ち帰り税込"],
["seabura-sanjo-karasuma", "oike", "煮干豚骨ラーメン セアブラノ神 三条烏丸店", "ラーメン", 35.00850213706242, 135.76130697923492, "京都市中京区菱屋町33 珠光ビル三条1F", "https://www.seaburanokami.jp/access", "https://www.kyoto-shiyakusho-lunch.net/archives/8899", "昼と夜の営業時間は三条烏丸店の公式案内。", "背脂煮干しそば（店内・掲載例）", 1190, "karasuma", "烏丸御池", 3, "2026年6月リニューアル後の現地税込。改装前slurpの別メニューを流用しない。徒歩3分は公式。", "https://tabelog.com/kyoto/A2601/A260202/26035079/dtlmap/", "リニューアル直後の実食記事税込"],
["toriyasu-oshikoji", "oike", "とり安 烏丸押小路", "丼", 35.01234926845826, 135.75990006685007, "京都市中京区烏丸通押小路角 秋野々町534", "https://tabelog.com/kyoto/A2601/A260202/26003240/", "https://retty.me/area/PRE26/ARE657/SUB10904/100000042672/reports/", "通常は月・火・水・金の昼。売切や年末年始は店案内の確認を。", "からあげ丼（店内・掲載例）", 1300, "karasuma", "烏丸御池", 1, "現地注文の掲載額。親子丼950円などの古い別メニューや昼以外の営業は保証しない。駅徒歩1分は個店掲載。", "https://tabelog.com/kyoto/A2601/A260202/26003240/dtlmap/", "現地注文の掲載額（本文に税込の語なし）"]
];
export const shops98=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='yayoiken-karasuma-oike'?{closure:{from:'2027-01-05',through:'2027-01-09',label:'店舗メンテナンス・1/10は10時再開',source}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices98=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit98=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
