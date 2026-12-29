import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const id='food-kiraku-mibu-sai';
const access='https://kiraku-kyo.com/accessguide/';
export const shops203=[{
 id,area:'sai',name:'亀楽 西院',category:'食事',type:'定食',foodType:['定食'],
 lat:35.00384881786208,lng:135.73411644036878,located:'2026-12-29',
 address:'京都市中京区壬生仙念町25-3',
 source:'https://kiraku-kyo.com/',
 positionSource:'https://tabelog.com/kyoto/A2601/A260401/26013715/dtlmap/',
 position:'店舗の住所と照合した地図上の店の代表点',
 access:'阪急京都線・嵐電 西院駅から徒歩約1分（店公式）。',
 accessSource:access,walk:1,
 hours:'店公式の通常ランチは月・水・金曜11:30〜14:00。祝日は休み。年末年始や臨時休業は店へ確認。'
}];
export const prices203={[id]:confirmed('https://kiraku-kyo.com/2026/05/15/%E5%81%A5%E5%BA%B7%E3%81%AB%E3%82%82%E3%80%81%E6%A0%84%E9%A4%8A%E3%81%AB%E3%82%82%E6%BA%80%E8%B6%B3%E3%81%AE%E3%83%90%E3%83%A9%E3%83%B3%E3%82%B9%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%EF%BC%81%EF%BC%81/','店公式2026年5月15日通常ランチの税込実例。月・水・金曜の店内昼食で主菜は日替わり。弁当と夜の価格は別。部屋利用では付き出し代が別途発生する。',[['meal','日替わり定食（店内・昼の価格例）',800,'定食',[{days:[1,3,5],opens:690,closes:840}]]],'2026-12-29')};
export const transit203=[['hankyu','西院',id,1,access]];
