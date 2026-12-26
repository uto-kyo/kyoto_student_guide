# 飲食店の調査台帳

## 地区別拡充 Batch 3：西陣・今出川・北野白梅町・金閣寺　2026-12-26

- **追加**: 6店（食事 91→97店）。[data/food-08.js](data/food-08.js) に追記。
  - `松屋 立命館大前店（松のや併設）`（公式共通税込460円）、`すき家 千本中立売店`（西陣・公式共通税込480円）、`なか卯 烏丸今出川店`・`北野白梅町店`（公式共通税込480円）、`餃子の王将 金閣寺店`（市バス「わら天神前」徒歩約2分・関西公式共通税込638円）・`白梅町店`（関西公式共通税込638円）。
- **調査キュー保留**: 千成餅食堂（西陣・北野白梅町周辺 `w490344172`）、なか卯 金閣寺前（`n943325018`）、餃子の王将 西陣エリア（`n2377848745`）ほか、店舗公式URL・現行税込価格の確認待ち候補は別キューへ分離。
- **次の地区**: 北大路・千本鞍馬口・左京住宅街（高野・下鴨・修学院の個人店深掘り）（Batch 4）。

## 地区別拡充 Batch 2：西賀茂・紫竹・上賀茂・御薗橋　2026-12-26

- **追加**: 5店（食事 86→91店）。[data/food-08.js](data/food-08.js) に追記。
  - `西賀茂橋 お食事処 まっちゃん`（店公式750円/780円・税区分未確認）、`みその橋 サカイ`（市バス「大宮田尻町」停すぐ・過去取材700円）、`すき家 堀川通今宮店`（公式共通税込480円）、`餃子の王将 御薗橋店`（関西公式共通税込638円）、`ほっかほっか亭 御薗橋大宮店`（公式西日本共通税込530円）。
- **除外・調査キュー保留**: ハイライト食堂 御園橋店（公式店舗一覧非掲載）、朝ごはん ふく（税込2,500円・1,500円超のため後回し）、なか卯 上賀茂店（店舗URL 404のため要再確認）、中華料理 紅華・婦久佐・ハラペコオイル・にしむらや・大力本店・於多福・そば鶴・キッチンオオノ・レストラン西加茂（現行税込価格またはOSM確認待ち）、定食屋 賀茂食堂（公式税込1,200円・土日祝限定のため1,000円前後枠外）。
- **次の地区**: 西陣・今出川・北野白梅町・金閣寺（Batch 3）。

## 地区別拡充 Batch 1：松ヶ崎・一乗寺・修学院・北白川　2026-12-26

- **追加**: 6店（食事 80→86店）。[data/food-08.js](data/food-08.js) に登録。
  - `すき家 北白川店`（公式共通税込480円）、`餃子の王将 北白川店`・`宝ヶ池店`（関西公式共通税込638円）、`吉野家 京都洛北店`（公式共通税込498円）、`お食事処 白川大銀`（過去掲載550円）、`王府`（2026-04-13取材税込1,000円・学割は通常価格と区別）。いずれも支店確認済みの通常予算（29店118品）には混ぜない。
- **重複除外**: ハイライト食堂 百万遍店（`food-hilite`）、中華そば 高安（`food-takayasu`）。
- **調査キューへ保留（OSM未登録・価格未確認・1,500円以上）**: なか卯 一乗寺店、中華料理 吾喜、お食事処 高嶋、近江や、せんなり、千成餅食堂、そば処 小林家、ゑびす屋、うどん あおい（以上OSMまたは現行税込価格確認待ち）、グリル生研会館（最低1,500円〜のため後回し）。
- **次の地区**: 西賀茂・紫竹・上賀茂・御薗橋（Batch 2）。

## v0.7.0-beta 第1回　2026-12-13

全駅、時刻・資格指定なし、参考価格を除外。支店ごとに一度だけ数える。交通費別。店舗の公式価格を使った注文例は1件とし、個々の皿は数えない。

| 指標 | v0.6 | 今回 |
|---|---:|---:|
| 掲載店 | 68 | 80 |
| 通常の税込額を確認した店 | 20 | 29 |
| 支店別の通常商品・注文例 | 98 | 118 |
| 500円以下の店 | 4 | 6 |
| 800円以下の店 | 12 | 20 |
| 500〜800円の店 | 12 | 20 |
| 500〜800円の通常商品・注文例 | 58 | 72 |

### 共通参考だった15店

- [餃子の王将 百万遍](https://mobileorder.ohsho.co.jp/ohsho/web/shop_detail.html?shop_code=1441)・[三条](https://mobileorder.ohsho.co.jp/ohsho/web/shop_detail.html?shop_code=1006)・[西院](https://mobileorder.ohsho.co.jp/ohsho/web/shop_detail.html?shop_code=1019)。各店の持ち帰り注文画面で炒飯626円、天津飯680円、大盛炒飯799円。[容器1個10円](https://map.ohsho.co.jp/b/ohsho/info/1441/)込みで636・690・809円。店内の関西共通638円を支店別の確定額に転用しない。
- [なか卯公式予約](https://takeout.nakau.co.jp/)で京都府→北区→烏丸北大路店、南区→京都八条口店。並盛の親子丼480円、とろたま570円、チーズ680円。22時〜翌5時の7％加算帯は除外。両社とも受取枠を使用し、締切時刻は含めない。臨時変更・予約状況・在庫は購入前に確認。注文操作なし。
- [やよい軒 烏丸今出川](https://store.yayoiken.com/b/yayoiken/info/1882/)から[京都府版](https://www.yayoiken.com/menu_list/index/26)と[別価格店一覧](https://www.yayoiken.com/contents/news/260827_notice.html)を照合。[しょうが焼定食](https://www.yayoiken.com/menu_list/view/26/672)890円。白米のおかわりは一般向け。
- 残る9店は松屋2店（牛めし）、はなまる2店（きつね中）、本家かまどや烏丸五条店（取扱差あり）、サイゼリヤ4店（最低額）。支店別掲示を要確認。新規の吉野家京都百万遍店も[牛丼並498円](https://www.yoshinoya.com/menu/gyudon/gyu-don/)は共通参考のみ。合計10店のうち固定額6店のみ任意検索対象。

### 新規12店と再調査

- 松ヶ崎の[くら寿司 京都北山店](https://shop.kurasushi.co.jp/detail/637)は支店メニューの関西・九州125円版1頁。店内でえび、いか、たまご焼き、いなり、ねぎまぐろ各1皿で625円。セット割引なし。[天丼元亀](https://motokame2002.jp/food/)はかけうどんとざるそば単品各800円。[北山権兵衛](https://soba-kyoto.jp/sobaudon/)は海苔と薬味のかけ800円。昼は[トップ](https://soba-kyoto.jp/)の14時閉店を採用。いずれも量の実測なし。
- Radio Bagel は620〜650円のサンド3種、高安は中華そば980円の税区分を要確認。菜彩・ファラフェルガーデンは過去記事のみ。河村食堂、吉田チキン、珍遊、ヴェルディは現行の税込一食分を店頭で確認する。全80店のうち共通参考10、過去12、条件付き10、金額なし19は通常予算に含めない。
- [店舗別資料とOSM点](data/food-07.js)は既存の京都抽出データで名称と位置を照合。Radio Bagle は公式の綴りを採用。一乗寺3店は松ヶ崎駅から1km以上。徒歩移動の想定で、叡電運賃は含まない。入口・歩行時間・営業実態は現地未確認。
- 学生証の提示条件・増量期間を新たに確定できた店はなし。高安のおかわり、アッキーの小ライスの証明方法、六花の建物、ハリーナと新福菜館の税区分、小木曽製粉所のざるの価格差は引き続き現地照合対象。

## v0.6.0-beta 第1回　2026-12-13

松ヶ崎・北大路と個人店の保留候補を優先。通常の税込一食分を、資格・曜日・時刻指定なし、共通参考を除いて集計する。価格帯は交通費を含まない。販売中や在庫の保証はなく、量は資料にある範囲で記載。前回までの記録は調査当時の状態。

| 指標 | v0.5 | 今回 |
|---|---:|---:|
| 食事掲載店 | 66 | 68 |
| 税込通常商品が1品以上ある店 | 17 | 20 |
| 確認済み通常商品（支店別） | 74 | 98 |
| 800円以下の通常商品がある店 | 9 | 12 |
| 500〜800円の通常商品がある店 | 9 | 12 |
| 500〜800円の通常商品 | 36 | 58 |

新規2店はいずれも800円以下の通常商品あり。既存66店では17→18店で通常商品確認。残り48店は共通参考15、過去掲載10、条件付き8、金額なし15。日替わりの2種類は同じ価格・内容未定のため1枠。セット限定の追加品や白米の増量を別の一食として数えない。

### 予算検索に追加した商品と位置の照合

[京都市の地番参考図](https://www.city.kyoto.lg.jp/gyozai/page/0000112913.html)は2017年時点の地番の位置関係を確認する目的だけで参照。掲載座標はOSMの建物外形の内部点。店舗入口、通行経路、正確な区画や地番境界の保証なし。原図は配布しない。

- [雅ダイニング](https://miyabidining.co.jp/)　壺屋町515、桐畑ビル1階。中京区186-2（PDF 77頁）で二条通から北へ約50m、東洞院通西側の513-1と516の間。[OSM建物](https://www.openstreetmap.org/way/550639356)の該当部分を使用。持ち帰り19品、630〜770円。のり弁は白身魚のフライ・ちくわ天・卵・惣菜2種など。白米の大盛は100円追加。公式の上部と下部で営業案内が異なるため、平日10〜16時のみ。土日祝の予約・配達は除外。次回は店頭在庫・白米の重量を確認する。
- [中華そば アッキー](https://ramen-akky.com/)　下鴨東本町26-3、デミ洛北1階。左京区155-25（PDF 241頁）と[同じビルの地下店舗](https://jankara.ne.jp/shop/004/)の[OSM点](https://www.openstreetmap.org/node/8887428580)を照合し、[建物](https://www.openstreetmap.org/way/453756598)を登録。公式と[5月14日更新の店舗掲載表](https://www.hotpepper.jp/strJ004422146/food/)で肉なし中華そば700円、大盛＋150円。中高生と大学生の小ライス無料は証明方法・併用未確認。ミニカレー500円はセット限定のため単独登録しない。
- 小木曽製粉所は[イオンモール北大路の特典除外品](https://kitaoji.aeonmall.jp/shop/bfb9272f-24e8-413c-bc9b-c5260dc6cf47)と[本部](https://www.ogiso-seifunjo.com/menu/)でかけ・ぶっかけ各680円が一致。店内並盛。ざるは同じ施設案内に640円と680円が併記。並・中・大同額の特典だけ残して金額は未確認。かけ・ぶっかけに無料増量は適用しない。
- [魁力屋の学割カード配布](https://www.kairikiya.co.jp/news/7070)終了後も[唐揚げ定食の白ご飯の増量](https://www.kairikiya.co.jp/menu/46)を一般向け特典として検索可能。カード自体の有効期限は別途確認する。

### 総額計算には入れない調査結果

- [新福菜館 本店](https://shinpukusaikan.net/menu.html)は肉なし750円、小800円、焼き飯600円。[3月24日の訪問記](https://ameblo.jp/iron-shef-28/entry-12964860709.html)に小と焼き飯の税込記載あり。店舗側の税込表示と焼き飯だけの注文可否は未確認。
- [ハリーナ](https://kitchen-halina.jimdofree.com/メニュー/)はツーコインごはん少600円・大1,000円。別の日替り玄米定食の内容は流用せず。税区分、重量と当日の内容が未確定。
- [六花の店舗掲載](https://kyoto-rikka.jp/store/686/)では黒入り玉子炒飯550円、七分つき米250gと卵4個、スープ付き。四川麻婆豆腐定食などは学生証提示で50円引き、ライス大＋50円、おかわり110円。炒飯への学割は未確認。魯肉飯は同ページ680円と[別の公式表](https://ricca-kyoto.com/menu/)税込649円が不一致。吉田泉殿町4-9は左京区177-1（PDF 322頁）で今出川通北の路地に面するが、隣との建物区分を特定できず掲載保留。次回は入口・現行の税込昼メニューを照合する。
- [ハイライト食堂百万遍本店](https://hilite-kyoto.com/group)のカラフルジャンボチキンカツ定食はご飯・赤だし付き1,210円を[2026年5月20日の取材記事](https://www.kyotoside.jp/entry/kyoto-retro-restaurant/)の過去額として登録。800円以内の現行店内商品は未確認。

## v0.5.0-beta 第1回　2026-12-13

食事56店から66店へ。税込通常商品の確認は既存56店で11店から16店へ、新規10店で1店。計17店74品。残る49店の内訳は共通参考15店、過去掲載9店、条件付き掲載8店、金額未確認17店。500〜800円の通常商品は9店36品のまま。配布期間や営業時間は来店前に再確認する。

- [魁力屋の料金表](https://www.kairikiya.co.jp/menu/2)のB区分は登録5店中、烏丸七条店のみ。[唐揚げ定食](https://www.kairikiya.co.jp/menu/46)は麺に319円を足した額を登録。ご飯は並・大に変更無料。麺の大盛は有料。[学割カード](https://www.kairikiya.co.jp/news/7070)の値引きは自動適用しない。特典検索は店舗単位のため、配布期間外は増量も検索対象から外れる。次回配布時に要再確認。
- [京一 本店](https://kyoichi-honten.jp/?page_id=47)は玉子丼など4品。大宮は駅一覧にないため四条エリアに掲載。交通費は表示駅までで、駅からのバスなどは含まない。
- [新福菜館 本店](https://shinpukusaikan.net/menu.html)の焼き飯600円は税区分と単品可否、[小木曽製粉所](https://kitaoji.aeonmall.jp/shop/bfb9272f-24e8-413c-bc9b-c5260dc6cf47)は施設案内の価格不一致、[キャラバン](https://www.kyotokan.jp/read/my-local-guide-kyoto-11-01/)は学生4人以上の特典継続を店頭で確認する。全店とも今回の追加は公開資料による。新規10店のOSM識別子・出典は data/food-05.js に記録。

### 位置照合待ち（件数・予算検索の対象外）

[雅ダイニング](https://miyabidining.co.jp/)　中京区東洞院通二条上ル壺屋町515 桐畑ビル1F。OSM上の店舗・建物を特定できず。以下は公式掲載の税込額。店頭の在庫・量は未確認。配達の最低注文額1,500円（税別）と区別する。

| 弁当 | 円 |
|---|---:|
| のり・コロから | 各630 |
| からあげ | 660 |
| プチ玄米菜食 | 670 |
| ハンバーグ・シャケ | 各680 |
| キムチからあげ | 700 |
| 日替わり1・日替わり2・チキン南蛮 | 各720 |
| とんかつ | 740 |
| 豚生姜焼 | 750 |
| 魚 | 770 |

白米は大盛100円増、小盛60円引。十五穀米・玄米は30円増。

## v0.4.0-beta 第1回　2026-12-13

利用予定の曜日・注文時刻は日本時間。どちらも任意で、指定した条件のみ判定する。提供終了時刻ちょうどから対象外。[北山](https://www.shinshindo.jp/branches/kitayama.html)と[御池](https://www.shinshindo.jp/branches/oike.html)の朝食は毎日7:30〜11:00。[田中でたなか](https://www.tanakadetanaka.com/menu.html)の昼定食は営業日11:30〜14:00、不定休。得弁ランチは名称にかかわらず全時間帯の案内に従う。

[京大生協の食堂別営業時間](https://www.s-coop.net/shop_guide/yoshida_shop/)の範囲で組合員の例を試算する。所属未指定・学外は11:30〜13:00の利用自粛案内を尊重し、計算から除く。ルネの土曜は営業時間の資料が一致せず保留。祝日や休講期は要確認。対象学年・証明方法が未確認の学割額は条件付き試算。

食事56店、うち支店別通常商品11店55件。既存47店のうち通常商品を確認できた店は7店から9店（14.9% → 19.1%）。新規9店では2店。税込額と必須料金が明らかな通常商品が1品以上ある店を集計し、生協の例や学生専用商品は別扱い。500円以下4店、500〜800円9店36品、800円以下9店、1,000円以下10店。朝食・昼限定は記載時間に利用する想定で現在の提供状況は要確認。

### 既存店の照合

- 進々堂のトーストセットは7:30〜11:00の店内、ドリンク込み。[北山](https://www.shinshindo.jp/menu/up/docs/01m260626.pdf)750円、[御池](https://www.shinshindo.jp/menu/up/docs/03m_260626.pdf)650円。パンの選択肢まで同一とは限らない。
- [本家第一旭](https://www.honke-daiichiasahi.com/shop.html)の学割ラーメン830円は対象学生を選択時だけ。学生証・対象学年は店に確認。通常ラーメンの値引きとしては計算しない。
- 京大生協4食堂5品は[組合員証提示](https://www.s-coop.net/service/food/news/view.php?id=1781)を選択した試算のみ。食堂別の掲載例で当日提供の保証なし。[京大関係者以外の昼の利用案内](https://www.s-coop.net/service/food/news/view.php?id=1855)を表示。非提示価格は推定しない。
- [工繊大の食堂利用券](https://kit.u-coop.net/2026/12/123.html)と[購買の昼限定弁当](https://kit.u-coop.net/shop_info/shop/)はオルタスに併記。別店に数えない。[同志社女子大学](https://www.dwc.doshisha.ac.jp/current/news/3-1)の週替わり支援と弁当割引は日別総額が分からず除外。
- 百万遍のハイライト食堂は[店舗公式SNS](https://www.instagram.com/hilite.shokudou/)などで当該支店の現行税込価格を確定できず。隈本ハイカラ万遍飯店の[掲載表](https://tabelog.com/kyoto/A2601/A260302/26039932/dtlmenu/)は2月21日更新のため過去額を維持。無料増量・おかわりは新たな確証なし。松屋等の既存条件を維持。全47店の再調査は未完了。

### 追加9店

位置は既存のOSM抽出データの店舗ノード。入口・徒歩経路は未実測。各ID、出典、住所、確認日を [data/food-04.js](data/food-04.js) に収録。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)（ODbL）。

|地域|店舗と採否|
|---|---|
|北山|フレンドフーズの惣菜、ブリアンの朝食は単価未確認|
|北大路|鳳飛は訪問記録のみ。大戸屋の店別定食・丼3品は税込980〜990円|
|今出川|松乃家の増量条件、パンドブルーの現行単品価格を保留|
|出町柳・百万遍周辺|田中でたなかは昼の定額2品。日替わりの最低額は除外。柳月堂とおくだは過去の取材額のみ|

## v0.3.0-beta 第1回　2026-12-13

既存30店に17店を加え、食事47店、全施設60件。1支店・1商品を1件とし、同じ商品を2店で確認した場合は2件と数える。通常の支店別価格は7店48件。うち500〜800円は7店34件。個人店の過去価格を含めて検索件数を増やすことはしない。

| 一食の予算 | 支店で確認した通常商品 | 該当店舗 | 共通の定額を含めた場合の店舗 |
|---|---:|---:|---:|
| 500円以下 | 12 | 4 | 8 |
| 500〜800円（両端を含む） | 34 | 7 | 12 |
| 800円以下 | 46 | 7 | 16 |
| 1,000円以下 | 48 | 7 | 17 |

### 価格を支店ごとに照合

- [丸亀製麺 京都市役所前](https://stores.marugame.com/110843)を追加し、[イオンモールKYOTO](https://stores.marugame.com/110452)も再調査。店舗ページの「うどんメニュー」を開いて並サイズの定番10品を店ごとに確認した。例はきつねうどん590円、とろ玉うどん640円、カレーうどん660円。両店で差は0円。店内価格で、映画などの優待はモール側のみ。期間商品の扱いと持ち帰り容器代を切り分けた。
- ほっともっとの[西院店](https://store.hottomotto.com/b/hottomotto/info/64612/)・[西大路七条店](https://store.hottomotto.com/b/hottomotto/info/63036/)を追加。各店の公式ネット注文から店舗受取の税込額を11品ずつ確認。4コ入りから揚弁当640円、ロースかつ丼690円、肉野菜炒め弁当730円など、対応11品の価格差は0円。注文・予約は行っていない。[得弁ランチの販売時間](https://www.hottomotto.com/contents/news/20261026_new.html)は全時間帯。受取日時・売り切れ・臨時休業は注文先で確認する。西大路七条店は西院駅から南へ直線約1.3km。比較は駅から歩く想定で、別途バスを利用する場合は追加料金欄に往復分を入力する。
- 既存の本家第一旭2店と遊食邸北山店は第1弾の根拠を継続使用。学生専用2件は通常商品の件数に含めない。

### 通常の支店価格に数えない店

| 追加先 | 照合内容と掲載判断 |
|---|---|
| 餃子の王将 [百万遍](https://map.ohsho.co.jp/b/ohsho/info/1441/)・[三条](https://map.ohsho.co.jp/b/ohsho/info/1006/)・[西院](https://map.ohsho.co.jp/b/ohsho/info/1019/) | [関西の店内炒飯638円](https://www.ohsho.co.jp/menu/west/)は共通参考。持ち帰り額・容器代とは別。 |
| はなまるうどん [BiVi二条](https://stores.hanamaruudon.com/hanamaru/spot/detail?code=387)・[京都錦](https://stores.hanamaruudon.com/hanamaru/spot/detail?code=344) | [きつね中770円](https://www.hanamaruudon.com/menu/02_2.html)を共通参考とした。 |
| 京大生協 [中央](https://west2-univ.jp/sp/index.php?t=650111)・[北部](https://west2-univ.jp/sp/index.php?t=650113)・[吉田](https://west2-univ.jp/sp/index.php?t=650112)・[ルネ](https://west2-univ.jp/sp/index.php?t=650118) | 食堂別のおすすめ5件。例は唐揚げ明太マヨ丼（中）528円、油そば550円。提供固定ではなく[組合員価格](https://www.s-coop.net/service/food/news/view.php?id=1781)。営業時間は[吉田キャンパスの案内](https://www.s-coop.net/shop_guide/yoshida_shop/)。[学生向けライス半額](https://www.kyoto-up.org/archives/13738)は11月28日終了のため除外。 |
| [キッチン・ハリーナ](https://kitchen-halina.jimdofree.com/メニュー/) | ツーコインごはん少600円。店の表示額で税区分・当日提供は要確認。 |
| [千代飯店](https://kyoto-taketo.com/2025/07/23/cuisine-330/) | 2025年7月23日掲載の天津ラーメン700円。現在の額は未確認。 |
| [ジェイムスキッチン](https://kyoto-kanko.net/2026/01/15/post-29022/) | 2026年1月15日の取材時はご飯大盛・特盛無料。現在も利用できるかが不明のため無料特典のフィルターから除外。 |
| [三高餅老舗](https://yasumesi.com/archives/restaurant/restaurant-32149/) | 2023年1月18日更新のかけうどん450円。現行価格として扱わない。 |
| [お食事処まつもと](https://tabelog.com/kyoto/A2601/A260201/26019199/dtlrvwlst/B533069198/) | 訪問記録のとんかつ日替わり850円。[以前の750円](https://gcjapan-kyoto.com/matsumoto/)を800円以下の根拠にしない。 |

[地図の出典・ODbL](GEO.md)の関西抽出データを使用。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。掲載17店の登録点は16ノードと1建物。店舗名、地域、支店の位置を確認し、各OSM IDを data/food-03.js に収録。西院店の建物内の点は入口ではない。駅は検索上の起点。大学構内を含む未実測の徒歩時間は null。新しい歩道線・現地計測は0件。

### 次回調査

目標まで53店。まず[京都コロッケの弁当](https://kyotopi.jp/articles/evHcx)は2026年6月の500円の記録と現在の店頭・OSM建物を照合する。清華園の[旧所在地の焼飯600円](https://gourpass.com/188ske/)は[本店の現行掲載額850円と所在地](https://kyoto-seikaen.com/honten/)が違うため保留。京都大学周辺の個人食堂、学生証での増量、昼だけの価格を優先し、営業状況・分量・曜日を確認してから掲載する。

## 飲食店拡充 第1弾　2026-12-13（v0.2.0-beta時点）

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
