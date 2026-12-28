import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';
const checked='2026-12-28';
const menuH='https://sumibiyakitoritoumaimesihoriya.owst.jp/foods', h='https://sumibiyakitoritoumaimesihoriya.owst.jp/', hmap='https://tabelog.com/kyoto/A2601/A260604/26045199/dtlmap/', nishi='https://eki.jr-odekake.net/top?id=0610118';
const k='https://tabelog.com/kyoto/A2601/A260603/26025340/', kmenu='https://togo.kyoto.jp/shops/%E5%A4%A9%E3%82%80%E3%81%99%E3%80%80%E3%81%8B%E3%81%BD%E3%82%8A/', nagi='https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0127.htm';
const rows=[
 ['horiuchi-kisshoin','foodarea-kisshoin','炭火やきとりとうまい飯 ほり家',34.97689927787903,135.73358207009693,'京都市南区吉祥院九条町1-7-1',h,hmap,'JR京都線 西大路駅南口から徒歩約8分（店公式）。',nishi,'火〜日10:00〜22:00（L.O.21:30）、月休。売り切れで早仕舞いの場合あり。店頭受取の条件は公式を確認。'],
 ['kapoli-oyake','nagitsuji','天むす かぽり',34.96993975790926,135.81464480996982,'京都市山科区大宅御供田町7 ローズハイム102',k,k+'dtlmap/','地下鉄東西線 椥辻駅。駅からの徒歩分数は未確認。',nagi,'火曜休の掲載。営業時間は媒体に差があるため来店前に店舗案内を確認。']
];
export const shops186=rows.map(([key,area,name,lat,lng,address,source,positionSource,access,accessSource,hours])=>({id:'food-'+key,area,name,category:'食事',type:'弁当',foodType:['弁当'],lat,lng,located:checked,address,source,positionSource,position:'店舗地図の代表点。',access,accessSource,hours,walk:null}));
export const prices186={
 'food-horiuchi-kisshoin':confirmed(menuH,'公式の店頭持ち帰り弁当の税込。店内の追加料金や喫煙条件をこの価格で保証しない。',[['bento','鳥ももの自家製から揚げ弁当（持ち帰り）',1000,'弁当']],checked),
 'food-kapoli-oyake':{checked,price:null,regular:null,surcharge:null,perks:[],unit:'唐揚げ弁当（持ち帰り、掲載参考）',basis:'地域の持ち帰り情報に税込表示。店頭の現在額は未確認。',conditions:'地域掲載は税込640円。更新日が確認できず、予算対象外。持ち帰りの受取時刻・在庫は店頭で確認。',reference:{amount:640,genre:'弁当',source:kmenu,budgetExcluded:true}}
};
export const transit186=[['jr','西大路','food-horiuchi-kisshoin',8,h],['tozai','椥辻','food-kapoli-oyake',null,nagi]];
