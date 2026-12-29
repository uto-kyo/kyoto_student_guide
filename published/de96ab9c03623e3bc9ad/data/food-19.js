import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-27';
const gonta='https://gonta-oshokuji.gorp.jp/';
const nakao='https://kitchen-nakao.com/';
const menuGonta='https://r.gnavi.co.jp/sagjknpt0000/menu1/';
export const shops19=[
  {id:'food-gonta-shishigatani',area:'east',category:'食事',name:'お食事処 ごん太',type:'うどん',
    foodType:['うどん','カレー'],lat:35.016006,lng:135.792574,located:checked,positionSource:gonta,
    position:'店舗公式案内図のピン。建物入口の実測点ではありません。',
    address:'京都市左京区鹿ヶ谷高岸町36 16棟1F',source:gonta,walk:null,
    access:'京都市バス東天王町から徒歩2分（店舗公式）。',
    hours:'11:00〜18:00（L.O.17:30）。火曜定休、出汁がなくなり次第終了。2026年12月29日〜2027年1月5日は休業（店舗公式）。'},
  {id:'food-kitchen-nakao',area:'east',category:'食事',name:'キッチンなかお',type:'洋食',
    foodType:['洋食'],lat:35.023578,lng:135.793415,located:checked,positionSource:nakao+'access',
    position:'店舗公式アクセス図の店名付きピン。建物入口の実測点ではありません。',
    address:'京都市左京区浄土寺下南田町40-2',source:nakao,walk:null,
    access:'京都市バス錦林車庫前から徒歩2分（店舗公式では「錦林車庫」）。',
    hours:'11:30〜15:00、17:00〜21:00。不定休。最新の休業日を公式のお知らせで確認。'}
];
export const prices19={
  'food-gonta-shishigatani':confirmed(menuGonta,
    '店舗発信メニューの店内税込単品価格。かけうどんは700円からのため定額の予算計算には入れていません。',
    [['kitsune','きつねうどん',830,'うどん'],['egg','玉子とじうどん',830,'うどん'],['curry','カレーライス',830,'カレー'],['beef','すじ肉うどん',1250,'うどん']],checked),
  'food-kitchen-nakao':confirmed(nakao+'menu',
    'スパゲッティーとコロッケの単品一皿（税込）。単品のハンバーグ等にご飯が付くとは扱いません。',
    [['pasta','スパゲッティー＆コロッケ',1400,'洋食']],checked)
};
