import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/';
const manben=tb+'A2601/A260302/26039932/';
const enen=tb+'A2601/A260302/26000500/';
const amau=tb+'A2601/A260503/26041576/';
const zino='https://kyotocafezino.com/';
const zinoShop=zino+'%E5%BA%97%E8%88%97%E6%83%85%E5%A0%B1';
const tavola='https://www.tavolakyoto.com/';
const kokon='https://kokon-fujiya.jp/';
const aya='https://foodplace.jp/ayahana/';
const sae='https://saemon-kyoto.com/';
const emi='https://emifuku.jp/';
const all=[0,1,2,3,4,5,6];
const meal=(name,price,kind,days,opens,closes)=>['meal',name,price,kind,...(days?[[{days,opens,closes}]]:[])];
const rows=[
  {
    id:'food-kokon-fujiya-kibune',area:'foodarea-eizan-kurama',name:'古今藤や',type:'軽食',
    address:'京都市左京区鞍馬貴船町16',lat:35.11351479780078,lng:135.7603430514581,
    source:kokon,positionSource:tb+'A2601/A260502/26031201/dtlmap/',accessSource:kokon+'c-reservepolicy.html',
    route:['eizanKurama','貴船口',15],
    access:'叡電 貴船口駅から徒歩約15分。京都バス33系統貴船行で三本杉 古今藤や前下車すぐ（店公式）。',
    hours:'通常11:00〜（L.O.18:00）、不定休。店舗掲載では分煙・喫煙スペースあり。年末年始の個別営業は未確認。',
    menu:kokon+'c-menu.html',item:meal('そうめん（店内・単品）',700,'軽食',all,660,1080),
    note:'店公式の食事欄の通常税込。鮎付き1,500円のセットや茶そばとは別。2026年10月以降は通常予約不要と店が案内。'
  },
  {
    id:'food-emifuku-demachi',area:'demachi',name:'京お好み焼き 笑福',type:'うどん',
    address:'京都市左京区田中下柳町13',lat:35.02869580835047,lng:135.77322626304206,
    source:emi,positionSource:tb+'A2601/A260302/26029014/dtlmap/',accessSource:emi+'access/',
    route:['eizan','出町柳',2],
    access:'叡電・京阪 出町柳駅から徒歩2分。',
    hours:'昼12:15〜14:30（L.O.14:00）。不定休、営業案内を来店前に確認。全面禁煙。年末年始の個別営業は未確認。',
    menu:'https://www.hotpepper.jp/strJ001213981/food/',item:meal('豚焼うどん（店内・単品）',930,'うどん',all,735,840),
    note:'店公式と2026年4月更新の店舗提供メニューで一致する通常税込。豚玉・豚焼きそばは別商品。夜の提供・追加条件はここでは扱いません。'
  },
  {
    id:'food-enen-oharaguchi',area:'demachi',name:'中国菜 燕燕',type:'定食',
    address:'京都市上京区今出川通寺町西入ル大原口町211 1F',lat:35.02929036175141,lng:135.76720201375875,
    source:enen,positionSource:enen+'dtlmap/',accessSource:enen+'dtlmap/',
    route:['keihan','出町柳',6],
    access:'叡電 出町柳駅・京阪 出町柳駅3番出口から賀茂大橋を渡って今出川通を西へ徒歩約6分。',
    hours:'通常昼11:00〜14:30、木曜休。全席禁煙。年末年始・春節に休業あり、具体日は店案内を確認。',
    menu:enen+'dtlmenu/lunch/',item:meal('A 日替わりセット（平日・店内）',1000,'定食',[1,2,3,5],660,870),
    note:'店舗提供の2026年11月更新メニューの通常税込。主菜・サラダ・漬物・スープ・ごはん・デザート・中国茶。祝日や追加の小碗、予約コースは別。'
  },
  {
    id:'food-amau-murasakino',area:'kita',name:'amau（アマウ）',type:'洋食',
    address:'京都市北区紫野雲林院町90-4 大徳寺アパート1F',lat:35.039395072485796,lng:135.74890667905623,
    source:amau,positionSource:amau+'dtlmap/',accessSource:'https://retty.me/area/PRE26/ARE115/SUB47602/100001752265/59574749/',
    route:['karasuma','鞍馬口',15],
    access:'地下鉄烏丸線 鞍馬口駅から徒歩約15分。堀川北大路交差点からは徒歩約3分、若宮神社前。',
    hours:'木曜休。通常の夕食18:00〜22:00。全席禁煙。昼の営業曜日や年末年始は店案内を確認。',
    menu:amau+'dtlmenu/',item:meal('フレッシュトマトのスパゲッティ（店内・単品）',1000,'洋食',[0,1,2,3,5,6],1080,1320),
    note:'店舗提供メニューの通常税込。前菜付きの日替わり昼セット・予約コースとは別。'
  },
  {
    id:'food-tavola-yoshida',area:'demachi',name:'イタリア割烹 TAVOLA',type:'洋食',
    address:'京都市左京区吉田泉殿町63-7',lat:35.027880805735805,lng:135.77544023737812,
    source:tavola,positionSource:tb+'A2601/A260302/26002967/dtlmap/',accessSource:tb+'A2601/A260302/26002967/dtlmap/',
    route:['keihan','出町柳',6],
    access:'京阪 出町柳駅から徒歩約6分。吉田泉殿町の一軒家の1階。',
    hours:'通常、祝日を除く水・金の昼11:30〜14:00（L.O.13:40）。カウンターは予約不可、現金。全席禁煙。年末年始の通常ランチは未確認。',
    menu:tavola,item:meal('1階のパスタランチ（平日水・金）',1100,'洋食',[3,5],690,820),
    note:'公式の現金価格で税・サービス料込み。選べるパスタ、サラダ、バゲット。1階のみ。2階の予約コース・年末特別コースは別。'
  },
  {
    id:'food-saemon-hiragino',area:'foodarea-kamigamo',name:'佐右衛門カフェ',type:'パン',
    address:'京都市北区上賀茂柊谷町12',lat:35.075037297819954,lng:135.74379731108107,
    source:sae+'cafe',positionSource:tb+'A2601/A260503/26030427/dtlmap/',accessSource:tb+'A2601/A260503/26030427/dtlmap/',
    route:['cityBusToku37','柊野',3],
    access:'地下鉄北大路駅の北大路バスターミナルから市バス特37号系統の大宮交通公園・西賀茂車庫・柊野行きに乗り、柊野停留所から徒歩約3分。通常の37号系統とは別。',
    hours:'通常11:00〜17:00。月・火、第2日曜休。全席禁煙。犬同伴可との運営案内あり。年末年始は店案内を確認。',
    menu:sae+'cafe',item:meal('朝採れ野菜のフォカッチャサンド（きゅうりとビアソーセージ）',1100,'パン',[3,4,5,6],660,1020),
    note:'農園・運営公式のカフェメニューの通常税込。古い500円カレーとは別。第2日曜休と混同しないよう日曜を指定時間検索から除外。'
  },
  {
    id:'food-zino-murasakino',area:'kita',name:'かふぇじーの',type:'パン',
    address:'京都市北区紫野西野町9-1 山元マンション1F',lat:35.04103863784094,lng:135.74185288073915,
    source:zino,positionSource:zinoShop,accessSource:zinoShop,
    route:[206,'船岡山',null],
    access:'市バス 船岡山下車すぐ。地下鉄北大路駅からは距離があるため、バスが便利。',
    hours:'日・月・火・金・土は12:00、木は13:00から。通常L.O.18:30、水曜休、紙巻き・電子たばことも店内禁煙。年末年始は店案内を確認。',
    menu:zino+'menu/',item:meal('トマトと卵のサンドセット（店内）',1200,'パン',[0,1,2,4,5,6],780,1110),
    note:'公式のお食事欄の通常税込。具入りサンドとコーヒー。提供は終日で、検索は木曜開店にも合う13:00以降に限定。甘いトースト・飲み物単品は別。'
  },
  {
    id:'food-ayahana-shizuichi',area:'foodarea-eizan-kurama',name:'AYAHANA',type:'洋食',
    address:'京都市左京区静市野中町172-1',lat:35.093451487814946,lng:135.76480375125234,
    source:aya,positionSource:tb+'A2601/A260502/26034996/dtlmap/',accessSource:aya+'access',
    route:['eizanKurama','市原',10],
    access:'叡電鞍馬線 市原駅・二ノ瀬駅のどちらからも約800m、徒歩10分。',
    hours:'通常水〜日11:30〜17:00。月・火休（祝日は営業案内）。店内禁煙、テラス喫煙可。年末年始は店案内を確認。',
    menu:aya+'static/menu/1',item:meal('生パスタ カルボナーラ（昼・店内単品）',1350,'洋食',[0,3,4,5,6],690,1020),
    note:'店舗公式の通常税込。サラダセット、持ち帰り容器代、17時以降の予約・席料は別。昼の利用で案内。'
  },

];
export const shops215=rows.map(({route,menu,item,note,exception,...p})=>({...p,walk:typeof route[0]==='string'&&!route[0].startsWith('cityBus')?route[2]:null,category:'食事',foodType:[p.type],located:checked,position:'当該店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices215=Object.fromEntries(rows.map(({id,menu,item,note,exception})=>{ const p=confirmed(menu,note,[item],checked); if(exception)p.items[0].serviceException=exception; return [id,p]; }));
export const transit215=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
