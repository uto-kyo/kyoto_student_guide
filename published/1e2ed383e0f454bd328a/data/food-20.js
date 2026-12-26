import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const checked='2026-12-27';
const fujiyoshi='https://blog.livedoor.jp/sobayafujiyosi/';
const fujiyoshiMap='https://r.gnavi.co.jp/cuc3mae60000/map/';
const sansan='https://www.hotpepper.jp/strJ000723919/';
const sansanMap='https://r.gnavi.co.jp/13s2876w0000/map/';
const katsukura='https://www.katsukura.jp/shops/ginkakuji/';
const katsukuraPdf='https://www.katsukura.jp/wp/wp-content/uploads/2020/09/b_ginkakuzi.pdf';
const dinner=[{days:[0,3,4,5,6],opens:1080,closes:1320}];

export const shops20=[
  {id:'food-fujiyoshi-kitashirakawa',area:'chayama',category:'食事',name:'手打蕎麦 藤芳',type:'うどん',foodType:['うどん'],
    lat:35.036323,lng:135.788297,located:checked,positionSource:fujiyoshiMap,
    position:'番地と店名を店舗ブログ・京都市の記録と照合した地図の店舗ピン。',
    address:'京都市左京区北白川東平井町27-3',access:'叡山電鉄 叡山本線 茶山・京都芸術大学駅。駅からの徒歩分数は店舗公式では未確認。',
    hours:'11:30開店、21:00ラストオーダー。中休み・休業日は店舗ブログを確認。',source:fujiyoshi,walk:null},
  {id:'food-sansan-jodoji',area:'east',category:'食事',name:'南国サンサン食堂',type:'定食',foodType:['定食'],
    lat:35.027913,lng:135.79058,located:checked,positionSource:sansanMap,
    position:'店舗掲載の住所と照合した銀閣寺道ビルの地図ピン。店舗は2階。',
    address:'京都市左京区浄土寺西田町75 銀閣寺道ビル2階',access:'京都市バス「銀閣寺道」からすぐ。停留所からの徒歩分数は未確認。',
    hours:'水〜日・祝日・祝前日18:00〜22:00（店舗掲載）。',source:sansan,walk:null},
  {id:'food-katsukura-ginkakuji',area:'east',category:'食事',name:'名代とんかつ かつくら 銀閣寺店',type:'弁当',foodType:['弁当'],
    lat:35.0263534,lng:135.7915313,located:checked,positionSource:katsukura,
    position:'銀閣寺店の公式アクセス地図の店舗ピン。建物入口の実測点ではありません。',
    address:'京都市左京区浄土寺西田町1',access:'京都市バス「銀閣寺道」から徒歩5分（店舗公式）。',
    hours:'昼11:30・夜17:00から。曜日や年末年始で異なるので店舗公式を確認。',source:katsukura,walk:null}
];

export const prices20={
  'food-fujiyoshi-kitashirakawa':confirmed('https://tabelog.com/kyoto/A2601/A260302/26000334/',
    '店舗関係者による案内に税込と明記された食事。古い別メニューの850円や季節の予約価格は用いません。',
    [['kitsune','きつね（店舗表記）',950,'うどん'],['oroshi','おろし（店舗表記）',1100,'うどん'],['soba','生粉打そば',1200,'うどん']],checked),
  'food-sansan-jodoji':confirmed(sansan+'food/',
    '店舗掲載の税込定食。夜営業。年末年始・祝日特例・提供状況は店舗へ確認。',
    [['karaage','鶏の唐揚げ定食',890,'定食',dinner],['ginger','やんばる豚の生姜焼き定食',990,'定食',dinner],['goya','やんばる豚のゴーヤーチャンプルー定食',990,'定食',dinner]],checked),
  'food-katsukura-ginkakuji':{
    ...confirmed(katsukuraPdf,'2026年9月時点の銀閣寺店の公式掲載税込額。持ち帰りのみ。店内料金・配達手数料を含みません。',
      [['loin','ロースかつ弁当90g（持ち帰り）',1300,'弁当']],checked),
    priceCaption:'銀閣寺店公式・2026年9月時点の持ち帰り価格'
  }
};