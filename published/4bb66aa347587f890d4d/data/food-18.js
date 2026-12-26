import {confirmed} from '../../../published/9509478bea479e8e9d0d/data/food-04.js';

// © OpenStreetMap contributors (ODbL)　店舗・建物の代表点。入口や実歩行時間は未実測。
const checked='2026-12-27';
const notice='臨時休業・年末年始の営業は未確認。';
export const shops18=[], prices18={};

function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,price,extra={}){
  const id='food-'+key;
  shops18.push({
    id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType,...extra
  });
  prices18[id]=price;
}

const dhaulagiriLunch=[{days:[0,1,2,3,4,5,6],opens:660,closes:885}];
const dairikiHours=[{days:[1,2,3,4,5],opens:660,closes:1020},{days:[6],opens:660,closes:900}];

// 1. 左京区・元田中（叡山電鉄 元田中駅周辺）
add('golira','mototanaka','キッチンごりら',['w558434915',35.0344951,135.7840385],
  '京都市左京区田中樋ノ口町17-3',
  '叡山電鉄 叡山本線 元田中駅から徒歩5分。京都市バス3号系統 田中樋ノ口町から北へ徒歩2分（店舗案内）。',
  '平日 11:30〜14:15(L.O.)・18:00〜21:15(L.O.)、土日祝 11:00〜14:15(L.O.)・18:00〜21:15(L.O.)。不定休。'+notice,
  'https://kitchen-golira.info/',['定食','洋食'],
  {...confirmed('https://kitchen-golira.info/menu/',
    '付け合わせ・ご飯・豚汁付きの通常メニュー税込価格。提供時間帯・学割は未確認。',
    [['rosu','ロースカツ（150g・ご飯・豚汁付き）',900,'定食']],checked),
    priceCaption:'店舗公式・税込'},
  {accessSource:'https://kitchen-golira.info/shopinfo/'});

add('tengu-mototanaka','mototanaka','てんぐ食堂',['w573753940',35.0355185,135.7806787],
  '京都市左京区田中西大久保町47',
  '叡山電鉄 叡山本線 元田中駅周辺。徒歩分数は公式未確認。',
  '10:00〜16:00。火曜定休。'+notice,
  'https://kyotopi.jp/articles/hYcBS',['うどん','丼'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'牛すじカレーうどん',checked,
    basis:'地域取材・税込',
    conditions:'2025年6月15日取材時の店内税込額。かけうどん・かけそば300円、メインは500〜700円帯の記載あり。現行価格は店頭確認。',
    evidence:{kind:'article',source:'https://kyotopi.jp/articles/hYcBS',asOf:'2025-06-15',amount:900,genre:'うどん',
      more:[['かけうどん',300,'うどん']]}});

add('kafugen','mototanaka','中国料理 火楓源',['n6448927185',35.0332413,135.780606],
  '京都市左京区田中里ノ前町54-1 ハイツ里の前1F',
  '叡山電鉄 叡山本線 元田中駅周辺。徒歩分数は公式未確認。',
  '11:00〜15:00、17:00〜23:00。不定休。'+notice,
  'https://kyotopi.jp/articles/YjQDk',['中華','定食'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'中華料理・定食',checked,
    basis:'店舗案内・価格未確認',
    conditions:'元田中の中国料理店。現行の店内税込価格・ランチ定食の提供条件は店頭確認。'});

// 2. 左京区・一乗寺（叡山電鉄 一乗寺駅周辺）
add('dhaulagiri-ichijoji','ichijoji','ナマステダウラギリ 一乗寺店',['w566498877',35.0433769,135.7867486],
  '京都市左京区一乗寺払殿町50-2',
  '叡山電鉄 叡山本線 一乗寺駅から徒歩約1分（59m、店舗掲載）。',
  '月〜日 11:00〜15:00（L.O.14:45）、17:00〜22:30。定休日なし。'+notice,
  'https://www.hotpepper.jp/strJ004402673/',['カレー'],
  {...confirmed('https://www.hotpepper.jp/strJ004402673/lunch/',
    '店内ランチ 11:00〜14:45 L.O.の通常税込価格。ナン1枚無料おかわり可（対象セットは店頭確認）。学生セット（1,000円以下記載）は通常価格と別商品。',
    [['rice','カレーライス（サラダ付き）',700,'カレー',dhaulagiriLunch],
     ['nan','ナンカレーランチ（日替わりカレー・ナン・サラダ）',750,'カレー',dhaulagiriLunch],
     ['set-a','Aランチ（カレー・ナン・ライス・サラダ・ドリンク）',880,'カレー',dhaulagiriLunch]],checked),
    perks:['おかわり'],benefitSource:'https://www.hotpepper.jp/strJ004402673/',priceCaption:'店舗掲載ランチ'});

add('sennari','ichijoji','せんなり',['w191038684',35.0447964,135.7885404],
  '京都市左京区一乗寺里ノ西町52',
  '叡山電鉄 叡山本線 一乗寺駅東側。徒歩分数は公式未確認。',
  '昼・夜営業、日曜定休（来店前に要確認）。'+notice,
  'https://kyotopi.jp/articles/6azLQ',['定食','うどん'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'おふくろ定食',checked,
    basis:'Kyotopi 掲載時の価格',
    conditions:'過去の取材記事掲載額。現行の店内税込価格・営業時間は店頭確認。',
    historical:{amount:750,asOf:'2016-02-05',source:'https://kyotopi.jp/articles/6azLQ'}});

add('gokkei','ichijoji','麺屋 極鶏 一乗寺本店',['w497325737',35.0472113,135.7871157],
  '京都市左京区一乗寺西閉川原町29-7',
  '叡山電鉄 叡山本線 一乗寺駅から徒歩5分（店舗公式）。',
  '11:30〜22:00。月曜定休。'+notice,
  'https://gokkei.co.jp/gokkei-main-store/',['ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'鶏だく',checked,
    basis:'店舗公式・価格未確認',
    conditions:'公式ページに営業時間・住所・メニュー名を掲載。現行の店内税込価格は店頭券売機で確認。'},
  {accessSource:'https://gokkei.co.jp/store-information/'});

add('tentenyu-ichijoji','ichijoji','天天有 本店',['n1736439296',35.046087,135.7859779],
  '京都市左京区一乗寺西杉ノ宮町49',
  '叡山電鉄 叡山本線 一乗寺駅周辺。徒歩分数は公式未確認。',
  '水曜定休。営業時間・早仕舞いは来店前に要確認。'+notice,
  'https://osumituki.com/kyoto-ramen/88709.html',['ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'中華そば（並）',checked,
    basis:'取材記事掲載時の価格',
    conditions:'過去の取材記事掲載額。現行の店内税込価格・営業時間は店頭確認。',
    historical:{amount:800,asOf:'2024-08-27',source:'https://osumituki.com/kyoto-ramen/88709.html'}});

add('enaku','ichijoji','つけめん 恵那く',['n6559861768',35.0442449,135.7857867],
  '京都市左京区一乗寺高槻町20-2',
  '叡山電鉄 叡山本線 一乗寺駅周辺。徒歩分数は公式未確認。',
  '火曜・第3水曜定休。売切終了あり。'+notice,
  'https://kyotopi.jp/articles/7dhfJ',['ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'得製つけめん大盛り',checked,
    basis:'Kyotopi 掲載時の価格',
    conditions:'過去の取材記事掲載額。現行の店内税込価格・並盛価格は店頭確認。',
    historical:{amount:1080,asOf:'2017-08-27',source:'https://kyotopi.jp/articles/7dhfJ'}});

// 3. 左京区・北白川・修学院
add('akatsuki','chayama','ラーメン あかつき',['n2259924903',35.0312368,135.7913634],
  '京都市左京区北白川瀬ノ内町18-2',
  '京都市バス5号系統 北白川別当町停留所付近。白川通沿い。徒歩分数は公式未確認。',
  '11:30〜翌3:00（L.O.翌2:45）。'+notice,
  'https://kyotopi.jp/articles/eTYbB',['ラーメン','定食'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'ラーメン（並）',checked,
    basis:'店舗案内・価格未確認',
    conditions:'北白川・白川通沿いの豚骨醤油ラーメン店。現行の店内税込価格・学割条件は店頭確認。'});

add('kobayashiya','shugakuin','そば処 小林家',['w740645820',35.0542466,135.7988331],
  '京都市左京区修学院室町17',
  '叡山電鉄 叡山本線 修学院駅から徒歩15分（店舗公式）。京都市バス5号系統 修学院離宮道方面。',
  '営業時間・定休日は公式案内を確認。'+notice,
  'https://kyoto-kobayashiya.com/shop/',['うどん','丼','ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'中華そば・衣笠丼',checked,
    basis:'店舗公式・価格未確認',
    conditions:'公式ページに中華そば・衣笠丼・にしん蕎麦等を掲載。現行の店内税込価格は店頭確認。'});

// 4. 百万遍・出町柳
add('dairiki-hyaku','demachi','百万遍 大力餅',['w412700144',35.0296031,135.7783814],
  '京都市左京区田中門前町24',
  '京阪鴨東線 出町柳駅から徒歩5分（店舗公式）。京都市バス203号系統 百万遍付近。',
  '平日 11:00〜17:00、土曜 11:00〜15:00。日曜・祝日定休。'+notice,
  'https://dairikimochi.com/shop/',['うどん','丼','ラーメン'],
  {...confirmed('https://dairikimochi.com/menu/',
    '店舗公式お品書きの通常価格（総額表示）。中盛・大盛やセット追加料金は別。学割未確認。',
    [['kake','かけうどん',570,'うどん',dairikiHours],
     ['kitsune','きつねうどん',730,'うどん',dairikiHours],
     ['kitsune-don','きつね丼',780,'丼',dairikiHours],
     ['curry-nanba','カレーなんば（きざみあげのカレー）',800,'うどん',dairikiHours],
     ['tamago-don','玉子丼',830,'丼',dairikiHours],
     ['kinugasa','衣笠丼',850,'丼',dairikiHours],
     ['chuka','中華そば',870,'ラーメン',dairikiHours]],checked),
    basis:'店舗別公式メニュー・税込（総額表示）',priceCaption:'店舗公式'});

add('roman-hyaku','demachi','油そば・まぜそば ロマン 百万遍店',['n4579292593',35.0286783,135.7786858],
  '京都市左京区吉田泉殿町1-85 フレッシュクワバラ1F',
  '京都市バス203号系統 百万遍停留所付近。徒歩分数は公式未確認。',
  '11:00〜15:30、17:00〜22:00（来店前に要確認）。'+notice,
  'https://ramendb.supleks.jp/review/1741058.html',['ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'油そば・まぜそば',checked,
    basis:'店舗案内・価格未確認',
    conditions:'百万遍の油そば・まぜそば専門店。現行の店内税込価格・学生特典は店頭券売機で確認。'});

// 5. 北大路・下鴨西半木・紫野
add('ryujin','kita','めんや 龍神',['w547389095',35.0436698,135.766334],
  '京都市左京区下鴨西半木町88 フジイビル1F',
  '京都市バス204・206号系統 植物園前方面（北大路通沿い）。地下鉄烏丸線 北大路駅から徒歩圏、徒歩分数は公式未確認。',
  '11:00〜14:30、17:30〜23:00。不定休。'+notice,
  'https://kyotopi.jp/articles/LuRz9',['ラーメン'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'超！こくどろ鶏豚そば',checked,
    basis:'Kyotopi 掲載時の価格',
    conditions:'過去の取材記事掲載額。現行の店内税込価格は店頭確認。',
    historical:{amount:790,asOf:'2018-01-30',source:'https://kyotopi.jp/articles/LuRz9'}});

add('tatsuki','kita','たつ㐂',['w549769813',35.0465925,135.7543452],
  '京都市北区小山初音町16',
  '地下鉄烏丸線 北大路駅北西・新町商店街内。徒歩分数は公式未確認。',
  '11:00〜20:00。日曜・祝日定休（来店前に要確認）。'+notice,
  'https://kyo-shinmachi.com/shop/41',['洋食','丼','定食'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'オムライス',checked,
    basis:'地域取材・参考掲載額',
    conditions:'2024年6月2日取材記事の掲載額（オムライス600円、かつ丼680円）。現行の店内税込価格は店頭確認。',
    evidence:{kind:'article',
      source:'https://gcjapan-kyoto.com/%E4%BA%AC%E9%83%BD%E5%8C%97%E5%A4%A7%E8%B7%AF%E3%80%81%E8%A1%97%E3%81%AB%E6%A0%B9%E3%81%96%E3%81%99%E7%99%92%E3%81%97%E9%A3%9F%E5%A0%82%E3%80%8C%E3%81%9F%E3%81%A4%E3%90%82%E3%80%8D/',
      asOf:'2024-06-02',amount:600,genre:'洋食',more:[['かつ丼',680,'丼']]}});

add('aioi','kita','お食事処あいおい（相生餅食堂）',['w549348126',35.0427019,135.7550655],
  '京都市北区小山北大野町68-14',
  '地下鉄烏丸線 北大路駅西側・新町通北大路上ル。徒歩分数は公式未確認。',
  '11:00〜19:30（中休み・金曜定休等、来店前に要確認）。'+notice,
  'https://kyo-shinmachi.com/shop/32',['うどん','丼','定食'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'うどん・丼・定食',checked,
    basis:'商店街公式・価格未確認',
    conditions:'新町商店街の老舗食堂。現行の店内税込価格は店頭確認。'});

add('sakai-honten','kita','中華のサカイ 本店',['w556779818',35.0444964,135.7487898],
  '京都市北区紫野上門前町92',
  '京都市バス206号系統 大徳寺前方面・新大宮商店街内。徒歩分数は公式未確認。',
  '11:00〜14:45、17:00〜21:00（L.O.20:30）。月曜・火曜定休（月祝は火水休）。売切早仕舞いあり。'+notice,
  'https://www.reimen.jp/user_data/info',['中華'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'冷めん・中華そば',checked,
    basis:'店舗公式・価格未確認',
    conditions:'公式案内で住所・営業時間を確認。店内飲食の現行税込価格は店頭確認。'});

add('kitaoji-curry','kita','北大路カレーうどん',['w558002342',35.0378011,135.7532252],
  '京都市北区紫野宮東町9',
  '地下鉄烏丸線 北大路駅南西・堀川紫明付近。徒歩分数は公式未確認。',
  '11:00〜14:00、17:30〜21:00。水曜定休。'+notice,
  'https://kyotopi.jp/articles/9MvQR',['うどん','定食'],
  {price:null,regular:null,surcharge:null,perks:[],unit:'昼定食セット（カレーうどん・だし巻き・ご飯・漬物）',checked,
    basis:'Kyotopi 掲載時の税込額',
    conditions:'過去の取材記事掲載額。現行の店内税込価格は店頭確認。',
    historical:{amount:800,asOf:'2022-12-02',source:'https://kyotopi.jp/articles/9MvQR'}});
