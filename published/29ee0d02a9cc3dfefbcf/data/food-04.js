// © OpenStreetMap contributors (ODbL)　店舗・建物の代表点。入口や徒歩経路には使わない。
const checked='2026-12-13';
export const additions=[];
export const offers={};
function add(key,area,name,point,address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key,[osmId,lat,lng]=point;
  additions.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  offers[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}
const breakfast=[{days:[0,1,2,3,4,5,6],opens:450,closes:660}];
const lunch=[{days:[0,1,2,3,4,5,6],opens:690,closes:840}];
export function confirmed(priceSource,conditions,rows,menuChecked=checked){
  const items=rows.map(([key,unit,regular,genre,service])=>({key,unit,regular,genre,service,surcharge:0,student:null}));
  const {regular,unit}=items[0];
  return {checked:menuChecked,meal:true,priceSource,conditions,basis:'店舗別公式メニュー・税込',perks:[],items,
    price:regular,regular,unit,surcharge:0};
}
export function toast(pdf,yen,room){
  return confirmed('https://www.shinshindo.jp/menu/up/docs/'+pdf+'.pdf',
    '朝食 7:30〜11:00。'+room+'で店内利用。標準ドリンク付き。追加注文・変更料金は別。現在の提供状況は要確認。',
    [['toast','トーストセット（朝食）',yen,'軽食',breakfast]]);
}
add('friend','kitayama','フレンドフーズ 下鴨店',['n1717929100',35.0483056,135.7704815],
  '左京区下鴨北園町10-6','北山駅から南東','10:00〜21:00','https://www.friendfood.jp/',
  ['惣菜'],'スーパーの惣菜','持ち帰り。パックの量・当日の品揃え・値引き時刻は未確認。');
add('briant','kitayama','ブリアン 北山本店',['n9632266949',35.0512535,135.7640072],
  '北区上賀茂岩ケ垣内町33-39','北山駅の西側','2階レストラン7:30〜18:00（L.O.17:00）。サンドは11:00から。月曜休、祝日は営業し振替休あり。2階は2026/12/26〜2027/1/2休業。',
  'https://briant.yokacorp.com/shop_kyoto_kitayama.html',['パン','軽食'],'ミックスサンド（店内）','',
  confirmed('https://drive.google.com/file/d/1DEHX3ospf1nG4gG3_53CAuN6platGTfs/view',
    '北山本店2階の一品料理。ハム・焼き玉子・野菜を挟んだサンド。ドリンクやパンの追加セットは別料金。1階の持ち帰りとは別。',
    [['meal','ミックスサンド（店内）',1320,'軽食',[{days:[0,2,3,4,5,6],opens:660,closes:1020}]]],'2026-12-30'));
additions.find(p=>p.id==='food-briant').closure={
  from:'2026-12-26',through:'2027-01-02',label:'2階レストラン年末年始休業',source:'https://briant.yokacorp.com/'
};
const hohi='https://tabelog.com/kyoto/A2601/A260503/26002211/';
add('hohi','kita','廣東餐館 鳳飛',['n7689661185',35.0440434,135.7514853],
  '北区紫野下鳥田町37-1','北大路駅の西。最寄りバス停は下鳥田町','木〜土12:00〜13:30、17:00〜20:00（来店前に確認）',
  hohi,['中華'],'炒飯','訪問者の注文記録。店頭での現行額と税込表示は未確認。',
  {basis:'食べログ・訪問日の記録',historical:{amount:750,asOf:'2026-10-10',source:hohi}});
const oto='https://www.ootoya.com/menu_list/index/22370';
add('otoya','kita','大戸屋ごはん処 イオンモール北大路店',['n10693145906',35.0452751,135.7584571],
  '北区小山北上総町49-1','イオンモール北大路1階',null,oto,['定食','丼'],null,null,
  confirmed(oto,'店内の通常サイズ。単品価格や持ち帰り価格とは別。',
    [['chicken','香味唐揚げ定食',980,'定食'],['oyako','炭火焼き鶏の親子丼',990,'丼'],['tofu','ピリ辛本格マーボードーフ定食',990,'定食']]));
add('matsunoya','ima','松乃家',['n13293620976',35.030708,135.7580017],
  '上京区室町通今出川上ル裏築地町96','今出川駅から室町通へ','11:00〜16:00、17:00〜21:00、日休・祝不定休',
  'https://ja.kyoto.travel/tourism/single01.php?category_id=4&tourism_id=2492',['丼','うどん'],'丼・うどん',
  '室町通の食堂。大盛の追加料金・学生特典は未確認。');
add('bleu','ima','パンドブルー 堀川今出川本店',['n4571438724',35.0298654,135.7506695],
  '上京区西船橋町322','堀川今出川交差点から徒歩1分（駅からの分数ではありません）','8:00〜17:00、木休',
  'https://www.pin-de-bleu.jp/',['パン','軽食'],'持ち帰りパン','サイトの表題にある均一額は対象商品と現行価格を照合できず、予算から除外。');
const ryu='https://www.leafkyoto.net/store/210212_bakely_ryugetsudo/';
add('ryu','demachi','ベーカリー柳月堂',['n3259459464',35.03025,135.774004],
  '左京区田中下柳町5-1','出町柳駅の東側',null,ryu,['パン','軽食'],'くるみパン1個',
  '取材時の単品。現在の持ち帰り価格は未確認。',{basis:'Leaf KYOTO 掲載時の税込額',historical:{amount:110,asOf:'2022-03-25',source:ryu}});
add('tanaka','demachi','旬菜 田中でたなか',['n12556016501',35.0287175,135.7731772],
  '左京区田中下柳町13-6','出町柳駅徒歩1分（店舗案内）','11:30〜14:00、17:00〜23:00',
  'https://www.tanakadetanaka.com/',['定食'],null,null,
  confirmed('https://www.tanakadetanaka.com/menu.html','昼限定 11:30〜14:00（不定休・営業日要確認）。小鉢5品とみそ汁付き。旬の日替わり定食は1,000円からのため予算・合計には使いません。',
    [['sea','海鮮丼定食（昼）',1200,'定食',lunch],['fish','刺身定食（昼）',1500,'定食',lunch]]));
const okuda='https://kyotopi.jp/articles/OCpAC';
add('okuda','demachi','とんかつ処 おくだ',['n5012434023',35.0334589,135.7807622],
  '左京区田中里ノ前町55','百万遍の北、田中里ノ前交差点近く。最寄りは元田中駅',null,okuda,['定食'],'ロースかつ定食',
  '店外掲示の取材記事。最新の店頭価格は未確認。',{basis:'Kyotopi 取材記事・税込',historical:{amount:1600,asOf:'2026-01-24',source:okuda}});
