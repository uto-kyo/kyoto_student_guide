import {confirmed} from '../../../published/29ee0d02a9cc3dfefbcf/data/food-04.js';
const checked='2026-12-27';
const rows=[
["futaba-kamishichiken","kita","上七軒 ふた葉","うどん",35.029936487846946,135.73861556062914,"京都市上京区真盛町719","https://www.futaba-kami7ken.com/","https://map.yahoo.co.jp/v3/place/6LA2jiNvYuU/menu","昼営業・水曜休を基本に公式告知を確認","カレーなんば",750,203,"上七軒",null,"店舗別の公開メニューにある一杯。古い記事のきつねうどんとは別。","https://tabelog.com/kyoto/A2601/A260501/26007628/dtlmap/"],
["mimatsu-kitano","kita","麺処 美松","うどん",35.02743117784685,135.73332835060754,"京都市上京区紙屋川町1038-27 サンライズ北野1F","https://page.line.me/026kvysz","https://magazine.kyoto-life.co.jp/category/udon/20250726_mimatsu/","曜日別営業は店舗公式を確認","生じょうゆうどん",600,"randen","北野白梅町",null,"2025年7月の店頭取材。円町から移転後の北野の店舗。","https://tabelog.com/kyoto/A2601/A260501/26036928/dtlmap/"],
["tokiwa-shogoin","east","めん処 ときわ","うどん",35.01721406785417,135.77820498931072,"京都市左京区聖護院山王町43-16","https://tabelog.com/kyoto/A2601/A260302/26007242/","https://shinisetabi.com/blog-entry-mendokorotokiwa.html","提供時間や臨時営業は店舗案内を確認","きつねうどんセット",1150,206,"熊野神社前",null,"2026年12月の店内注文額。うどんとミニ丼のセット。","https://tabelog.com/kyoto/A2601/A260302/26007242/dtlmap/"],
["shinshindo-kyodai-kitamonn","demachi","進々堂 京大北門前","軽食",35.028726107861544,135.78203233058647,"京都市左京区北白川追分町88","https://ja.kyoto.travel/tourism/single01.php?category_id=4&tourism_id=2491","https://retty.me/area/PRE26/ARE116/SUB47704/100000737433/","営業時間は店の掲載で確認","カレーパンセット",1000,203,"京大農学部前",null,"京大北門前の店内注文額。ベーカリー各支店・学生限定モーニングとは別。","https://tabelog.com/kyoto/A2601/A260302/26001845/dtlmap/"],
["inoue-ichijo","kita","お食事処 いのうえ","定食",35.02610934784806,135.73449858059337,"京都市上京区大上之町73","https://tabelog.com/kyoto/A2601/A260501/26004378/","https://tabelog.com/kyoto/A2601/A260501/26004378/","営業時間は店舗情報を確認","ジャンボ唐揚げ定食",950,"randen","北野白梅町",5,"2026年のこの店舗での注文額。出町桝形の餃子店・終了した妖怪ラーメンとは別。","https://tabelog.com/kyoto/A2601/A260501/26004378/dtlmap/"],
["kikuta-jodoji","mototanaka","きくた","定食",35.028531327863526,135.78788504058042,"京都市左京区浄土寺西田町114","https://tabelog.com/kyoto/A2601/A260302/26034062/","https://tabelog.com/kyoto/A2601/A260302/26034062/dtlrvwlst/B521478043/","昼定食。休店を店舗情報で確認","豚キムチ定食",780,"eizan","元田中",null,"2026年1月の同店での昼注文額。夜の居酒屋料金とは別。","https://tabelog.com/kyoto/A2601/A260302/26034062/dtlmap/"],
["kakutani-shogoin","east","かく谷老舗","そば",35.01845992786678,135.7780106904856,"京都市左京区聖護院山王町39","https://kakutani-rouho.com/","https://kakutani-rouho.com/menu/","昼11:00〜15:00。日祝・第3・第5土曜休。夜の部は別メニュー。","小カツ丼とおそばのセット（昼）",1350,206,"熊野神社前",null,"昼の小丼とそばのセット掲載額。通常のとんかつ丼にわんそばを追加する注文とは別。税込区分は要確認。","https://tabelog.com/kyoto/A2601/A260302/26004677/dtlmap/","店の昼セット掲載額・税込要確認",[{"days":[1,2,3,4,5,6],"opens":660,"closes":900}]],
["viyanto-shogoin","east","カレー専門店 ビィヤント","カレー",35.01923711786649,135.778645700493,"京都市左京区聖護院西町12","https://tabelog.com/kyoto/A2601/A260302/26001075/","https://gcjapan-kyoto.com/viyanto/","土曜休が基本。曜日別の営業は店の掲載で確認","ビーフカツカレー",1200,206,"熊野神社前",null,"店内取材の注文額。同店の口コミでも同額を照合。配達額とは別。","https://tabelog.com/kyoto/A2601/A260302/26001075/dtlmap/"]
];
export const shops46=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource])=>({
  ...(key==='kakutani-shogoin'?{uncertainDays:[6]}:{}),
  id:'food-'+key,area,name,category:'食事',type:genre,foodType:[genre],lat,lng,located:checked,address,source,hours,
  positionSource,position:'店舗住所と照合した地図上の店の代表点。入口の実測ではありません。',
  access:stop+(typeof service==='number'?'（市バス'+service+'号系統）':'駅')+(minutes==null?'。徒歩分数は未確認。':'から徒歩約'+minutes+'分（店舗掲載）。'),walk:null,
}));
export const prices46=Object.fromEntries(rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes,conditions,positionSource,basis,windows])=>
  ['food-'+key,{...confirmed(priceSource,conditions,[['meal',meal,yen,genre,windows??undefined]],checked),...(basis?{basis}:{})}]));
export const transit46=rows.map(([key,area,name,genre,lat,lng,address,source,priceSource,hours,meal,yen,service,stop,minutes])=>[service,stop,'food-'+key,minutes,source]);
