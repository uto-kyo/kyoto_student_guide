// © OpenStreetMap contributors (ODbL)　代表点。入口・徒歩経路は未確認。
const checked='2026-12-26';
export const shops09=[], prices09={};
function add(key,area,name,[osmId,lat,lng],address,access,hours,source,foodType,unit,conditions,other={}){
  const id='food-'+key;
  shops09.push({id,area,name,category:'食事',type:foodType[0],osmId,lat,lng,located:checked,
    address,access,hours,walk:null,source,foodType});
  prices09[id]={price:null,regular:null,surcharge:null,perks:[],unit,conditions,checked,basis:'店舗案内・価格未確認',...other};
}

// Batch 5: 左京区聖護院・熊野神社・神宮丸太町周辺の個人店（food-08.jsと分離）
const hiryuUrl='https://www.yu-ruri.net/ramen.html';
add('hiryu','city','らぁめん飛瀧',['n5711201625',35.0162328,135.7687726],
  '京都市中京区河原町通竹屋町上ル大文字町234',
  '京阪鴨東線 神宮丸太町駅3番出口から徒歩5分、京都市営地下鉄東西線 京都市役所前駅3番出口から徒歩7分',
  '11:30〜15:00（L.O.14:30）、18:00〜翌1:30（L.O.1:00）。不定休',
  hiryuUrl,['ラーメン'],'飛瀧の中華そば（魚介出汁）',
  '公式サイトのまぜそば フライングドラゴンは税込980円から。掲載当時の3品の現行額・量は未確認です。',
  {basis:'店舗掲載メニュー・過去の税込額',evidence:{
    kind:'archive',asOf:'2025-02-17',amount:980,genre:'ラーメン',
    source:'https://tabelog.com/kyoto/A2601/A260202/26036073/dtlmenu/',
    more:[['まぜそば（ふらいんぐどらごん／フライングドラゴン）',980,'ラーメン'],['旨辛！つけめん',980,'ラーメン']]
  }});

add('spicy-kumano','east','カレーハウス スパイシー 熊野神社店',['n5712545721',35.0172646,135.7780639],
  '京都市左京区聖護院山王町43',
  '京阪鴨東線 神宮丸太町駅東側、京都市バス201・202・206系統「熊野神社前」停留所付近',
  '11:00〜24:00',
  'https://spicy-create.com/',['洋食','定食'],
  '手仕込みロースカツカレー','2026年5月28日取材時の店内税込額。現行価格は店頭確認が必要。',
  {basis:'地域取材・税込',evidence:{kind:'article',source:'https://kyotopi.jp/articles/ib1YO',asOf:'2026-05-28',amount:980,genre:'洋食'}});
