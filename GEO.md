# 位置と徒歩案内の根拠

## 地図の扱い

初期表示は手で配置した路線模式図。距離・道路境界・出口位置の根拠には使わない。周辺は Leaflet 1.9.4 の Web Mercator 表示で、北が上。道路幅・水路幅は記号で、建物は外形の抜粋。交差点を代表する信号機の位置、バス停一つ、敷地の外接矩形中心を登録した場合がある。建物の入口・乗車する系統ののりばを表す点とは限らない。

背景・目印・出口の座標とOSM標記・歩道線形のデータは [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。改変した地理データベースを含めて [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供する。参照した公式構内図や事業者サイトの画像・ロゴ、他社の地図は収録しない。アプリの右下に帰属リンクを表示。Leaflet の配布ライセンスは [同梱の BSD-2-Clause](assets/leaflet/LICENSE) を参照。

- 背景は [Geofabrik Kansai](https://download.geofabrik.de/asia/japan/kansai.html) の kansai-261212.osm.pbf（ヘッダーの複製時刻 2026-12-12 21:21:21 UTC）。0.01度ごとの80区画に分け、画面内の JSON だけを読む。行は OSM way ID、種別、道路等の名、緯度経度の交互配列。区画名の各数に100000を掛けて配列の対応する値を足し、10000000で割ると度になる。境界をまたぐ way は重複させ、表示時に ID で一意化。収録範囲の縁、複合ポリゴン、私道・建物内通路等には欠落がある。白い道路の全てが歩ける保証はない。
- 再生成には Python と osmium を用い、リポジトリ外に保存した地域ファイルに対し `python tools/streets.py PATH_TO_KANSAI.osm.pbf` を実行する。今回の生成は同じ地域ファイルからノードと way を抽出した中間 JSONL を使用。公式タイルの事前取得や外部サーバーへの随時検索は行わない。公開APIの連続照会を避ける。
- 重点4地区は 2026-12-13 に Overpass から取得した OSM オブジェクトを併用。landmarks の n は node、w は way、r は relation。ID の数字で OSM に遡れる。ほかの駅は同地域ファイルの地物から選定。駅代表点は松ヶ崎 n7780381709、四条 n7780637512、京都河原町 n6944607675、地下鉄京都 n7780637510 を使用。その他の駅・既存施設には概略位置が残る。
- 施設位置の補正には n5023840921（京都シネマ）、n810651578、n6159130500（サイゼリヤ）、w205749166、n4865434524（ジャンカラ）を参照。ライフ松ヶ崎店は n6002060399 と[店舗公式案内](https://store.lifecorp.jp/detail/west444/)を参照。物価は別の資料で確認できるまで null。

## 出口の対応表（2026-12-13）

[京都市交通局の構内図](https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/tika/pop_station_map.html) と [阪急烏丸](https://www.hankyu.co.jp/station/karasuma_map.html)・[京都河原町](https://www.hankyu.co.jp/station/kawaramachi_map.html) の公式図を参照。[OSM の地下鉄マッピング](https://wiki.openstreetmap.org/wiki/Metro_Mapping)に従い、駅中心と地上出入口を分離。railway=subway_entrance 等から ref、name、name:en の数字を正規化し、交差点の側と接続先も照合。番号がない点、公式図と道路の側が違う点を採用しない。wheelchair 単独でエレベーターの有無を決めない。照合は位置関係の確認であり、公式の測量座標や利用可能性の保証ではない。

|事業者・駅|登録|座標あり|保留・注意|
|---|---:|---:|---|
|地下鉄 松ヶ崎 K02|2|1|2番は対応点未確定|
|地下鉄 四条 K09|6|6|1番のEV稼働状況は未確認|
|阪急 烏丸 HK85|11|11|四条地下道側。閉鎖表示の13・15は除外。26など未登録|
|阪急 京都河原町 HK86|10|7|1番は南北の対応、2・3番は番号と地上位置が未確定。10は閉鎖表示|
|地下鉄 京都 K11|6|6|ポルタ・JRの独自番号は対象外|
|地下鉄 北大路 K04|5|5|1・2・3・5・6のみ|
|地下鉄 今出川 K06|2|2|1・2のみ|
|地下鉄 烏丸御池 K08|6|6|1・2・3-1・4-1・5・6のみ|

全48件のうち44件に座標あり。残り13駅は番号付き出口未登録。1駅ごとに網羅したとは扱わない。阪急側の表示は案内に用いる事業者を表し、出口の所有者・管理者を断定しない。[四条駅の案内](https://www2.city.kyoto.lg.jp/kotsu/tikadia/hyperdia/menu0219.htm)および[COCON烏丸の案内](https://coconkarasuma.com/access/)も参照。

## 徒歩の再確認方法

footpaths.js の start を地上出口の OSM node に固定し、ways の番号で OSM の各 way を開く。歩行禁止・私有・屋内・負の階・トンネル等を除いた歩道網を接続し、最終区間は歩道の線上で止めた。今回の採用区間は全て highway=footway 上。OSMの接続と通りの側・曲がる向きを確認し、距離は連続する頂点間の緯度差×111000m、経度差×91200mから求めた区間長の和を丸めた。出口と施設代表点を結ぶ距離は使用しない。店舗内、横断歩道の信号の運用、階段、工事規制、夜間の開放は未実測。歩道線の終端と施設の代表点は離れる。

|地上の起点|終点|距離の試算|
|---|---|---:|
|松ヶ崎1|工繊大方面の歩道／ライフ付近|597m／28m|
|四条2|京都河原町4|893m|
|四条5／3|太陽生命京都ビル付近|20m／120m|
|京都河原町4／6|四条河原町ビル付近|102m／209m|
|京都河原町6|河原町通のサイゼリヤ付近|375m|
|京都5／3|セレマビル側の歩道|74m／99m|

[工繊大公式](https://www.kit.ac.jp/uni_index/access/)は松ヶ崎1番から約8分。[ジャンカラ四条河原町店](https://jankara.ne.jp/shop/053/)の2番からの案内は上表の別出口と区別する。[京都市観光Navi](https://ja.kyoto.travel/feature/traffic/access.php?id=10)の地下道と地上893mも別経路。地理院地図は位置の確認用リンクに限定した。

[Leaflet](https://github.com/Leaflet/Leaflet)で小規模な区画を描けるため、[MapLibre](https://github.com/maplibre/maplibre-gl-js)の追加や[Valhalla](https://github.com/valhalla/valhalla)の常設は見送った。ライブ経路検索・現在地追跡はない。
## β版の再生成・配信検査

背景の入力は [kansai-261212.osm.pbf](https://download.geofabrik.de/asia/japan/kansai/kansai-261212.osm.pbf)（357329757 bytes）。Geofabrikの日別ファイルは公開期限があるため、同じ入力を保管した環境で検証する。SHA-256 は `D6AB6A48B59ADBC7188F5B96FB840E0BC7AAFB9EA57F18966B8E2BC5F7DAAAFD`。別の日のデータに替えた場合は新しい版として日付と調査記録を更新する。

開発ブランチか検証用コピーで作業する。次は Windows PowerShell の例。Python 3.13.14、osmium 4.4.0、Node 24.15.0 で検証した。

```powershell
python -m venv ../kyoto-geo
../kyoto-geo/Scripts/python.exe -m pip install osmium==4.4.0
Get-FileHash -Algorithm SHA256 ../kansai-261212.osm.pbf
../kyoto-geo/Scripts/python.exe tools/streets.py ../kansai-261212.osm.pbf
git diff --stat -- data/geo
node tools/compact.mjs
node tools/compact.mjs --check
node tests/validate.mjs
```

PBFから直接再生成した80区画が、基準版配布JSONとバイト単位で一致した。上記の生成対象は背景のみ。出入口・目印・徒歩線は手動照合を含む別台帳で、更新時は[登録手順](DATA.md)に従う。OSM原データとの突合に加えて徒歩線の全線分が配布地物の対応way上にあるかも検査する。

重点地域11区画は data/compact.js に指定。data/compact/*.gz は元JSONのgzip複製で、同じODbL条件を適用する。DecompressionStream が使えない場合と圧縮版の取得失敗時はJSONに戻す。未圧縮JSON・台帳・生成コードを同一リポジトリで配布し、利用者は右下の帰属リンクと全駅の調査状況からライセンスを確認できる。[OSMFの表示ガイドライン](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)を参照。外部に画像を載せる場合もクレジットを残す。
