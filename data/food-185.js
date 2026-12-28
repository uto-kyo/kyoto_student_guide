import {confirmed} from './food-04.js';
const id='food-nanzan-hitoyoshi', checked='2026-12-28', store='https://www.nanzan-net.com/', menu='https://www.nanzan-net.com/takeout', price='https://tabelog.com/kyoto/A2601/A260503/26001858/dtlmenu/', bus='https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu086.htm', map='https://tabelog.com/kyoto/A2601/A260503/26001858/dtlmap/';
export const shops185=[{id,area:'matsu',name:'NANZAN ヒトヨシストア',category:'食事',type:'弁当',foodType:['弁当'],lat:35.051692577843774,lng:135.77206644082545,located:checked,address:'京都市左京区下鴨北野々神町31 南山地下',source:store,positionSource:map,position:'南山の建物代表点。弁当の販売は地下。',access:'京都市バス4号・北8号系統 野々神町。徒歩分数は未確認。地下鉄松ヶ崎駅からも利用可。',accessSource:bus,walk:null,hours:'地下売店の営業時刻・年末年始は店舗案内で確認。1階焼肉店の店内営業時間とは別。'}];
export const prices185={[id]:confirmed(menu,'店頭持ち帰り。自社メニューの800円と店提供税込表の同品を照合。1階焼肉店の価格・配達料金とは別。 税込確認: '+price,[['bento','ピビンパ弁当（持ち帰り）',800,'弁当']],checked)};
export const transit185=[[4,'野々神町',id,null,bus]];
