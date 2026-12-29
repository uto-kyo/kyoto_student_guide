import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const timingUnconfirmed=new Set(['bokuoji-ono']);
const rows=[
["donguri-yamashina","nagitsuji","どんぐり 山科店","お好み焼き",34.96755011791036,135.81334856994658,"京都市山科区大宅烏田町10","https://www.kyoto-donguri.co.jp/shop/yamashina.html","https://www.kyoto-donguri.co.jp/menu/okonomi-yaki_h.html","17:00〜24:00（L.O.23:30）。年末年始の営業は店舗案内を確認。全席禁煙。","豚玉（通常単品）",868,"tozai","椥辻",5,"新堀川店・山科店用の公式メニューでお好み焼の豚は税込868円。京都駅前店などの価格とは別。","https://tabelog.com/kyoto/A2601/A260603/26003924/dtlmap/","店舗別の通常税込",[{"days":[0,1,2,3,4,5,6],"opens":1020,"closes":1410}]],
["kinta-nagitsuji","nagitsuji","きん太 山科椥辻店","お好み焼き",34.970457127908716,135.81394376997554,"京都市山科区椥辻東潰26","https://kinta.co.jp/shop/nagitsuji/","https://kinta.co.jp/news/%E3%83%A9%E3%83%B3%E3%83%81%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85%EF%BC%88%E5%B9%B3%E6%97%A5%E3%83%BB%E5%9C%9F%E6%9B%9C-1100%E3%80%9C1500%EF%BC%89/","通常11:00〜23:00。2026/12/31は17時閉店、2027/1/1〜2休業。","焼そばランチ（豚・イカ、ご飯・みそ汁付き）",858,"tozai","椥辻",null,"公式共通ランチの税込額。祝日を除く平日・土曜11〜15時。店舗で実施状況を確認。","https://tabelog.com/kyoto/A2601/A260603/26011703/dtlmap/","本部ランチ表・税込、店舗適用要確認",[{"days":[1,2,3,4,5,6],"opens":660,"closes":900}]],
["bokuoji-ono","ono","ボクとおじいちゃん","定食",34.96372906791162,135.80965789991058,"京都市山科区勧修寺瀬戸河原町118","https://tabelog.com/kyoto/A2601/A260603/26041387/","https://retty.me/area/PRE26/ARE112/SUB11301/100001760483/","通常は月火木金11〜16時、水土日祝休。時間外・定休日の予約営業は別。","おにぎり定食",700,"tozai","小野",10,"店舗の通常税込。カフェ単品や時間外の予約は別。駅は店舗案内の徒歩10分を採用。","https://tabelog.com/kyoto/A2601/A260603/26041387/dtlmap/","店舗別の通常税込",null],
["azuki-higashino","higashino","おうちカフェ Azuki","定食",34.97833096,135.81853771,"京都市山科区東野中井ノ上町7-19","https://page.line.me/waj3047f","https://page.line.me/waj3047f","月曜のみ営業。臨時休業と食事の提供時間は店舗へ。","月曜の日替わりランチ（公式掲載額）",500,"tozai","東野",7,"店公式LINEのランチ欄。500円のパフェとは別メニュー。課税表示と当日額を証明できないため参考表示のみ。","https://map.yahoo.co.jp/v3/place/6nhOsiJeBTs","現在額・税込明記は未確認",null],
["udomura-nishinoyama","nagitsuji","うどん村","うどん",34.97131981790279,135.79706886999608,"京都市山科区西野山射庭ノ上町24-9","https://tabelog.com/kyoto/A2601/A260603/26004572/","https://tabelog.com/kyoto/A2601/A260603/26004572/dtlrvwlst/","営業日・季節の提供は店舗に確認。現地資料では全席禁煙。","肉おろしうどん（現地掲載例）",980,"keihanYamashina29","射庭ノ上町",null,"現地の掲載例を参考表示。店舗による現在の税込額・提供期間は未確認。京阪バス29の停留所は公式運賃表で確認。","https://tabelog.com/kyoto/A2601/A260603/26004572/dtlmap/","税込明記・現在の提供は未確認",null]
];
export const shops149=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='kinta-nagitsuji'?{closure:{from:'2027-01-01',through:'2027-01-02',label:'年末年始休業',source:'https://kinta.co.jp/news/%e3%80%902026%e5%b9%b4%e3%80%9c2027%e5%b9%b4%e3%80%91%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e3%81%ae%e5%96%b6%e6%a5%ad%e6%99%82%e9%96%93%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:key==='elfa-cafe'?'運営法人が掲載する敷地の代表点。入口の実測ではありません。':address.includes('京都ポルタ')||address.includes('BiVi二条')||address.includes('京都アバンティ')||address.includes('悠々館')||address.includes('ミュー阪急桂')||address.includes('イズミヤ堀川丸太町')||address.includes('イオンモールKYOTO')||address.includes('イオン京都洛南')||address.includes('MOMOテラス')||address.includes('ラクト山科')||address.includes('イオンタウン')||address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusSouth1'?'（市バス南1号系統）':service==='kyotoBusSouth3'?'（市バス南3号系統）':service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':service==='keihanKyotoNakayama'||service==='keihanKyotoTsukahara'||service==='keihanKyotoShimizu'?'（京阪京都交通バス）':service==='keihanYamashina29'||service==='keihanYamashina20'?'（京阪バス）':service==='kyotoBusWest6'?'（市バス西6号系統）':service==='kyotoBusWest3'?'（市バス西3号系統）':service==='kyotoBusWest5'?'（市バス西5号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

function branchPrice(key,priceSource,conditions,meal,yen,genre,windows){
  const record=confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked);
  if(timingUnconfirmed.has(key)) record.items[0].serviceUnknown=true;
  return record;
}

export const prices149=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,basis?.includes('未確認')?{checked,price:null,regular:null,surcharge:null,perks:[],unit:meal,conditions,basis,reference:{amount:yen,genre,source:priceSource}}:{...branchPrice(key,priceSource,conditions,meal,yen,genre,windows),...(basis?{basis}:{})}]));
export const transit149=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
