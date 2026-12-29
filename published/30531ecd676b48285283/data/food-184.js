import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28', lunch='https://chojiro.com/pages/lunch', holiday='https://chojiro.com/cdn/shop/files/CHOJIRO_2026NewYearHolidaySeason_SalesSystem-3.pdf';
const listing=[
 ['chojiro-kamikatsura','foodarea-kamikatsura','にぎり長次郎 上桂店',34.9869969,135.6975387,'京都市西京区上桂三ノ宮町50-3',180164,'hankyuArashi','上桂',7,'阪急嵐山線 上桂駅から店舗案内で徒歩約7分。','https://r.gnavi.co.jp/15v5mx9w0000/map/'],
 ['chojiro-kyoto-uzumasa','foodarea-uzumasa-west','にぎり長次郎 京都太秦店',35.0211548,135.7004515,'京都市右京区太秦北路町20-2',180218,93,'太秦北路町',null,'京都市バス93号系統 太秦北路町。停留所からの徒歩分数は未確認。別経路は嵐電北野線 常盤駅から徒歩約6分。','https://www2.city.kyoto.lg.jp/kotsu/busdia/keitou/kto/09300.htm']
];
const source=id=>'https://store.srsholdings.com/chojiro/detail/'+id+'/';
const ramen='food-bamiyan-aeon-gojo',mall='https://kyotogojo.aeonmall.jp/access/';
const ramenSource='https://www.skylark.co.jp/en/bamiyan/menu/menu_detail.html?mid=241_80896';
export const shops184=[
 ...listing.map(([key,area,name,lat,lng,address,id,_line,_stop,_minutes,access,accessSource])=>({id:'food-'+key,area,name,category:'食事',type:'定食',foodType:['定食'],lat,lng,located:checked,address,source:source(id),positionSource:source(id),position:'支店公式の地図ピン。',access,accessSource,walk:null,hours:'通常ランチは平日11:00〜15:00（L.O.14:30）。土日祝と2026年12月26日〜2027年1月3日はランチ休止。12月31日〜1月2日は店内営業なし。'})),
 {id:ramen,area:'foodarea-nishikyogoku',name:'バーミヤン イオンモール京都五条店',category:'食事',type:'ラーメン',foodType:['ラーメン'],
  lat:34.997351,lng:135.727218,located:checked,address:'京都市右京区西院追分町25-1 イオンモール京都五条3F バーミヤン',
  source:'https://store-info.skylark.co.jp/bamiyan/map/171586/',positionSource:mall,position:'イオンモール京都五条の代表点。店は3F。',
  access:'京都市バス32号系統 中ノ橋五条の目の前に施設入口。店は館内3F。',accessSource:mall,walk:null,hours:'通常11:00〜22:00（店舗公式）。年末年始は館・店舗案内を確認。'}
];
export const prices184=Object.fromEntries(listing.map(([key])=>{
 const p=confirmed(lunch,'通常の平日昼の店内税込。別料金のうどん付き・宅配は含まない。2026年12月26日〜2027年1月3日は公式の販売休止期間。',[['meal','寿司盛り合わせ 赤だし（平日昼・店内）',980,'定食',[{days:[1,2,3,4,5],opens:660,closes:870}]]],checked);
 p.items[0].serviceException={from:'2026-12-26',through:'2027-01-03',reason:'年末年始は通常ランチ休止'};
 return ['food-'+key,{...p,conditions:p.conditions+' 年末年始公式: '+holiday}];
}));
prices184[ramen]={checked,price:null,regular:null,surcharge:null,perks:[],unit:'バーミヤンラーメン（通常・店内、公式標準の参考）',
 basis:'本部の通常税込。個店価格未確認のため予算対象外。',conditions:'公式の商品ページで税込714円。支店の実額を確認できていないため、予算には使用しない。キャンペーン・宅配・子ども料金とは別。',
 reference:{amount:714,genre:'ラーメン',source:ramenSource,budgetExcluded:true}};
export const transit184=[...listing.map(([key,_area,_name,_lat,_lng,_address,_id,line,stop,minutes,_access,accessSource])=>[line,stop,'food-'+key,minutes,accessSource]),[32,'中ノ橋五条',ramen,null,mall]];
