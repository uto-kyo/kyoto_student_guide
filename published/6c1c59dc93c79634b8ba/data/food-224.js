import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

const checked='2026-12-29';
const tb='https://tabelog.com/kyoto/A2601/';
const pic='https://tblg.k-img.com/restaurant/images/Rvw/';
const a=tb+'A260203/26019748/';
const b=tb+'A260202/26022938/';
const c=tb+'A260503/26003454/';
const d=tb+'A260501/26002526/';
const e=tb+'A260503/26007540/';
const f=tb+'A260202/26043324/';
const g=tb+'A260501/26029796/';
const h=tb+'A260501/26043816/';
const wo=(days,opens,closes)=>({days,opens,closes});
const monSat=[1,2,3,4,5,6];
const rows=[
  {
    id:'food-matsumoto-kuramaguchi',area:'kura',name:'まつもと食堂（鞍馬口）',type:'うどん',
    address:'京都市北区上御霊上江町239-1',lat:35.03775682565253,lng:135.75972974451852,
    source:e,positionSource:e+'dtlmap/',accessSource:e+'dtlmap/',
    route:['karasuma','鞍馬口',2],access:'地下鉄烏丸線 鞍馬口駅から徒歩約2分。鞍馬口通烏丸東入。',
    hours:'月～土の通常営業11:30～15:00（L.O.14:30）／17:00～20:30（L.O.20:00）、日曜休。全席禁煙。年末年始は店の最新案内を確認。',
    menu:pic+'385276/640x640_rect_71b8e393353dc9b613cb3c9f2eb83f32.jpg',
    item:['meal','きつねうどん（店内）',550,'うどん',[wo(monSat,690,870),wo(monSat,1020,1200)]],
    note:'2026年秋の店頭おしながきに全品税込と明記。日替わり定食750円やうどん・丼セット900円は別。'
  },
  {
    id:'food-sanbaka-kitano',area:'foodarea-kamishichiken',name:'三羽唐 北野天満宮店',type:'定食',
    address:'京都市上京区御前通一条下る東竪町125',lat:35.0261493978485,lng:135.73594295059277,
    source:g,positionSource:g+'dtlmap/',accessSource:'https://r.gnavi.co.jp/g3e8tj530000/map/',
    route:['randen','北野白梅町',7],access:'嵐電 北野白梅町駅から徒歩約7分。御前通一条下る。',
    hours:'通常の店内定食。営業時間・喫煙条件・年末年始は店舗の最新案内を確認（営業時間は掲載元で相違）。',
    menu:pic+'396600/640x640_rect_74fb9888c0c6a81a752dc8e14812903c.jpg',
    item:['meal','三羽唐定食（しお味・店内）',550,'定食'],
    note:'2026年4月と11月の店頭掲示で同額。11月訪問のご飯を増量した注文は追加料金あり。店頭表示総額に税込の語はなく、持ち帰りやミックス定食と区別。'
  },
  {
    id:'food-asakawa-senbon-demizu',area:'foodarea-kamishichiken',name:'オープンキッチンの弁当屋 あさ川',type:'弁当',
    address:'京都市上京区田中町418-1',lat:35.02002684785457,lng:135.74276289052614,
    source:'https://www.1000bura.com/shop/bento-asakawa',positionSource:a+'dtlmap/',accessSource:'https://www.ekiten.jp/shop_6487090/access/',
    route:[206,'千本出水',3],access:'市バス 千本出水から徒歩約3分。千本通西側の住宅地。',
    hours:'商店街の案内は通常10:00～21:00、店頭持ち帰り。年末年始や臨時営業は最新案内を確認。',
    menu:pic+'352094/640x640_rect_5276eb67de1e31618c543600830d1e2b.jpg',
    item:['meal','日替弁当 A・B（店頭持ち帰り）',700,'弁当'],
    note:'2026年の店頭日替わり枠はA・Bいずれも700円の表示総額。献立は日替わり。旧590円、C、配達の最低額は別。税込の語は現物で未確認。'
  },
  {
    id:'food-ninjin-mamenoki-kuramaguchi',area:'kura',name:'にんじんと豆の木',type:'弁当',
    address:'京都市上京区烏丸鞍馬口下ル上御霊中町457',lat:35.036993937849005,lng:135.759156470686,
    source:b,positionSource:b+'dtlmap/',accessSource:'https://retty.me/area/PRE26/ARE660/SUB11001/LCAT99/CAT905/',
    route:['karasuma','鞍馬口',1],access:'地下鉄烏丸線 鞍馬口駅から徒歩約1分。烏丸通沿い。',
    hours:'掲載時の通常営業時間11:00～21:00。店頭持ち帰り。年末年始・売切は店舗の最新案内を確認。',
    menu:pic+'400337/640x640_rect_43f46714497cf1547cee89e263ea7095.jpg',
    item:['meal','のり弁当（店頭持ち帰り）',730,'弁当'],
    note:'2026年12月の当該店手書きメニューに税抜676円・税込730円を併記。メイン以外の惣菜は日替わり。幕の内や単品惣菜は別。'
  },
  {
    id:'food-senbon-glover-kan',area:'foodarea-kamishichiken',name:'せんぼんぐらばー館',type:'ラーメン',
    address:'京都市上京区千本通笹屋町上ル笹屋4丁目304-8',lat:35.02822837453757,lng:135.74234773791517,
    source:'https://senbon.r-cms.jp/shop_detail/?id=70&pageID=3',positionSource:d+'dtlmap/',accessSource:d+'dtlmap/',
    route:[206,'千本中立売',2],access:'市バス 千本中立売から徒歩約2分。千本今出川からも徒歩圏。',
    hours:'2026年秋の店頭掲示の夜営業は17:00～20:30（L.O.20:00）、水・土曜休。昼営業は掲載差があるため店頭確認。全席禁煙・現金のみ。',
    menu:pic+'385562/640x640_rect_15576c039266257212ea62eb0ece919e.jpg',
    item:['meal','ラーメン（店内）',750,'ラーメン',[wo([0,1,2,4,5],1020,1200)]],
    note:'2026年10月の店頭通常メニューに全品税込と明記。長崎ちゃんぽん・皿うどんは980円の別商品。年末年始や注文締切は要確認。'
  },
  {
    id:'food-kyoto-karaage-kobo-senbon',area:'foodarea-kamishichiken',name:'レストラン 京都からあげ工房',type:'弁当',
    address:'京都市上京区中務町486-44 丸太町ビル1F',lat:35.01832363785672,lng:135.74613006050654,
    source:f,positionSource:f+'dtlmap/',accessSource:'https://r.gnavi.co.jp/bkd69nhm0000/map/',
    route:['tozai','二条',12],access:'地下鉄東西線 二条駅1番口から徒歩約12分。千本丸太町の東側。',
    hours:'掲載の通常営業10:00～21:00、全席禁煙。売切・年末年始は店舗案内を確認。',
    menu:pic+'360738/640x640_rect_c87ff779e4133bd797753ee9fa40380b.jpg',
    item:['meal','定番弁当（唐揚げ2個・店内可）',750,'弁当'],
    note:'2026年5月の改定後店頭ポスターで全品税込・店内で食事可能と明記。旧700円、別の組合せ、配送価格は別。'
  },
  {
    id:'food-karabako-tamaru',area:'foodarea-kamishichiken',name:'からばこ',type:'弁当',
    address:'京都市上京区田丸町377-2',lat:35.02514014785158,lng:135.7436085205772,
    source:h,positionSource:h+'dtlmap/',accessSource:h+'dtlmap/',
    route:[206,'千本中立売',3],access:'市バス 千本中立売から徒歩約3分。田丸町の店頭受取り。',
    hours:'店のチラシは11:30～21:00、月曜休・祝日は営業。持ち帰りとして掲載。別の店内喫煙区分は分煙の掲載があるため気になる場合は店舗で確認。',
    menu:pic+'397638/640x640_rect_e91495dd236d92365a543cc7fcab8a24.jpg',
    item:['meal','洋風の日替わり弁当（持ち帰り注文例）',750,'弁当'],
    note:'2026年12月の同店店頭案内と実注文額。献立は日替わりで、店頭の「650円より」や特注・配達の最低金額とは別。実注文に税込の明記なし。'
  },
  {
    id:'food-kashiwabe-kozo-kuramaguchi',area:'kura',name:'膳部 香蔵',type:'定食',
    address:'京都市北区小山下総町31-24',lat:35.03914923784739,lng:135.75838848070833,
    source:c,positionSource:c+'dtlmap/',accessSource:c+'dtlmap/',
    route:['karasuma','鞍馬口',5],access:'地下鉄烏丸線 鞍馬口駅から徒歩約5分。鞍馬口医療センター南西側。',
    hours:'店頭掲示は11:30～15:30（L.O.15:00）／18:00～20:30（L.O.20:00）、日休・祝は昼のみ。全席禁煙。年末年始は店の告知を確認。',
    menu:pic+'400910/640x640_rect_d97f42c36341600a37d3905a9920595e.jpg',
    item:['meal','日替わり定食（サラダ付き・店内）',800,'定食'],
    note:'2026年10月・12月の店頭掲示と店の通常日替わり投稿で800円。内容は日替わり。同額の総額掲示を採用し、税込の語は現物で未確認。'
  },
];

export const shops224=rows.map(({route,menu,item,note,...p})=>({...p,walk:typeof route[0]==='string'?route[2]:null,category:'食事',foodType:[...new Set([p.type,item[3]])],located:checked,position:'該当店舗の掲載地図の代表点。入口の実測ではありません。'}));
export const prices224=Object.fromEntries(rows.map(({id,menu,item,note})=>{
  const p=confirmed(menu,note,[item],checked);
  if(!item[4])p.items[0].serviceUnknown=true;
  return [id,p];
}));
export const transit224=rows.map(({id,route:[line,stop,minutes],accessSource})=>[line,stop,id,minutes,accessSource]);
