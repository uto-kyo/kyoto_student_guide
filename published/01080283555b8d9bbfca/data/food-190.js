import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28', id='food-ippinko-pontocho', place='https://www.kyotopontoinppinkou.com/profile.html', price='https://www.hotpepper.jp/strJ000021027/lunch/', map='https://tabelog.com/kyoto/A2601/A260201/26001116/dtlmap/', rail='https://www.hankyu.co.jp/station/kawaramachi.html';
export const shops190=[{id,area:'shijo',name:'先斗町 一品香',category:'食事',type:'中華',foodType:['中華','定食'],lat:35.00441261787349,lng:135.77106146034856,located:checked,address:'京都市中京区先斗町通四条上ル鍋屋町220-5',source:place,positionSource:map,position:'同店の地図上の代表点。',access:'阪急京都本線 京都河原町駅から徒歩約3分（店舗案内）。',accessSource:map,walk:null,hours:'昼営業は通常火曜休。定休以外にも月4回程度休むため営業日を要確認。'}];
export const prices190={[id]:{...confirmed(price,'店舗の2026年11月の昼メニューに税込明示。焼きめしまたは麺のセットとして提供。夜コースと、税表示の明確でない旧単品額は含めない。臨時休業あり。',[['meal','麺セット／やきめしセット（店内・昼）',1200,'中華']],checked),basis:'店舗提供の2026年11月のランチ・税込。'}};
export const transit190=[['hankyu','京都河原町',id,3,rail]];
