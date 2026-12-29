import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const id='food-sizuya-honten-uzumasa', checked='2026-12-28', source='https://www.sizuya.co.jp/shop/honten.html', menu='https://www.sizuya.co.jp/menu/sandwich-1.html', station='https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0139.htm', map='https://map.yahoo.co.jp/v3/place/fGMAMHhysRo';
export const shops187=[{id,area:'foodarea-yamanouchi',name:'志津屋 本店',category:'食事',type:'軽食',foodType:['軽食'],lat:35.0107769,lng:135.720475,located:checked,address:'京都市右京区山ノ内五反田町10',source,positionSource:map,position:'本店公式と同番地の店舗地図代表点。35番地の本社登録と混同しない。',access:'地下鉄東西線 太秦天神川駅1番出口から徒歩約5分（店舗地図）。',accessSource:station,walk:null,hours:'通常7:00〜20:00、1月1日休（本店公式）。年末年始の臨時変更は要確認。'}];
const price=confirmed(menu,'本店の案内に販売記載がある定番の持ち帰り商品。公式商品案内の税込。店内で食べる場合の税率・支払額は別。',[['set','元祖ビーフカツサンド（持ち帰り）',680,'軽食']],checked);
price.items[0].serviceException={from:'2027-01-01',through:'2027-01-01',reason:'1月1日は店舗休業'};
export const prices187={[id]:price};
export const transit187=[['tozai','太秦天神川',id,5,map]];
