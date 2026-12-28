import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/A260401/';
const img='https://tblg.k-img.com/restaurant/images/Rvw/';
const b=tb+'26001455/';
const k=tb+'26032402/';
const g=tb+'26036316/';
const h='https://www.seiyu.co.jp/shop/%E8%A5%BF%E5%8F%8B%E6%A1%82%E5%BA%97/';
const c='https://store.srsholdings.com/chojiro/detail/180133/';
const f='https://waraji-deri.com/';
const wk=[1,2,3,4,5];
const w=(days,opens,closes,extra={})=>({days,opens,closes,...extra});
const rows=[
  {
    id:'food-benkei-udon-nishikyogoku',area:'foodarea-nishikyogoku',name:'辨慶うどん 西京極本店',type:'うどん',
    address:'京都市右京区西京極東大丸町16',lat:34.995032217863184,lng:135.71997577028966,
    source:b,positionSource:b+'dtlmap/',accessSource:'https://kyotomogumemo.com/nishikyogoku-benkei/',
    route:['hankyu','西京極',5],access:'阪急西京極駅から徒歩約5分。西京極東大丸町。',
    hours:'通常11:30～23:00、月曜休（祝日の場合は翌火曜休との掲載）。全席禁煙、現金のみ。年末年始は店の最新告知を確認。',
    menu:'https://kyotomogumemo.com/wp-content/uploads/2026/11/benkei-04-oshinagaki-576x1024.jpg',
    item:['meal','かけうどん（店内）',690,'うどん'],
    note:'11月17日価格改定後、2026年11月撮影の店内お品書きの税込。定食の14時までの制限とは別。祝日の振替があるため提供時間の自動判定はしない。'
  },
  {
    id:'food-kohachi-katsura',area:'foodarea-katsura',name:'あんかけや こはち',type:'中華',
    address:'京都市西京区桂巽町8-6',lat:34.9833404,lng:135.7016847,
    source:k,positionSource:k+'dtlmap/',accessSource:k+'dtlmap/',
    route:['hankyu','桂',8],access:'阪急桂駅西口から徒歩約8分。桂巽町。',
    hours:'通常の昼11:30～14:30、月休・火曜臨休あり。全席禁煙。年末年始・夕方営業は店の最新告知を確認。',
    menu:img+'400314/640x640_rect_bb1e9b12cc922c3bc600a5e8d4fb00f8.jpg',
    item:['meal','焼きめし（店内）',750,'中華'],
    note:'同店の現行店内メニューと店内の税込表示を照合。天津飯800円も同表。臨休があるため曜日別の提供を保証しない。'
  },
  {
    id:'food-shinozaki-katsura',area:'foodarea-katsura',name:'京そば処 志乃崎 桂店',type:'そば',
    address:'京都市西京区山田大吉見町11-13 西友桂店B1',lat:34.9810425,lng:135.6923924,
    source:h,positionSource:h,accessSource:h,
    route:['hankyu','桂',16],access:'阪急桂駅西口から徒歩約16分。西友桂店の地下1階。',
    hours:'施設の店別案内では11:00～15:30、現金のみ（店頭掲示）。店の定休日・年末年始の個別営業は未確認。',
    menu:img+'377231/640x640_rect_d9a9db91dd24ce3a30a83784efd05a10.jpg',
    item:['meal','木葉丼（店内）',720,'丼'],
    note:'同店の通常店頭おしながきの木葉丼720円。同日の別の店頭掲示に税込表記。期間限定の月替わりセットを通常価格に含めない。'
  },
  {
    id:'food-gohandokoro-kirin-nishikyogoku',area:'foodarea-nishikyogoku',name:'ごはん処 きりん（西京極）',type:'定食',
    address:'京都市右京区西京極大門町21-3',lat:34.98917987786863,lng:135.7254144002267,
    source:g,positionSource:g+'dtlmap/',accessSource:'https://retty.me/area/PRE26/ARE114/SUB11403/100001306030/',
    route:['hankyu','西京極',11],access:'阪急西京極駅から徒歩約11分。七条西小路交差点付近。',
    hours:'通常は月～土12:00～14:00、火～土18:00～21:30。日休・全席禁煙。年末年始は店の案内を確認。',
    menu:img+'373290/640x640_rect_73ec60318249042a1fe24c78e4c351b1.jpg',
    item:['meal','カレーライス（店内）',825,'カレー',[w([1,2,3,4,5,6],720,840),w([2,3,4,5,6],1080,1290)]],
    note:'2026年7月の店内壁メニューで税抜750円・税込825円併記。だし巻定食は税込880円。深草の「きりん亭」とは別。'
  },
  {
    id:'food-chojiro-nishikyogoku',area:'foodarea-nishikyogoku',name:'にぎり長次郎 西京極店',type:'定食',
    address:'京都市右京区西京極西池田町27',lat:34.99178674786453,lng:135.7177660602584,
    source:c,positionSource:c,accessSource:'https://r.gnavi.co.jp/kht4vbyj0000/',
    route:['hankyu','西京極',2],access:'阪急西京極駅から徒歩約2分。',
    hours:'通常のランチは平日11:00～15:00（L.O.14:30）、土日祝なし。全席禁煙。公式の年末年始特別営業時間ではランチ提供の有無を要確認。',
    menu:'https://chojiro.com/pages/lunch',
    item:['meal','寿司盛り合わせ 赤だし（平日昼・店内）',980,'定食'],
    note:'公式の平日限定昼メニューで税込980円。寿司7貫・巻物・赤だし。祝日と年末年始特別営業は同価格の提供を保証しない。'
  },
  {
    id:'food-waraji-deli-nishikyogoku',area:'foodarea-nishikyogoku',name:'WARAJI DELI（ワラジデリ）',type:'弁当',
    address:'京都市右京区西京極午塚町39-1',lat:34.9995596,lng:135.714358,
    source:f,positionSource:'https://maps.app.goo.gl/K4CrDrndHGrKdm5n9',accessSource:'https://map.yahoo.co.jp/v3/place/zqNdJWk_C1Q',
    route:['hankyu','西京極',13],access:'阪急西京極駅の臨時出口から徒歩約13分（地図案内）。通常出口からは余裕を。西京極午塚町バス停も利用可。',
    hours:'店頭持ち帰り、通常11:00～14:00／16:00～20:00、水曜・不定休。12月30日定休、1月1日～3日休（公式）。',
    closure:{from:'2027-01-01',through:'2027-01-03',label:'店の正月休み',source:f+'2026/12/02/181/'},
    menu:f+'menu/',
    item:['meal','オリジナルサラダタコライス弁当（店頭持ち帰り）',740,'弁当',[w([0,1,2,4,5,6],660,840),w([0,1,2,4,5,6],960,1200)]],
    note:'公式の一般向け店頭メニュー表示総額。オムライス弁当も740円。月ごとの日替わり・企業向け配達・配送アプリ価格とは別。'
  },
];

export const shops221=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices221=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit221=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
