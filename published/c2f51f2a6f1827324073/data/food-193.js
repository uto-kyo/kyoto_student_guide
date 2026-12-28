import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28', id1='food-takumi-kanshuji',id2='food-ginji-fushimimomoyama', url1='https://sumiyakizidorishubou-takumi.owst.jp/', url2='https://yakitoriginji-fushimimomoyama.owst.jp/', rail1='https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0126.htm', rail2='https://www.keihan.co.jp/traffic/station/131/info.html';
export const shops193=[
{id:id1,area:'ono',name:'炭焼き地鶏酒房 匠',category:'食事',type:'弁当',foodType:['弁当'],lat:34.96500625791037,lng:135.80827982992446,located:checked,address:'京都市山科区勧修寺東堂田町123',source:url1,positionSource:'https://tabelog.com/kyoto/A2601/A260603/26035397/dtlmap/',position:'同店舗の地図上の代表点。',access:'地下鉄東西線 小野駅1番出口から徒歩約15分（店舗案内）。',accessSource:rail1,walk:null,hours:'月曜定休の案内。弁当の受取可能時刻・臨時休業は店舗案内を確認。'},
{id:id2,area:'foodarea-momoyama',name:'焼鳥ぎんじ 伏見桃山店',category:'食事',type:'弁当',foodType:['弁当'],lat:34.93283628791659,lng:135.7636406696308,located:checked,address:'京都市伏見区両替町4丁目451番地1号 マスジビル2階',source:url2,positionSource:'https://tabelog.com/kyoto/A2601/A260601/26031322/dtlmap/',position:'マスジビルにある同店舗2階の地図代表点。',access:'京阪本線 伏見桃山駅から徒歩約2分（店舗案内）。',accessSource:rail2,walk:null,hours:'通常11:30から営業の案内。弁当の受取可能時刻・年末年始は店舗案内を確認。'}
];
export const prices193={
[id1]:confirmed(url1+'takeouts','店の持ち帰り専用税込価格。店内のドリンク・お通しと別。弁当の受付時間は公式別記なし。',[['meal','鶏天弁当（持ち帰り）',800,'弁当']],checked),
[id2]:confirmed(url2+'takeouts','伏見桃山店の持ち帰り専用税込価格。店内の焼鳥丼とは別商品・価格。山科店とも別。',[['meal','名物！焼鳥弁当（持ち帰り）',951,'弁当']],checked)
};
export const transit193=[['tozai','小野',id1,15,rail1,'1番出口'],['keihanMain','伏見桃山',id2,2,rail2]];
