import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';

// 通常営業枠は店が開く目安。個別商品の提供時間（item.service）には転記しない。
const checked='2026-12-27';
const town=(code,lat,lng)=>({
  lat,lng,located:checked,areaOnly:true,walk:null,category:'食事',
  position:'町域の中心（店の位置ではありません）',
  positionSource:'https://geoshape.ex.nii.ac.jp/ka/resource/26/'+code+'.html'
});
const notice='年末年始の変更・短期休業は未確認。';
const curry=(key,name,pinName,area,address,point,shop,job,access,end)=>({
  id:'food-coco-'+key,name:'CoCo壱番屋 '+name,pinName,area,address:'京都市'+address,...point,
  type:'カレーハウスCoCo壱番屋 ココイチ',foodType:['カレー'],source:'https://tenpo.ichibanya.co.jp/map/'+shop+'/',
  accessSource:'https://ichibanya-job.net/jobfind-pc/job/All/'+job,access,
  opening:[{days:[0,1,2,3,4,5,6],opens:660,closes:end*60}],
  hours:'通常 11:00〜'+end+':00（L.O.）。曜日別の指定なし。早仕舞いの場合あり。'+notice
});
const karky='https://karkybamboo.sakura.ne.jp/';
export const shops16=[
  curry('shimogamo','下鴨北大路店','ココイチ下鴨','kita','左京区下鴨本町11',
    town('26103023012',35.043783,135.771508),1075,1107,
    '市バス204号系統 洛北高校前からの徒歩分数は未確認。地下鉄烏丸線 北大路駅から徒歩約10分（公式採用案内）。',22),
  curry('ichijoji','左京区一乗寺店','ココイチ一乗寺','matsu','左京区一乗寺樋ノ口町12番地',
    town('26103010025',35.039431,135.79225),2761,4431,
    '北大路白川交差点東側。市バス5号系統 一乗寺木ノ本町下車。叡山電鉄 叡山本線 一乗寺駅から徒歩約15分（公式採用案内）。',23),
  curry('kita','北大路駅前店','ココイチ駅前','kita','北区小山東大野町82番地',
    town('26101011019',35.042379,135.756668),1341,1587,
    '地下鉄烏丸線 北大路駅から徒歩約1分（公式採用案内）。',23),
  {...town('26101009010',35.055928,135.767981),id:'food-karky',area:'kitayama',
    name:'カーキーバンブー（Karky Bamboo）',pinName:'カーキーバンブー',type:'手作り弁当',foodType:['弁当'],
    address:'京都市北区上賀茂池端町9',source:karky,accessSource:karky+'store.html',
    access:'地下鉄烏丸線 北山駅1番出口から北山通を渡り、鞍馬街道を北へ徒歩約10分。',
    opening:[{days:[1,2,3,4,5],opens:660,closes:1020}],
    hours:'弁当店の通常営業は月〜金 11:00〜17:00、土日祝休み。カフェのランチ時間とは別。'+notice}
];

export const pork='https://www.ichibanya.co.jp/menu/detail.html?id=1293';
const policy='https://www.ichibanya.co.jp/comp/whatsnew/docs/3caa0e6c63e4f4b398f00656c8a147bb928efdf0.pdf';
export const porkPolicy={
  pricingPolicy:policy,exceptions:'https://www.ichibanya.co.jp/menu/menubook.html'
};
const note='一般価格。学割未確認。商品別の提供時刻は未確認。'+notice;
export const prices16=Object.fromEntries(shops16.map(p=>[p.id,p.id==='food-karky'?{
  ...confirmed(karky,'店頭持ち帰りのみ。売り切れ次第終了。2026年12月1日改定。店内で弁当を食べる場合はドリンク注文が必要。土日祝休み。'+note,
    [['kara','唐揚げ弁当（持ち帰り）',900,'弁当'],['nori','ミックスのり弁当（持ち帰り）',900,'弁当']],checked),
  eatInSource:'https://kyoto-karkybamboo.com/cafe/',priceCaption:'店頭持ち帰り'
}:{
  ...confirmed(pork,'店内の通常サイズ。追加トッピングなし。全国統一の基本価格を適用。'+note,
    [['pork','ポークカレー（店内）',646,'カレー']],checked),
  priceCaption:'全国統一・店内',basis:'公式税込価格・全国統一と例外店一覧を照合',
  ...porkPolicy
}]));
