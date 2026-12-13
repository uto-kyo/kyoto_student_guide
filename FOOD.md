# 飲食店拡充 第1弾　2026-12-13

提供資料 kyoto-food-expansion-20261213.zip の掲載候補順。基準 4e10cc1。IDと店名・住所・階を既存18施設と照合。イオンモールKYOTOの映画館、京都駅ビルのカフェ、工繊大のKIT HOUSEは別施設。大学会館の2店は階が異なる。25件を追加、10件を保留。既存の食事5店を含む食事30件、全施設43件。表の保留リンクは調査先で、掲載の確証を示すものではない。

## 判断の根拠

- [Geofabrik関西版の抽出条件・ODbL](GEO.md)を使用。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。名称・支店・所在地を照合し、n は店舗の登録点、w は建物内の代表点。入口・現地の営業を保証しない。座標データは [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) に従い data/places.js に収録。
- 工繊大の[キャンパス図](https://www.kit.ac.jp/uni_index/campus-map/)でKIT HOUSE南のL字形の大学会館を特定。府立大は[本館地階](https://www.kpu.ac.jp/guidance/campus/shimogamo/)、四条河原町の但馬屋は[真町68](https://www.kyoto-kawaramachigarden.com/access/)。魁力屋四条室町・烏丸七条とやよい軒は店舗公式の位置情報が入るOSM建物を照合。北山・河原町三条・二条駅前は公式ページ内の座標とOSMに差があり、店名・通りに整合するOSMの店舗点または建物を使用。全建物点のポリゴン内判定を実施。店舗入口は現地調査対象。
- [遊食邸北山](https://yushokutei.jp/kitayama/)の和風・洋風腹八分目弁当各756円、[本家第一旭](https://www.honke-daiichiasahi.com/shop.html)の本店・烏丸店で肉なし（野菜入）小780円とラーメン980円、[丸亀製麺の支店別うどんメニュー](https://stores.marugame.com/110452)でかけ並390円とぶっかけ並440円を一食例とした。丸亀製麺は[税込表示](https://marugame.com/menu/udon/kake/?filter=shop)を併せて確認。最安値を示すものではない。
- 価格未確認は一食例を算出できない場合も含む。学割商品830円と通常商品980円の同量性は不明。学生限定2名以上の但馬屋は条件付き1人3,168円で単独利用の予算外。対象店舗数は[学割カードの市内告知](https://www.kairikiya.co.jp/news/7070)に基づく5店、学割商品2店、学生コース2店、[同志社女子大学の学内支援](https://www.dwc.doshisha.ac.jp/current/news/3-1)1店。カード配布と利用期限は別。個店の現時点の受付状況は未実測。
- 固定のチェーン共通参考は5店で、希望時に予算検索に含める。[サイゼリヤのミラノ風ドリア](https://www.saizeriya.co.jp/menu-popular/2101/)は4店とも320円からという最低額のため上限を判定しない。共通額は全件とも総費用から除外。松屋の2店は支店案内で店内定食のおかわりと持ち帰り定食の増量を確認。やよい軒の白米おかわりは共通メニューによる。丸亀製麺の増量はモールの対象施設利用等の条件付き。各根拠は data/prices.js と店舗詳細に記載。

## 次の調査と集計

飲食店100店を目標に、現在の30店のうち一食価格未確認の店と保留候補を先に再確認する。個人経営の食堂、定食、ラーメン、中華、持ち帰り弁当、学生街の店を優先。松ヶ崎・今出川・出町柳周辺から、一人で通常注文できる商品の名称、量、税込額、必須費用、提供時間、学生証や増量の条件を記録する。店舗数に加えて予算帯ごとの確認済み商品と店舗の件数を追う。

| 予算 | 支店確認済み商品（延べ） | 支店確認済み店舗 | 固定参考も含む店舗 |
|---|---:|---:|---:|
| 500円以下 | 2 | 1 | 5 |
| 800円以下 | 6 | 4 | 8 |
| 1,000円以下 | 8 | 4 | 9 |

2026-12-13時点。支店ごとに同一商品の件数を数え、各上限は累積。条件確認待ちの学生商品2件は除外。共同調査では支店の実額に切り替える前に出典・対象条件を再確認する。

## 掲載判定

| No. | 店舗・調査先 | 判定・駅ID・地物 |
|---|---|---|
| 1 | [食堂 アルス](https://www.kit.ac.jp/campus_index/life_fee/store/) | 掲載・matsu・[w119918380](https://www.openstreetmap.org/way/119918380) |
| 2 | [ラーメン専門店 ベリタス](https://www.kit.ac.jp/campus_index/life_fee/store/) | 掲載・matsu・[w119918380](https://www.openstreetmap.org/way/119918380) |
| 3 | [お食事 こにし](https://tabelog.com/kyoto/A2601/A260303/26041864/) | 保留・松ケ崎小竹藪町の同名の店舗点を特定できず |
| 4 | [遊食邸 北山店](https://yushokutei.jp/kitayama/) | 掲載・matsu・[n13969648905](https://www.openstreetmap.org/node/13969648905) |
| 5 | [京都下鴨 中華そば アッキー](https://ramen-akky.com/) | 保留・店舗サイト掲載位置と最寄りバス停との関係を再確認。小ライスの学生特典は公式に掲載 |
| 6 | [下鴨食堂カプカプ](https://kpumucoop.prime.univ-go.net/shops/42) | 掲載・kitayama・[w116697353](https://www.openstreetmap.org/way/116697353) |
| 7 | [進々堂 北山店](https://www.shinshindo.jp/branches/kitayama.html) | 掲載・kitayama・[n1716956438](https://www.openstreetmap.org/node/1716956438) |
| 8 | [なか卯 烏丸北大路店](https://maps.nakau.co.jp/jp/detail/2458.html) | 掲載・kita・[n13961960561](https://www.openstreetmap.org/node/13961960561) |
| 9 | [なか卯 京都八条口店](https://maps.nakau.co.jp/jp/detail/2240.html) | 掲載・kyoto・[n603148426](https://www.openstreetmap.org/node/603148426) |
| 10 | [たつ㐂（たつ喜）](https://gcjapan-kyoto.com/%E4%BA%AC%E9%83%BD%E5%8C%97%E5%A4%A7%E8%B7%AF%E3%80%81%E8%A1%97%E3%81%AB%E6%A0%B9%E3%81%96%E3%81%99%E7%99%92%E3%81%97%E9%A3%9F%E5%A0%82%E3%80%8C%E3%81%9F%E3%81%A4%E3%90%82%E3%80%8D/) | 保留・番地の枝番と建物が未確定 |
| 11 | [魁力屋 北山店](https://shop.kairikiya.co.jp/stores/66) | 掲載・kita・[w1204585501](https://www.openstreetmap.org/way/1204585501) |
| 12 | [魁力屋 四条烏丸店](https://shop.kairikiya.co.jp/stores/129) | 保留・公式座標と東洞院通の住所が整合しない。店舗点を再調査 |
| 13 | [魁力屋 四条室町店](https://shop.kairikiya.co.jp/stores/212) | 掲載・shijo・[w581240854](https://www.openstreetmap.org/way/581240854) |
| 14 | [魁力屋 河原町三条店](https://shop.kairikiya.co.jp/stores/1) | 掲載・city・[n4766063896](https://www.openstreetmap.org/node/4766063896) |
| 15 | [魁力屋 烏丸七条店](https://shop.kairikiya.co.jp/stores/206) | 掲載・kyoto・[w278829679](https://www.openstreetmap.org/way/278829679) |
| 16 | [魁力屋 二条駅前店](https://shop.kairikiya.co.jp/stores/187) | 掲載・nijo・[n12551109587](https://www.openstreetmap.org/node/12551109587) |
| 17 | [みや古食堂](https://tabelog.com/kyoto/A2601/A260503/26023849/) | 保留・相国寺門前町の店舗点が不明。同音の別店舗を除外 |
| 18 | [同志社大学 良心館食堂](https://www.doshisha.ac.jp/information/restaurant/index.html) | 掲載・ima・[n11364685888](https://www.openstreetmap.org/node/11364685888) |
| 19 | [同志社女子大学 VERA（心和館食堂）](https://www.dwc.doshisha.ac.jp/current/support_system/imadegawa) | 掲載・ima・[w219955272](https://www.openstreetmap.org/way/219955272) |
| 20 | [やよい軒 烏丸今出川店](https://store.yayoiken.com/b/yayoiken/info/1882/) | 掲載・ima・[w544713476](https://www.openstreetmap.org/way/544713476) |
| 21 | [麺ショップ この味出来太蔵](https://tabelog.com/kyoto/A2601/A260202/26037688/) | 保留・建物とテナントを照合できず。無料大盛の継続も要確認 |
| 22 | [ハイライト食堂 百万遍店（本店）](https://hilite-kyoto.com/group) | 掲載・demachi・[n1774463471](https://www.openstreetmap.org/node/1774463471) |
| 23 | [媽媽菜館 六花](https://ricca-kyoto.com/store-information/) | 保留・吉田泉殿町4-9の店舗点と現行の学割メニューの照合待ち |
| 24 | [隈本ハイカラ万遍飯店](https://tabelog.com/kyoto/A2601/A260302/26039932/) | 掲載・demachi・[n538377413](https://www.openstreetmap.org/node/538377413) |
| 25 | [松屋 百万遍店](https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000000469) | 掲載・demachi・[n1774463544](https://www.openstreetmap.org/node/1774463544) |
| 26 | [松屋 四条烏丸店](https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000001925) | 掲載・shijo・[n12194379664](https://www.openstreetmap.org/node/12194379664) |
| 27 | [本家第一旭 烏丸店](https://www.honke-daiichiasahi.com/shop.html) | 掲載・shijo・[n13859584701](https://www.openstreetmap.org/node/13859584701) |
| 28 | [本家第一旭 本店](https://www.honke-daiichiasahi.com/shop.html) | 掲載・kyoto・[n615624388](https://www.openstreetmap.org/node/615624388) |
| 29 | [遊食邸 六角店](https://yushokutei.jp/order/) | 保留・OSMの同名点は六角通の住所と不一致。特選弁当の品目は日替わり |
| 30 | [進々堂 御池店](https://www.shinshindo.jp/branches/) | 掲載・city・[n11371117343](https://www.openstreetmap.org/node/11371117343) |
| 31 | [珍遊 河原町六角店](https://ja.kyoto.travel/times/night/article/single.php?id=543) | 保留・六角会館の店舗点が不明。一乗寺本店とは別。特典の現行条件も未確認 |
| 32 | [但馬屋 ドン・キホーテ河原町店](https://tajimaya-donkikawaramachi.manzo.club/student-discount-course/) | 掲載・kawara・[n12625841018](https://www.openstreetmap.org/node/12625841018) |
| 33 | [但馬屋 四条河原町店](https://tajimaya-shijokawaramachi.manzo.club/student-discount-course/) | 掲載・kawara・[w273065518](https://www.openstreetmap.org/way/273065518) |
| 34 | [丸亀製麺 イオンモールKYOTO店](https://kyoto.aeonmall.jp/gourmet/9c310933-5ec6-4533-859f-5dd699250849) | 掲載・kyoto・[w202088298](https://www.openstreetmap.org/way/202088298) |
| 35 | [つくもうどん 塩小路本店](https://tabelog.com/kyoto/A2601/A260101/26031063/) | 保留・地下2階東口の店舗位置が未照合。駅中心を代用せず、過去の350円も採用しない |
