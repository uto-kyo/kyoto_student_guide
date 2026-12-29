import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/A260603/';
const photos='https://tblg.k-img.com/restaurant/images/Rvw/';
const t=tb+'26008490/';
const m=tb+'26012847/';
const r=tb+'26033806/';
const h=tb+'26006785/';
const w=tb+'26035177/';
const cs='https://karafuneya.jp/shop/';
const hb='https://kyoto-yebisu.com/';
const ws='https://wadiningsen.crayonsite.net/p/3/';
const racto='https://www.inobun.co.jp/shop/racto/';
const rows=[
  {
    id:'food-wadining-sen-yamashina',area:'yamashina',name:'和だいにんぐ 千',type:'定食',
    address:'京都市山科区西野今屋敷町38-7',lat:34.986586127897255,lng:135.81013135014112,
    source:ws,positionSource:w+'dtlmap/',accessSource:ws,
    route:['jrBiwako','山科',15],access:'JR山科駅から徒歩約15分。西野今屋敷町の住宅地。',
    hours:'通常の昼11:30～14:00、売り切れで終了。日曜・第2第4月曜休。全席禁煙。年末年始は公式案内を確認。',
    menu:photos+'399481/640x640_rect_b49c0c678ba56f61dde0665f7bace8e0.jpg',
    item:['meal','玉子とじうどん（昼・店内）',750,'うどん'],
    note:'2026年12月の店頭ランチボードに税込明記。主菜・小鉢・ご飯等の日替わりランチは税込950円。変則定休・売切のため当日提供は要確認。'
  },
  {
    id:'food-kayotei-misasagi',area:'misasagi',name:'通てい（御陵）',type:'うどん',
    address:'京都市山科区御陵鴨戸町57-7',lat:34.996371867888065,lng:135.8008061902465,
    source:t,positionSource:t+'dtlmap/',accessSource:t+'dtlmap/',
    route:['tozai','御陵',2],access:'地下鉄東西線 御陵駅から徒歩約2分（掲載120m）。三条通沿い。',
    hours:'通常月～土10:30～18:00、日休、全席禁煙。年末年始は最新の店案内を確認。',
    menu:photos+'368788/640x640_rect_4e956f67ce0f5a722c71e00fc7cb096e.jpg',
    item:['meal','カレーうどん（店内）',800,'うどん'],
    note:'2026年の店頭の食事メニューの表示総額。「税込」の文字と同額の利用明細は未確認。出前やミニちらし等とのセットは別。'
  },
  {
    id:'food-marutoku-bento-racto',area:'yamashina',name:'ロイヤルチキン丸徳 無印良品京都山科店',type:'弁当',
    address:'京都市山科区竹鼻竹ノ街道町91 ラクト山科B1F ロイヤルチキン丸徳',lat:34.990288458884486,lng:135.8170041178623,
    source:'https://shop.muji.com/jp/kyoto-yamasina/service/2516/',positionSource:r+'dtlmap/',accessSource:racto,
    route:['jrBiwako','山科',3],access:'JR山科駅からラクト山科入口まで徒歩約3分。無印良品の地下1階、フードコート利用。',
    hours:'施設は通常10:00～20:00。売場の提供時間・売切・年末時刻は施設と店の案内を確認。',
    menu:r+'dtlrvwlst/',
    item:['meal','唐揚げ弁当（店内フードコートの注文例）',800,'弁当'],
    note:'丸徳の店ページに唐揚げ弁当の取扱があり、2026年11月の同店実支払は800円。持ち帰り値・配達値には転用しない。'
  },
  {
    id:'food-mitsuruan-nagitsuji',area:'nagitsuji',name:'そば処勧修鍋 みつる庵',type:'うどん',
    address:'京都市山科区勧修寺東栗栖野町87-11',lat:34.96836730790837,lng:135.80870268995812,
    source:m,positionSource:m+'dtlmap/',accessSource:'https://map.yahoo.co.jp/v3/place/esRc9Cik5Bs',
    route:['tozai','椥辻',12],access:'地下鉄東西線 椥辻駅1番出口から徒歩約12分。',
    hours:'水曜休、全席禁煙、カード・電子マネー不可。営業時間・年末年始は店舗の最新案内を確認。',
    menu:photos+'384438/640x640_rect_fbc64db0a6d2c31abecfdfebb7d7a5f9.jpg',
    item:['meal','親子丼（店内）',910,'丼'],
    note:'2026年の店内おしながきの親子丼910円。税込の文字はないが同店の注文額と一致。追加料金の定食化や鍋とは別。'
  },
  {
    id:'food-yebisu-yamashina-honten',area:'yamashina',name:'担担麺 胡（YEBISU）山科本店',type:'ラーメン',
    address:'京都市山科区竹鼻竹ノ街道町74 アースビル1階',lat:34.98991143709159,lng:135.81584637900892,
    source:hb+'#shop',positionSource:h+'dtlmap/',accessSource:hb+'#shop',
    route:['tozai','山科',4],access:'地下鉄東西線 山科駅から徒歩約4分、JR・京阪山科駅から徒歩約7分。',
    hours:'平日11:00〜15:00／17:30〜23:00（夜L.O.22:45）、土日祝11:00〜23:00。12/31は10:00〜15:00、元日休業、1/2〜4は10:00〜21:00（L.O.20:45）。全席禁煙。',
    closure:{from:'2027-01-01',through:'2027-01-01',label:'年末年始休業',source:'https://kyoto-yebisu.com/img/top/newyear_yamashina.pdf'},
    menu:hb+'menu/',
    item:['meal','担担麺（並・店内）',930,'ラーメン'],
    note:'山科本店対象の公式通常税込。大・特大、追加トッピング、デリバリーは別。円町店と同系列の別支店。'
  },
  {
    id:'food-karafuneya-yamashina',area:'higashino',name:'からふね屋珈琲 山科店',type:'軽食',
    address:'京都市山科区東野北井ノ上町11-10',lat:34.98137126790463,lng:135.82289142007951,
    source:cs,positionSource:cs,accessSource:cs,
    route:['tozai','東野',5],access:'地下鉄東西線 東野駅から徒歩約5分（店公式）。',
    hours:'公式の通常営業時間7:30～22:00。施設の臨時営業時間を確認。運営会社案内では店舗禁煙。',
    menu:'https://karafuneya.jp/wp/wp-content/uploads/2026/01/karafuneya-pafe-yamashina_n.pdf#page=13',
    item:['meal','ミックスサンド（店内・単品）',930,'軽食'],
    note:'山科店専用の通常グランドメニューで税込。ハム・レタス・トマト・卵を使用。朝のドリンクセットや他支店の価格は別。'
  },
];

export const shops223=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices223=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit223=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
