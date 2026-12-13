// © OpenStreetMap contributors (ODbL)。建物内の代表点。入口は未確認。照合手順は FOOD.md。
import {confirmed} from '../../../published/648c4a4a898aa9713156/data/food-04.js';
const checked='2026-12-13';
const miyabi='https://miyabidining.co.jp/';
const akky='https://ramen-akky.com/';
export const shops06=[
  {id:'food-miyabi',area:'maru',name:'雅ダイニング',category:'食事',type:'手作り弁当',
    foodType:['弁当','丼'],source:miyabi,address:'中京区東洞院通二条上ル壺屋町515 桐畑ビル1階',
    access:'二条通から東洞院通を北へ。通りの西側。地図は建物の代表点。',
    hours:'平日10:00〜16:00。別欄に平日17時まで・土曜営業の記載もあり。土日祝は前日までの予約可否を要確認',
    walk:null,osmId:'w550639356',lat:35.014129,lng:135.760725,located:checked},
  {id:'food-akky',area:'matsu',name:'京都下鴨 中華そば アッキー',category:'食事',type:'ラーメン',
    foodType:['ラーメン'],source:akky,address:'左京区下鴨東本町26-3 デミ洛北1階',
    access:'松ヶ崎駅の南、北大路通の南側。市バス下鴨東本町から徒歩約1分。地図は建物の代表点。',
    hours:'月火休。水〜金10:00〜14:30・17:00〜21:00、土10:30〜14:30・17:00〜20:30、日8:00〜16:30。注文締切は商品欄参照',
    walk:null,osmId:'w453756598',lat:35.043874,lng:135.774,located:checked}
];

const weekday=[{days:[1,2,3,4,5],opens:600,closes:960}];
const boxes=[
  ['nori','のり弁当（白身フライ・ちくわ天・だし巻き・惣菜2種）',630],
  ['croquette','コロから弁当（牛肉コロッケ・からあげ・スパゲティ・卵）',630],
  ['chicken','からあげ弁当（スパゲティ・卵付き）',660],
  ['vegetable','野菜炒め弁当（卵付き）',660],
  ['combo','コロバーグ弁当（コロッケ・ハンバーグ・スパゲティ・卵）',670],
  ['hamburg','ハンバーグ弁当（スパゲティ・卵付き）',680],
  ['salmon','シャケ弁当（だし巻き・ちくわ天・惣菜2種付き）',680],
  ['kimchi','キムチからあげ弁当（卵付き）',700],
  ['sweet','とり甘酢弁当（卵付き）',700],
  ['okara','おからコロッケ弁当（だし巻き・惣菜4種・漬物付き）',700],
  ['daily','日替わり弁当（1・2のいずれか）',720],
  ['nanban','チキン南蛮弁当（卵・スパゲティ付き）',720],
  ['pork','とんかつ弁当（スパゲティ・卵付き）',740],
  ['tofu','とうふハンバーグ弁当（だし巻き・惣菜3種・漬物付き）',740],
  ['ginger','豚生姜焼弁当（卵付き）',750],
  ['fish','魚弁当',770],
  ['bowl-egg','からとじ丼（からあげ・玉ねぎ・卵）',670,'丼'],
  ['bowl-pork','豚生姜焼丼（豚ロース・玉ねぎ）',720,'丼'],
  ['bowl-cutlet','カツ丼（とんかつ・玉ねぎ・卵）',750,'丼']
];
const noodleHours=[
  {days:[3,4,5],opens:600,closes:870},{days:[3,4,5],opens:1020,closes:1230},
  {days:[6],opens:630,closes:870},{days:[6],opens:1020,closes:1200},
  {days:[0],opens:480,closes:960}
];
export const prices06={
  'food-miyabi':confirmed(miyabi,
    '店頭持ち帰り・白米普通盛り。弁当は白米大盛＋100円、小盛−60円、十五穀米・玄米＋30円。量のグラム数と当日の在庫は未確認。配達は別条件。祝日を除く平日の共通掲載時間のみ試算。',
    boxes.map(([key,name,yen,genre='弁当'])=>[key,name,yen,genre,weekday])),
  'food-akky':{
    ...confirmed('https://www.hotpepper.jp/strJ004422146/food/',
      '店内・麺通常量。肉なしは背脂ブラックまたは背脂豚骨しょうゆ。大盛＋150円、肉増し不可。中高生・大学生の小ライス無料は証明方法・併用条件を要確認。麺単品で試算。',
      [['plain','肉なし中華そば（通常量）',700,'ラーメン',noodleHours],
       ['black','背脂ブラック',900,'ラーメン',noodleHours],
       ['pork','背脂豚骨しょうゆ',850,'ラーメン',noodleHours]]),
    perks:['学割'],benefitSource:akky,basis:'公式メニューと店舗掲載表（2026-05-14更新）の税込額を照合'}
};
