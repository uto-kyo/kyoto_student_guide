import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28', w='https://www.fujiofood.com/shop_search/shokudo/shop_1025.php', wm='https://tabelog.com/kyoto/A2601/A260401/26012466/dtlmap/', wr='https://tabelog.com/kyoto/A2601/A260401/26012466/dtlrvwlst/B534033640/', wa='https://r.gnavi.co.jp/8kmnx5440000/map/';
const k='https://kyotofamily.com/guide/eating/tenkaippin/', mall='https://kyotofamily.com/access/', kb='https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu832.htm', kp='https://tabelog.com/kyoto/A2601/A260401/26016347/dtlmenu/', kr='https://tabelog.com/kyoto/A2601/A260401/26016347/dtlrvwlst/B476174458/';
const wi='food-maido-kyosaikyo', ki='food-tenkaippin-kyoto-family';
export const shops188=[
 {id:wi,area:'foodarea-katsura',name:'まいどおおきに食堂 京西京食堂',category:'食事',type:'定食',foodType:['定食'],lat:34.97805415787159,lng:135.71250931012338,located:checked,address:'京都市西京区桂西滝川町58',source:w,positionSource:wm,position:'店の地図代表点。',access:'阪急京都線 桂駅東口から徒歩約13分（店舗案内）。',accessSource:wa,walk:null,hours:'通常11:00〜21:00（L.O.20:30）。年末年始は変更の場合あり（店舗公式）。'},
 {id:ki,area:'sai',name:'天下一品 京都ファミリー店',category:'食事',type:'ラーメン',foodType:['ラーメン'],lat:35.0044459,lng:135.7209849,located:checked,address:'京都市右京区山ノ内池尻町1-1 京都ファミリー3F 天下一品',source:k,positionSource:mall,position:'京都ファミリーの施設代表点。3Fフードコート内。',access:'京都市バス80号系統 四条葛野大路の前の施設3F。',accessSource:kb,walk:null,hours:'通常10:00〜21:30（L.O.21:00）。営業変更は施設・店舗案内を確認。'}
];
export const prices188={
 [wi]:{...confirmed(wr,'2026年8月同店内の税込購入例。中十五穀米250円・玉子焼き230円・里芋煮200円（別売3品の合計）。固定定食・宅配額ではなく、品ぞろえと価格は変わる場合あり。',[['meal','十五穀米（中）＋玉子焼き＋里芋煮（店内・3品別売）',680,'定食']],checked),basis:'同店の2026年8月税込購入例。3品別売。'},
 [ki]:confirmed(kp,'店提供の店内税込表と2026年3月の当該店購入額を照合。チャーシューなどの追加や宅配は別。 実食: '+kr,[['meal','こってりラーメン（店内・単品）',920,'ラーメン']],checked)
};
export const transit188=[['hankyu','桂',wi,13,wa],[80,'四条葛野大路',ki,null,kb]];
