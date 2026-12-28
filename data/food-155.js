import {confirmed} from './food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['gusto-sagano','gusto-tokiwa','smartcoffee-uzumasa','minoya-daiei']);
const rows=[
["gusto-sagano","foodarea-kurumazaki","ガスト 京都嵯峨野店","洋食",35.01431763703778,135.6955498793398,"京都市右京区嵯峨野神ノ木町29-1","https://store-info.skylark.co.jp/gusto/map/018828/","https://digital-book.skylark.co.jp/library/books/261222_gt_menu_lunch_e-pattern/book/index.html","9:00～24:00の通常案内。対象ランチは平日。年末年始は公式を確認。","チーズINハンバーグランチ",879,"randenMain","有栖川",null,"店舗公式からリンクされた都市部セグメント価格の2026年12月22日版、2ページ目の税込。ライスまたはパン、日替わりスープ付き。平日10:30～17:00（祝日除外）。2026/12/29～2027/1/3は一部販売休止の案内があるため要確認。嵐電：https://www.keifuku.co.jp/randen_timetable.php","https://tabelog.com/kyoto/A2601/A260403/26014765/dtlmap/","店舗連結の公式E価格の通常平日ランチ税込",null],
["gusto-tokiwa","foodarea-uzumasa-west","ガスト 京都常盤店","洋食",35.01971263703837,135.70814187938547,"京都市右京区常盤村ノ内町1-4","https://store-info.skylark.co.jp/gusto/map/017811/","https://digital-book.skylark.co.jp/library/books/261222_gt_menu_lunch_e-pattern/book/index.html","営業時間は店舗公式。対象ランチは平日。年末年始は公式を確認。","若鶏グリルランチ",879,"randen","常盤",null,"店舗公式からリンクされた都市部セグメント価格の2026年12月22日版、4ページ目の税込。ライスまたはパン、日替わりスープ付き。平日10:30～17:00（祝日除外）。2026/12/29～2027/1/3は一部販売休止の案内があるため要確認。嵐電：https://www.keifuku.co.jp/randen_timetable.php","https://tabelog.com/kyoto/A2601/A260402/26021810/dtlmap/","店舗連結の公式E価格の通常平日ランチ税込",null],
["smartcoffee-uzumasa","foodarea-uzumasa-west","スマート珈琲店 太秦店","軽食",35.0147869778442,135.69980338050328,"京都市右京区太秦帷子ケ辻町11-22","https://www.smartcoffee.jp/information","https://tabelog.com/kyoto/A2601/A260402/26005988/dtlrvwlst/B526442172/","通常8:00～18:30・水曜休（公式）、朝のセット。","モーニングAセット（来店例）",800,"randenMain","帷子ノ辻",1,"トースト・オムレツ・サラダと飲み物の同支店来店例。現行税込は未確認で予算外。本店価格・他のセット・古い680円と混同しない。嵐電：https://www.keifuku.co.jp/randen_timetable.php","https://tabelog.com/kyoto/A2601/A260402/26005988/dtlmap/","現行税込未確認・来店時参考",null],
["minoya-daiei","foodarea-uzumasa-west","美濃屋（太秦・大映通り）","うどん",35.01388733784548,135.7020152404927,"京都市右京区太秦堀ケ内町31-3","https://r.gnavi.co.jp/kjwnu5ju0000/","https://map.yahoo.co.jp/v3/place/eDunXjzQ-N2/review","火曜日休の掲載。当日の営業は店舗案内を確認。","うどん定食（来店例）",900,"randen","撮影所前",null,"きざみうどん・ご飯・おかずの来店時参考額。同店の2026年営業と別実食は確認したが現在の税込価格は未確認。予算検索から除外。嵐電：https://www.keifuku.co.jp/randen_timetable.php","https://tabelog.com/kyoto/A2601/A260402/26008501/dtlmap/","現行税込未確認・来店時参考",null]
];
export const shops155=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='kacchan-haradani'?'店舗名が付いた地図の表示中心付近。正確な入口ではありません。':key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('イオンモール北大路')||address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusM1'?'（市バスM1号系統）':service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices155=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit155=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
