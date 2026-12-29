import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const kod=tb+'A260503/26028744/';
const su=tb+'A260503/26042142/';
const cn='https://changnoi.sakura.ne.jp/';
const mall='https://hankyu-square.jp/';
const cj='https://store.srsholdings.com/chojiro/detail/180209/';
const cjNewYear='https://chojiro.com/cdn/shop/files/CHOJIRO_2026NewYearHolidaySeason_SalesSystem-3.pdf';
const mc='https://www.maedacoffee.com/shopinfo/concerthall/';
const hall='https://www.kyotoconcerthall.org/';
const mf='https://mountainfieldsea.com/miyoshiya';
const all=[0,1,2,3,4,5,6];
const weekdays=[1,2,3,4,5];
const noMonday=[0,2,3,4,5,6];
const noTuesday=[0,1,3,4,5,6];
const w=(days,opens,closes)=>({days,opens,closes});
const rows=[
  {
    id:'food-kokeshi-misonobashi',area:'foodarea-kamigamo',name:'ラーメン こけし',type:'ラーメン',
    address:'京都市北区紫竹上堀川町15-12',lat:35.056329707834045,lng:135.75075675088723,
    source:kod,positionSource:kod+'dtlmap/',accessSource:'https://gourpass.com/229ks/',
    route:[9,'上賀茂御薗橋',2],access:'市バス9号系統の上賀茂御薗橋で下車、徒歩2分。御薗橋西詰から猪熊通を南へ。',
    hours:'通常11:30〜14:00／18:00〜22:00、月曜休。喫煙条件と年末年始の個別営業は未確認。',
    menu:'https://tblg.k-img.com/restaurant/images/Rvw/399503/640x640_rect_cb893a5e494bf3f3279c718e29cb7ce0.jpg',
    item:['meal','ラーメン 並（店内・150g）',900,'ラーメン',[w(noMonday,690,840),w(noMonday,1080,1320)]],
    note:'2026年12月の店内価格表と同額の通常注文記録を照合。小（90g）800円とは別。Webに残る750円の旧掲載は採用していません。'
  },
  {
    id:'food-subabihani-kitayama',area:'kitayama',name:'スバビハニ 北山店',type:'カレー',
    address:'京都市北区上賀茂岩ヶ垣内町15-6',lat:35.0519223378409,lng:135.76347814083377,
    source:su,positionSource:su+'dtlmap/',accessSource:su+'dtlmap/',
    route:['karasuma','北山',2],access:'地下鉄烏丸線 北山駅4番出口から徒歩2分（店掲載）。',
    hours:'通常11:00〜15:00／17:00〜22:00。全席禁煙、店前に喫煙スペースあり。年末年始は個別営業未確認。',
    menu:su+'dtlmenu/lunch/',item:['meal','カレーライスランチ（店内）',890,'カレー',[w(all,660,900)]],
    note:'店舗の税込ランチメニュー。カレー1種・ライス・サラダ・ドリンク付き。通常のカレーライスランチで、学生限定のナン付きランチとは別。'
  },
  {
    id:'food-changnoi-kitayama',area:'kitayama',name:'タイ料理 チャンノイ 北山店',type:'弁当',
    address:'京都市左京区下鴨南芝町41',lat:35.051581787842515,lng:135.76787492082727,
    source:cn,positionSource:tb+'A260503/26003670/dtlmap/',accessSource:cn,
    route:['karasuma','北山',null],access:'地下鉄烏丸線 北山駅の1番または2番出口から徒歩30秒（店公式）。',
    hours:'通常の持ち帰りランチは11:30〜14:00、火曜休。年末年始の個別営業は未確認。店内の利用とは別。',
    menu:cn+'images/take-out/20240401.pdf',item:['meal','カオマンガイセット（昼・持ち帰り）',972,'弁当',[w(noTuesday,690,840)]],
    note:'北山店の公式持ち帰り昼メニュー。鶏の炊き込みご飯・サラダ・おかずで、税込・容器代込み。通常メニューの数量限定（売り切れあり）。店内価格や配達価格とは別。'
  },
  {
    id:'food-chojiro-rakuhoku',area:'chayama',name:'廻転寿司CHOJIRO 洛北阪急スクエア店',type:'定食',
    address:'京都市左京区高野西開町36 洛北阪急スクエアB1 廻転寿司CHOJIRO',lat:35.04157373785242,lng:135.77899192071837,
    source:cj,positionSource:tb+'A260302/26033861/dtlmap/',accessSource:mall+'magazine/202304/book/pdf/12.pdf#page=1',
    route:['eizan','茶山・京都芸術大学',9],access:'叡山電車 茶山・京都芸術大学駅から施設まで徒歩9分。館内は地下1階、移動時間は別。',
    hours:'通常11:00〜21:00、全席禁煙。ランチは平日11:00〜15:00（L.O.14:30）、土日祝なし。12/31は11:00〜20:00、1/1〜2は休館。',
    closure:{from:'2027-01-01',through:'2027-01-02',label:'洛北阪急スクエア休館',source:cj},
    exception:{from:'2026-12-26',through:'2027-01-03',reason:'公式の年末年始ランチ休止（1/4再開）',source:cjNewYear},
    menu:'https://chojiro.com/pages/lunch',item:['meal','寿司盛り合わせ 赤だし（平日昼・店内）',980,'定食',[w(weekdays,660,870)]],
    note:'同支店がリンクする公式の店内税込ランチ。寿司7貫・巻物・赤だし。年末年始の提供休止は店舗休業と別。'
  },
  {
    id:'food-maeda-concerthall',area:'kitayama',name:'前田珈琲 京都コンサートホール店',type:'パン',
    address:'京都市左京区下鴨半木町1-26 京都コンサートホール1F 前田珈琲',lat:35.050210977843044,lng:135.76680755081418,
    source:hall+'maeda-coffee/',positionSource:tb+'A260503/26043589/dtlmap/',accessSource:mc,
    route:['karasuma','北山',5],access:'地下鉄烏丸線 北山駅から徒歩5分。京都コンサートホール1階。',
    hours:'ホール案内は土日祝10:00〜17:00。平日は原則開演2時間前〜開演時のみ。公演・貸切で変動、来店前に公式営業カレンダーを確認。年末年始は12/28〜1/3休館。',
    closure:{from:'2026-12-28',through:'2027-01-03',label:'京都コンサートホール休館',source:hall+'topics/?key=6118'},
    menu:'https://www.maedacoffee.com/wp-content/themes/maedacoffee_theme_new/common/docs/concerthall_menu.pdf?230417',
    item:['meal','クロックムッシュ（店内・単品）',700,'パン',[w([0,6],600,1020)]],
    note:'店舗とホールが案内する通常税込の単品。ハーフサイズやドリンクセットの価格ではない。平日の時刻指定では公演ごとの営業を自動判定しない。'
  },
  {
    id:'food-miyoshiya-shimogamo',area:'foodarea-shimogamo-mid',name:'みよしや（MFS room）',type:'カレー',
    address:'京都市左京区下鴨梅ノ木町71-5',lat:35.04444669784806,lng:135.77106417075294,
    source:mf,positionSource:tb+'A260503/26037485/dtlmap/',accessSource:mf,
    route:[204,'洛北高校前',null],access:'市バス204号系統の洛北高校前で下車、すぐ（店公式。徒歩分数は非掲載）。',
    hours:'店の案内では昼11:30から。レンタルキッチン利用が優先で、曜日・時間の確定なし。営業カレンダーは店に確認。全席禁煙（店掲載）。年末年始の個別営業未確認。',
    menu:'https://mountainfieldsea.com/wp-content/uploads/2024/04/hakko_curry.png',
    item:['meal','発酵スパイスチキンカレー（サラダ付・店内）',1000,'カレー'],
    note:'現在の店公式ページが掲載する通常税込。貸出施設を借りる必要はないが、店舗営業時のみ注文可。期間限定の牛丼やトッピングの価格とは別。'
  }
];

export const shops217=rows.map(({route,menu,item,note,exception,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices217=Object.fromEntries(rows.map(({id,menu,item,note,exception})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  if(exception)p.items[0].serviceException=exception;
  return [id,p];
}));
export const transit217=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
