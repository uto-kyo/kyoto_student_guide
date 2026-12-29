import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

const donguri='food-donguri-shinhorikawa';
const taka='food-takabashi-shijo-kawaramachi';
const checked='2026-12-29';
const bus='https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/menu384.htm';
const takaAccess='https://map.yahoo.co.jp/v3/place/lSjul_aWNIE';
export const shops205=[
 {id:donguri,area:'foodarea-tambabashi',name:'どんぐり 新堀川店',category:'食事',type:'お好み焼き',foodType:['お好み焼き'],lat:34.94375217790592,lng:135.75193420974927,located:checked,address:'京都市伏見区毛利町60',source:'https://www.kyoto-donguri.co.jp/shop/shinhorikawa.html',positionSource:'https://tabelog.com/kyoto/A2601/A260601/26002700/dtlmap/',position:'店舗住所と照合した地図上の店の代表点',access:'市バス南3 油小路丹波橋・アクト京都前。',accessSource:bus,walk:null,hours:'通常17:00〜24:00（L.O.23:30）、不定休。昼営業なし。'},
 {id:taka,area:'shijo',name:'京都ラーメンたかばし 四条河原町店',category:'食事',type:'ラーメン',foodType:['ラーメン','中華'],lat:35.00697057787109,lng:135.76862145037614,located:checked,address:'京都市中京区山﨑町252-1 河原町竹本ビルB1',source:'https://takabashi.com/',positionSource:'https://tabelog.com/kyoto/A2601/A260201/26045101/dtlmap/',position:'店舗住所と照合した地図上の店の代表点',access:'阪急京都本線 京都河原町駅3出口から徒歩約4分（地図掲載）。',accessSource:takaAccess,walk:4,hours:'通常日〜木11:00〜23:00、金土11:00〜24:00（L.O.各30分前）。年末年始は店舗公式を確認。'}
];
export const prices205={
 [donguri]:confirmed('https://www.kyoto-donguri.co.jp/menu/okonomi-yaki_h.html','新堀川店掲載の通常店内税込。夕方17時から、他支店・持ち帰り・クーポンは別。',[['meal','定番ソース焼そば（通常・店内）',858,'お好み焼き',[{days:[0,1,2,3,4,5,6],opens:1020,closes:1410}]]],checked),
 [taka]:confirmed('https://takabashi.com/menu/260520_shijo.pdf','四条河原町店公式PDFの全品税込表。焼飯の並単品とラーメンの並単品。ラーメン注文時の焼飯半セット、持ち帰り、学割は別。',[['ramen','たかばしラーメン 並（通常・店内単品）',880,'ラーメン'],['meal','焼飯 並（通常・店内単品）',690,'中華']],checked)
};
export const transit205=[['kyotoBusSouth3','油小路丹波橋・アクト京都前',donguri,null,bus],['hankyu','京都河原町',taka,4,takaAccess]];
