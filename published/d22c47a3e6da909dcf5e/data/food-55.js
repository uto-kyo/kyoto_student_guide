import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["butajiruya-uzumasa","foodarea-uzumasa-west","米屋の豚汁 ぶたじるや 太秦本店","定食",35.01546355784736,135.71105234050228,"京都市右京区太秦森ケ西町12-5 レジデンス健","https://butajiruya.com/","https://butajiruya.com/","7:00〜14:00の有人営業。以降は持ち帰り販売。年末年始は確認。","満腹ぶたじるやセット",745,"randenMain","太秦広隆寺",null,"公式税込745円。おにぎりと豚汁の一食。有人営業時間の価格。","https://tabelog.com/kyoto/A2601/A260402/26045020/dtlmap/"],
["arrows-tenjingawa","uzumasa-tenjingawa","Arrows（アローズ）","定食",35.00993501785232,135.71559235044325,"京都市右京区太秦下刑部町12 サンサ右京103","https://www.arrows777.com/","https://www.hotpepper.jp/strJ000857438/lunch/","10:00〜20:30。ランチ11:30〜15:00。","日替わりランチ（数量限定）",800,"tozai","太秦天神川",1,"店舗公開の税込800円。昼の数量限定、ご飯・スープ付き。追加ドリンクは任意。","https://tabelog.com/kyoto/A2601/A260402/26016310/dtlmap/","店舗公開の税込昼メニュー",[{"days":[0,1,2,3,4,5,6],"opens":690,"closes":900}]],
["wanon-yamanouchi","foodarea-yamanouchi","そば処 和穏","そば",35.0059966,135.7217645,"京都市右京区山ノ内山ノ下町21-9","https://www.hotpepper.jp/strJ004698590/map/","https://www.hotpepper.jp/strJ004698590/lunch/","火〜土11:00〜14:00（料理L.O.13:30）。日・月曜休。夜営業は開始予定のため対象外。","自家製十割もりそば",850,"randenMain","山ノ内",7,"山ノ内店の昼のもりそば一人前。ご飯や小鉢は別料金。","https://www.hotpepper.jp/strJ004698590/map/","店舗掲載の昼メニュー・税込",[{"days":[2,3,4,5,6],"opens":660,"closes":810}]],
["kokoto-katsura","foodarea-yamanouchi","お昼ごはんカフェ KOTO KOTO","弁当",35.0033853,135.7192803,"京都市右京区西院東貝川町29 田中ビル1F共有スペース（カフェは4F）","https://kotokoto-cafe.jimdofree.com/","https://kotokoto-cafe.jimdofree.com/%E3%82%AB%E3%83%95%E3%82%A7%E3%81%AE%E3%81%93%E3%81%A8/","持ち帰り弁当は月〜金11:00〜13:00。売切・休業日は公式案内を確認。","手作り弁当（持ち帰り）",600,"randenMain","山ノ内",11,"公式掲載の持ち帰り一食600円。購入場所は田中ビル1階。併設パン屋とは別。","https://r.gnavi.co.jp/d5cd4df90000/map/","運営者公式の持ち帰り税込表示",[{"days":[1,2,3,4,5],"opens":660,"closes":780}]],
["ouhsyo-uzumasa","foodarea-uzumasa-west","餃子の王将 太秦店","中華",35.01449552903613,135.69956277777777,"京都市右京区太秦御所ノ内町26","https://map.ohsho.co.jp/b/ohsho/info/1014/","https://www.ohsho.co.jp/menu/west/post_395.html","11:00〜22:30（L.O.22:00）。定休日は公式店ページで確認。","炒飯（店内）",638,"randenMain","帷子ノ辻",1,"京都府対象の店内税込。持ち帰り・容器代とは別。","https://map.ohsho.co.jp/b/ohsho/info/1014/"],
["nakau-katabira","foodarea-uzumasa-west","なか卯 三条帷子ノ辻店","丼",35.0149934,135.700838,"京都市右京区太秦帷子ケ辻町35-8","https://maps.nakau.co.jp/jp/detail/5085.html","https://www.nakau.co.jp/jp/menu/category/1.html","4:00〜翌3:00。閉店15分前L.O.。","親子丼 並盛",480,"randenMain","帷子ノ辻",null,"公式店内税込基本価格。深夜加算・配送・変更商品は対象外。","https://maps.nakau.co.jp/jp/detail/5085.html"],
["toufa-uzumasa","foodarea-uzumasa-west","点心厨房 桃花","弁当",35.02070301784015,135.69885185056376,"京都市右京区太秦開日町2-1 コーポエル1F","https://tenshinchubou-toufa.owst.jp/","https://tenshinchubou-toufa.owst.jp/takeouts","弁当は店頭受取。営業日・受取時間・注文要否は公式へ。","油淋鶏弁当（持ち帰り）",1000,93,"太秦北路町",1,"公式税込1000円の持ち帰り弁当。白ごはんの通常サイズ。店内のランチ価格とは別。","https://tabelog.com/kyoto/A2601/A260402/26031803/dtlmap/"]
];
export const shops55=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));

export const prices55=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit55=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
