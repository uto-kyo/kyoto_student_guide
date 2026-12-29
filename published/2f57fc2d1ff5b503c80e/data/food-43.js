import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["cocoya-shimogamo","kitayama","お好み焼き ここ家","お好み焼き",35.048302036272496,135.76756687973872,"京都市左京区下鴨北園町1","https://tabelog.com/kyoto/A2601/A260503/26007064/","https://kyotopi.jp/articles/dYIdO","曜日別の営業時間は店舗案内を確認","ミックスモダン焼き",1210,4,"北園町",null,"2026年の店内取材で税抜1,100円。店内消費税10％込み。","https://tabelog.com/kyoto/A2601/A260503/26007064/dtlmap/"],
["kurenai-murasakino","kita","紅茶らーめん 紅","ラーメン",35.04570793703167,135.73896777962642,"京都市北区紫野東蓮台野町10-1","https://tabelog.com/kyoto/A2601/A260503/26003183/","https://www.kyoto-gourmet.info/kyoto-ramen/kyoto-soysauce/kurenai","曜日別の営業時間・売切れは最新案内を確認","紅らーめん（マー油）",800,1,"佛教大学前",null,"2026年の店頭取材の税込。ミニ・唐揚げセットとは別。","https://tabelog.com/kyoto/A2601/A260503/26003183/dtlmap/"],
["keyakicafe-kitaoji","kita","けやきCafe","カレー",35.043467507845115,135.75985768075094,"京都市北区小山上総町17","https://keyakisha.com/","https://tabelog.com/kyoto/A2601/A260503/26032105/dtlrvwlst/B535359651/","昼の提供。数量限定、当日の営業は公式で確認","ミニチーズカレーとごちそうサラダのセット",1250,"karasuma","北大路",null,"2026年9月の現地注文額。単品・任意のドリンクとは別。1日5食の案内あり。","https://tabelog.com/kyoto/A2601/A260503/26032105/dtlmap/"],
["ichibakunanasa-murasakino","kita","一麦七菜","うどん",35.04060916784097,135.74113250073518,"京都市北区紫野下若草町32-3","https://tabelog.com/kyoto/A2601/A260503/26027208/","https://tabelog.com/kyoto/A2601/A260503/26027208/","営業時間は店舗案内を確認","明太卵とじのおうどん",1000,204,"建勲神社前",null,"紫野の店舗での注文額。追加の五目ごはんや移転前の献立と別。","https://tabelog.com/kyoto/A2601/A260503/26027208/dtlmap/"],
["jeuno-matsugasaki","matsu","CAFE JEUNO","軽食",35.048068597848165,135.77861807078423,"京都市左京区松ヶ崎堂ノ上町5-17","https://tabelog.com/kyoto/A2601/A260303/26018261/","https://tabelog.com/kyoto/A2601/A260303/26018261/dtlrvwlst/B523157029/","朝の提供。最新時刻を店舗案内で確認","卵モーニング",780,"karasuma","松ヶ崎",null,"2026年4月の朝食セットの注文額。別日のたまごサラダトーストは数えない。","https://tabelog.com/kyoto/A2601/A260303/26018261/dtlmap/"],
["manyuken-yoshida","demachi","まんゆう軒","定食",35.02634514786139,135.7768087205661,"京都市左京区吉田牛ノ宮町27","https://tabelog.com/kyoto/A2601/A260302/26005764/","https://tabelog.com/kyoto/A2601/A260302/26005764/dtlrvwlst/B539118877/","営業時間は店の掲載を確認","魚フライ定食",650,"keihan","出町柳",null,"2026年11月に更新された同店の現地メニュー額。閉店した別の同名店とは区別。","https://tabelog.com/kyoto/A2601/A260302/26005764/dtlmap/"]
];
export const shops43=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices43=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit43=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
