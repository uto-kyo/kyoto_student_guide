// © OpenStreetMap contributors (ODbL)　店舗・建物の代表点。入口・徒歩経路は未確認。
import {confirmed} from '../../../published/648c4a4a898aa9713156/data/food-04.js';
const checked='2026-12-13';
export const shops05=[], prices05={}, kairiki={};
function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key;
  shops05.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  prices05[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}

for(const [key,regular,large] of [['kita',869,1023],['muromachi',869,1023],['sanjo',869,1023],['kyoto',935,1089],['nijo',869,1023]]){
  const p=confirmed('https://www.kairikiya.co.jp/menu/2',
    '店内・割引前。中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き（単品対象外）。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。唐揚げ定食は麺に319円追加、白ご飯の並・大は無料。',
    [['standard','京都背脂醤油ラーメン（並）',regular,'ラーメン'],
     ['large','京都背脂醤油ラーメン（大）',large,'ラーメン'],
     ['fried','京都背脂醤油ラーメン（並）＋唐揚げ定食',regular+319,'定食']]);
  p.items[2].upgrade='定食の白ご飯は並・大に変更無料。麺の大盛は別料金。';
  kairiki['food-kairiki-'+key]={...p,group:'kairiki',perks:['学割','大盛無料'],
    basis:'公式店舗別料金区分'+(key==='kyoto'?'B':'A')+'・税込',distribution:['2026-10-01','2027-03-31'],
    benefitSource:'https://www.kairikiya.co.jp/news/7070'};
}

const sobaHours=[{days:[0,1,2,3,4,5,6],opens:600,closes:1215}];
const soba=confirmed('https://www.ogiso-seifunjo.com/menu/',
  '店内の普通盛り。かけ・ぶっかけは施設の特典除外額と本部の表示が一致。中盛＋100円、大盛＋200円は本部案内。ざるの価格は施設内で640円と680円の記載があり保留。',
  [['kake','かけそば（並）',680,'軽食',sobaHours],['cold','ぶっかけそば（並）',680,'軽食',sobaHours]]);
soba.items.push({key:'zaru',unit:'ざるそば',regular:null,student:null,surcharge:null,genre:'軽食',
  service:sobaHours,unconfirmed:true,upgrade:'ざるだけ並・中・大が同額。特ざるは別。'});
add('ogiso','kita','小木曽製粉所 イオンモール北大路店',['n10693145908',35.0448658,135.7580129],
  '北区小山北上総町49-1','北大路駅直結、イオンモール北大路1階フードコート','10:00〜21:00（注文20:15まで）',
  'https://kitaoji.aeonmall.jp/shop/bfb9272f-24e8-413c-bc9b-c5260dc6cf47',['軽食'],soba.unit,
  soba.conditions,{...soba,basis:'施設の支店案内と本部メニューを照合・税込',perks:['大盛無料'],benefitSource:soba.priceSource});
add('umami','kitayama','京都下がも 旨味ひとつ',['n10693112596',35.0484255,135.7675407],
  '左京区下鴨萩ヶ垣内町40-4','北山駅の南、下鴨中通沿い','11:30〜14:30、17:00〜20:00（注文19:30まで）。月・第1第3火休、祝日要確認',
  'https://tabelog.com/kyoto/A2601/A260503/26028009/',['うどん'],'うどん','現行の税込額と増量条件は未確認。');
add('koanosuke','demachi','こあの助',['n4140586392',35.029112,135.77912],
  '左京区田中門前町28-14 吹上ビル2階','百万遍交差点の西','月〜金11:30〜14:30、17:00〜20:30。土日休',
  'https://www.hotpepper.jp/strJ000711959/',['軽食'],'グリーンカレー','掲載当時はチキン追加300円。現在の料金は未確認。',
  {basis:'ホットペッパー掲載時・税込',historical:{amount:790,asOf:'2023-10-04',source:'https://www.hotpepper.jp/strJ000711959/food/'}});
add('caravan','east','キッチンハウス キャラバン',['n13745766344',35.0199214,135.7824452],
  '左京区聖護院東町7','丸太町通から錦林小学校横を北へ。最寄りは神宮丸太町駅',null,
  'https://www.kyotokan.jp/read/my-local-guide-kyoto-11-01/',['定食','丼'],'親子丼・ミックスフライ定食',
  '学生4人以上で各50円引きとの紹介あり。現在の実施状況と価格は未確認。',{accessSource:'https://tabelog.com/kyoto/A2601/A260302/26021481/'});
const papa='https://kitchenpapa.net/menu.html';
add('kitchen-papa','ima','洋食屋キッチンパパ',['n3971491733',35.032532,135.7424549],
  '上京区姥ヶ西町591','千本今出川から徒歩約3分、大米米穀店の奥。今出川駅から西へ1.5km以上、バス代別途',null,
  'https://kitchenpapa.net/',['洋食','定食'],'自家製デミグラスソースハンバーグ','白ご飯のおかわり無料。税区分は未確認。',
  {basis:'公式メニュー・税区分未確認',perks:['おかわり'],benefitSource:papa,evidence:{kind:'shop',source:papa,asOf:checked,amount:1800}});
const marushin='https://marushinhanten.com/menu/';
add('marushin','east','マルシン飯店',['w288137956',35.008975,135.777952],
  '東山区東大路三条下る南西海子町431-3','三条通の南、東大路通沿い','11:00〜翌6:00（注文5:45まで）。火休',
  marushin,['中華','丼'],'チャーハン','店内メニューの税区分は未確認。',
  {basis:'公式メニュー・税区分未確認',evidence:{kind:'shop',source:marushin,asOf:checked,amount:900,genre:'中華',more:[['天津飯',950,'丼'],['中華丼',950,'丼']]}});
const shinpuku='https://shinpukusaikan.net/menu.html';
add('shinpuku','kyoto','新福菜館 本店',['n274017002',34.9867552,135.762489],
  '下京区東塩小路向畑町569','京都駅の東、たかばし','9:00〜20:00。水休（要確認）',
  shinpuku,['中華','ラーメン'],'焼き飯','中華そば（小）と焼き飯は2026年3月の訪問記と同額。店による税込明示と焼き飯の単品可否は未確認。',
  {basis:'公式メニュー・税区分未確認',accessSource:'https://tabelog.com/kyoto/A2601/A260101/26000791/',
   evidence:{kind:'shop',source:shinpuku,asOf:checked,amount:600,genre:'中華',more:[['中華そば（肉なし）',750,'ラーメン'],['中華そば（小）',800,'ラーメン'],['中華そば（並）',950,'ラーメン']]}});
add('genkiya','shijo','弁当 元気や 四条大宮店',['n5004840621',35.0035483,135.7512548],
  '下京区四条通堀川西入唐津屋町531-2','四条堀川から西へ。最寄りは阪急大宮駅',null,
  'https://tabelog.com/kyoto/A2601/A260203/26007448/',['弁当'],'持ち帰り弁当','現行の店頭価格は未確認。');
add('kamadoya','gojo','本家かまどや 烏丸五条店',['n810669919',34.9945519,135.7599319],
  '下京区烏丸通五条下ル大坂町397-4','五条駅の南、烏丸通沿い','10:00〜20:00',
  'https://www.honkekamadoya.co.jp/shop/%E7%83%8F%E4%B8%B8%E4%BA%94%E6%9D%A1%E5%BA%97/',['弁当'],'中華弁当',
  'エビチリ・カラアゲ・シュウマイ。支店での取扱いと価格は未確認。',
  {basis:'本部メニュー・支店未確認',reference:{source:'https://www.honkekamadoya.co.jp/menu/',amount:700,genre:'弁当'}});
const kyoichi=confirmed('https://kyoichi-honten.jp/?page_id=47','店内通常量。麺・丼の大盛は各250円追加。セット別。',
  [['egg','玉子丼',850,'丼'],['oyako','親子丼',1000,'丼'],['noodle','名代 中華そば',900,'ラーメン'],['udon','きつねうどん',900,'うどん']]);
add('kyoichi','shijo','京一 本店',['n11625984269',35.0041898,135.7482049],
  '中京区壬生坊城町1-4','最寄りは阪急大宮駅。四条烏丸から西へ約1km','11:00〜20:00。木・第3第4水休',
  'https://kyoichi-honten.jp/',['丼','ラーメン','うどん'],kyoichi.unit,kyoichi.conditions,kyoichi);
