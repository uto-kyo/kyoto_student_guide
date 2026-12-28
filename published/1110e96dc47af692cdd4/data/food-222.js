import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const u=tb+'A260604/26024867/';
const g=tb+'A260601/26011173/';
const k=tb+'A260601/26033108/';
const o=tb+'A260604/26027479/';
const e=tb+'A260101/26043524/';
const a='https://www.kyoto-avanti.com/guide/floor_b1f_detail.html?id=';
const ks='https://tamazo.tank.jp/info/tegalog.cgi?postid=98';
const wo=(days,opens,closes)=>({days,opens,closes});
const all=[0,1,2,3,4,5,6];
const rows=[
  {
    id:'food-gonsaku-fushimi',area:'foodarea-fukakusa',name:'艮作（ごんさく）',type:'うどん',
    address:'京都市伏見区深草善導寺町3-29',lat:34.94649002790666,lng:135.75972118977145,
    source:'https://kyo-kenko.city.kyoto.lg.jp/support/37042/',positionSource:g+'dtlmap/',accessSource:g+'dtlmap/',
    route:['kintetsuKyoto','伏見',2],access:'近鉄京都線 伏見駅から徒歩約2分（掲載142m）。伏見稲荷駅とは別。',
    hours:'店舗掲載では水～土11:00～22:00、日・祝11:00～21:30。月・火休、全席禁煙。年末年始や中休みは最新案内を確認。',
    menu:img+'389130/640x640_rect_ac68289259c05acac6022e5e2fea81cb.jpg',
    item:['meal','きつねうどん（温・店内）',600,'うどん'],
    note:'2026年秋の店頭通常お品書きの一般向け表示額（写真に「税込」の明記なし）。温かいうどんと冷たい麺やセットは別。'
  },
  {
    id:'food-kenbunroku-avanti',area:'foodarea-kujo-east',name:'海鮮居酒屋 見聞録 京都アバンティ店',type:'丼',
    address:'京都市南区東九条西山王町31 京都アバンティB1F 見聞録',lat:34.98370039417521,lng:135.76023552470375,
    source:a+'284',positionSource:a+'284',accessSource:a+'284',
    route:['jr','京都',3],access:'JR京都駅八条口から徒歩約3分。京都アバンティ地下1階。',
    hours:'公式のランチ11:00～14:00。全席禁煙。施設の年末年始・特別営業に注意。',
    menu:'https://www.hotpepper.jp/strJ000019048/lunch/',
    item:['meal','親子丼（昼・店内）',680,'丼',[wo(all,660,840)]],
    note:'2026年7月更新の店舗提供税込ランチと同年秋の現物が一致。汁物・小鉢・漬物付き。夜の居酒屋営業・お通しなどとは別で、掲載額は昼の料理代。'
  },
  {
    id:'food-toji-udon',area:'foodarea-toji',name:'東寺うどん',type:'うどん',
    address:'京都市南区東寺東門前町87',lat:34.98244501788046,lng:135.74915290014204,
    source:u,positionSource:u+'dtlmap/',accessSource:u+'dtlmap/',
    route:['kintetsuKyoto','東寺',8],access:'近鉄京都線 東寺駅から徒歩約8分。東寺の東門前。',
    hours:'店舗の案内は11:00～15:00（L.O.14:30）、定休なし、全席禁煙。年末年始・臨時営業は要確認。',
    menu:img+'399431/640x640_rect_5853bb0f55115a445e436c584b36b13c.jpg',
    item:['meal','玉子丼（店内）',800,'丼',[wo(all,660,870)]],
    note:'2026年撮影の店内メニューに税込と明記。きつねうどん900円も現物掲載。2015年の旧価格と、看板の東寺うどん1,300円は別。'
  },
  {
    id:'food-katsukyo-fukakusa',area:'foodarea-fukakusa',name:'ら～麺処 克享',type:'ラーメン',
    address:'京都市伏見区深草スゝハキ町24-3',lat:34.96554692544819,lng:135.76854372608264,
    source:'https://tamazo.tank.jp/',positionSource:k+'dtlmap/',accessSource:'https://tamazo.tank.jp/',
    route:['keihanMain','伏見稲荷',4],access:'京阪伏見稲荷駅から徒歩約4分。龍谷大前深草駅・JR稲荷駅も徒歩圏。師団街道沿い。',
    hours:'通常は昼11:00～15:00、夜17:30～21:00、火は昼のみ・土休、売り切れで終了。全席禁煙。12/30昼のみ・12/31休、1/1～5は11:30～16:30（L.O.16:00）、1/6通常、1/9土は営業（公式）。',
    closure:{from:'2026-12-31',through:'2026-12-31',label:'店の年末休業',source:ks},
    menu:'https://tamazo.tank.jp/menu/',
    item:['meal','克享ら～めん（店内）',900,'ラーメン'],
    note:'店舗公式の通常税込価格。期間限定の海老味噌や追加トッピングとは別。営業例外があるため曜日別の提供は自動判定しない。'
  },
  {
    id:'food-ouen-jujo',area:'karasuma-jujo',name:'中華料理 桜園（十条）',type:'中華',
    address:'京都市南区上鳥羽苗代町19-5',lat:34.969838217891244,lng:135.75786997000858,
    source:'https://www.hotpepper.jp/strJ001049310/',positionSource:o+'dtlmap/',accessSource:'https://www.hotpepper.jp/strJ001049310/',
    route:['karasuma','十条',5],access:'地下鉄烏丸線 十条駅から徒歩約5分。近鉄の十条駅とは別。',
    hours:'昼は店内掲示11:30～13:30。曜日は掲載に差があるため平日の昼を目安に。店提供案内は禁煙、別媒体には分煙の記載があり、席の最新条件は要確認。',
    menu:img+'389785/640x640_rect_17be6f40801da83d835a8ef3b93ed721.jpg',
    item:['meal','鳥唐揚げねぎソース定食（昼・店内）',950,'定食'],
    note:'2026年10月の店内価格と実注文額を照合。現物に「税込」の明記はないが支払例は同額。年末年始や土日祝は事前確認。'
  },
  {
    id:'food-kasei-avanti',area:'foodarea-kujo-east',name:'小籠包の王様 華星 京都アバンティ店',type:'中華',
    address:'京都市南区東九条西山王町31 京都アバンティB1F 華星',lat:34.98348166640562,lng:135.76054267115236,
    source:a+'276',positionSource:e+'dtlmap/',accessSource:e+'dtlmap/',
    route:['jr','京都',3],access:'JR京都駅八条東口から徒歩約3分。京都アバンティ地下1階。',
    hours:'施設公式11:00～22:00（L.O.21:30）。店舗は全席禁煙。年末年始は施設の案内を確認。',
    menu:e+'dtlmenu/',
    item:['meal','天津丼（店内）',980,'丼',[wo(all,660,1290)]],
    note:'2026年7月更新の店舗公開税込メニュー。同名他支店・点心の単品・デリバリーの価格とは別。'
  },
  {
    id:'food-kinokawa-jujo',area:'foodarea-kamitoba',name:'紀の川（十条）',type:'定食',
    address:'京都市南区西九条高畠町4-1',lat:34.97349317788494,lng:135.74536409005427,
    source:'https://kinokawa-kujonegi.work/',positionSource:tb+'A260604/26002556/dtlmap/',accessSource:'https://eatery.jp/restaurants/17193290-%E7%B4%80%E3%81%AE%E5%B7%9D',
    route:['kintetsuKyoto','十条',9],access:'近鉄京都線 十条駅から徒歩約9分。地下鉄十条駅とは別。国道沿い。',
    hours:'昼は月～土11:00～14:00、日休。ランチは禁煙、夜は喫煙可のため本掲載は昼のみ。年末年始は店の案内を確認。',
    menu:img+'399649/640x640_rect_22b70482fef18c328e87b21365711d90.jpg',
    item:['meal','本日の定食（日替わり・昼・店内）',900,'定食',[wo([1,2,3,4,5,6],660,840)]],
    note:'2026年12月の店頭黒板と同年の税込実支払例を照合。主菜は日替わりで、刺身・ハンバーグなど。夜の居酒屋利用と区別。'
  },
];

export const shops222=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices222=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit222=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
