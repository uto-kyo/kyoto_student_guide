import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-28';
const rows=[
["kiki-sanjo", "sanjo", "おにぎり き喜", "弁当", 35.00711320787302, 135.77497182037314, "京都市東山区三吉町345-6", "https://www.onigirikiki.com/product/-/167", "https://www.kyoto-shiyakusho-lunch.net/archives/7965", "9:00から売切まで。不定休。", "おにぎり弁当（小ぶり3種・おかず付）", 650, "keihanMain", "三条", 3, "2026年5月の実注文価格。持帰り主体、イートインは小さな立食卓のみ。", "https://tabelog.com/kyoto/A2601/A260301/26040453/dtlmap/", "現地取材の税込価格"],
["menbo-shijo", "shijo", "めん坊 四条店", "うどん", 35.00398583706487, 135.76002417919025, "京都市下京区長刀鉾町8 三井ビルB1", "https://r.gnavi.co.jp/mvp2ds8w0000/", "https://r.gnavi.co.jp/mvp2ds8w0000/menu2/", "平日11:00、土日祝11:30から22:30（L.O.22:00）。2026/12/31・2027/1/1休業。1/2は17時開店、予約は18時から。", "玉子とじうどん", 750, "hankyu", "烏丸", 1, "店舗公開の通常単品。コース料金・予約価格とは別。店内全面禁煙。", "https://tabelog.com/kyoto/A2601/A260201/26009338/dtlmap/", "店舗公開メニュー額（本文に税込の語なし）"],
["kamogawa-seimenjo", "seven", "鴨川製麺所", "うどん", 34.98917482788232, 135.7684302501965, "京都市東山区日吉町228", "https://tabelog.com/kyoto/A2601/A260301/26034220/", "https://tabelog.com/kyoto/A2601/A260301/26034220/dtlmenu/", "通常11:00〜21:00。", "すうどん（並）", 650, "keihanMain", "七条", 1, "店舗掲載の税込。大盛・揚げ物・配達価格を含まない。全席禁煙。", "https://tabelog.com/kyoto/A2601/A260301/26034220/dtlmap/", "店舗公開の税込価格"],
["yamakawa-kawaramachi-sanjo", "city", "河原町三条 焼肉ヤマカワ", "定食", 35.00884593634076, 135.76847529517983, "京都市中京区石橋町25-1", "https://yakiniku-yamakawa-hanare.foodre.jp/", "https://www.kyoto-shiyakusho-lunch.net/archives/10470", "昼の提供時間・定休日は当日の店舗告知参照。", "焼肉定食（昼）", 980, "tozai", "京都市役所前", 4, "2026年9月改名後の同店の実注文例。夜コース・優待価格と別。客席分煙・喫煙専用室あり。", "https://tabelog.com/kyoto/A2601/A260202/26044367/dtlmap/", "改名後の現地取材税込価格"],
["onimaru-takashimaya", "kawara", "ごちそう焼むすび おにまる 京都高島屋SC店", "弁当", 35.0030468, 135.7683033, "京都市下京区四条通河原町西入真町52 京都高島屋T8 B1", "https://www.takashimaya.co.jp/kyoto/specialtystores/shop/23601", "https://www.kyoto-shiyakusho-lunch.net/archives/11923", "通常8:00開店。施設の休業日・営業時間変更に準ずる。", "炙りポークたまご＋ごちそう豚汁（個別注文の合計）", 770, "hankyu", "京都河原町", 1, "2026年12月の支店別実注文。単品407円＋363円。セット割引ではない。期間限定の別種類を含めず、地図座標は高島屋の施設代表点。", "https://www.takashimaya.co.jp/kyoto/specialtystores/access/", "個別実注文2品の税込合計"]
];
export const shops108=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='menbo-shijo'?{closure:{from:'2026-12-31',through:'2027-01-01',label:'年末年始休業',source:'https://ke62400.gorp.jp/'}}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:address.includes('イオンモール')||address.includes('京都高島屋T8')?'施設の代表点。店舗の正確な館内位置は各店舗案内を参照。':'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(service==='kyotoBusNorth1'?'（市バス北1号系統）':service==='kyotoBusSpecial13'?'（市バス特13号系統）':service==='kita8'?'（市バス北8号系統）':typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices108=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit108=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
