import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28', k='https://www.keihan.co.jp/traffic/station/131/info.html';
const t='food-tawaraya-konyamachi', y='food-yabusoba-fushimi';
const tr='https://kamanzakaijin.livedoor.blog/archives/16145137.html', tp='https://note.com/loose_loose/n/nbcfae82be5b3', yr='https://kyoto88.hatenablog.com/entry/fushimi_yabusoba';
export const shops189=[
{id:t,area:'foodarea-momoyama',name:'田原屋',category:'食事',type:'食堂',foodType:['ラーメン'],lat:34.93613969791337,lng:135.76012414966664,located:checked,address:'京都市伏見区紺屋町173',source:'https://tabelog.com/kyoto/A2601/A260601/26021206/',positionSource:'https://tabelog.com/kyoto/A2601/A260601/26021206/dtlmap/',position:'同店の地図上の代表点。',access:'京阪本線 伏見桃山駅西出口から徒歩約9分（地図案内）。',accessSource:'https://map.yahoo.co.jp/v3/place/aoObxhgTcfE',walk:null,hours:'平日昼のみが目安。営業時間や早仕舞いは来店前に確認。'},
{id:y,area:'foodarea-momoyama',name:'伏見 薮そば',category:'食事',type:'そば',foodType:['そば'],lat:34.932043867916114,lng:135.76058766962493,located:checked,address:'京都市伏見区平野町66-5',source:'https://kyomen.com/%E4%BA%AC%E9%83%BD%E5%B8%82%E4%BC%8F%E8%A6%8B%E5%8C%BA/%E4%BC%8F%E8%A6%8B-%E8%96%AE%E3%81%9D%E3%81%B0/',positionSource:'https://tabelog.com/kyoto/A2601/A260601/26007131/dtlmap/',position:'同店の地図上の代表点。',access:'京阪本線 伏見桃山駅。大手筋商店街の南側。',accessSource:k,walk:null,hours:'通常は金曜定休のほか臨時休業あり。現金のみとの2026年10月訪問記録。'}
];
export const prices189={
[t]:{...confirmed(tp,'2026年3月の実食会計内訳。12月の同店注文記録でも中華そばと丼の合計1,050円が一致。'+tr+' 税込額の照合: https://yasumesi.com/archives/restaurant/restaurant-32417/',[['meal','中華そば（店内）',500,'ラーメン']],checked),basis:'2026年の実食会計・税込500円掲載を照合。'},
[y]:{checked,price:null,regular:null,surcharge:null,perks:[],unit:'かけそば（店内、掲載参考）',basis:'2026年10月の店内メニュー写真・実食。税込明記なし。',conditions:'かけそば600円との2026年10月現地記録。税込明示がなく予算集計外。おでん・昼セットとは別。',reference:{amount:600,genre:'そば',source:yr,budgetExcluded:true}}
};
export const transit189=[['keihanMain','伏見桃山',t,9,k],['keihanMain','伏見桃山',y,null,k]];
