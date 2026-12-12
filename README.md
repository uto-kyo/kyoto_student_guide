# 京都のりかえ帖

前身は KYOTO Campus Navi。新しい表示名は開発用の仮称。公開先とリポジトリ名は維持する。初回は松ヶ崎から京都河原町を例に、全駅の路線図と片道の差額を表示。地図の駅名または行き先欄から切り替え、周辺地図、学割・施設、出口と近隣駅を確認する。路線図は独自作図で、方位・位置関係の目安に限る。

[公開サイト](https://uto-kyo.github.io/kyoto_student_guide/) ／ 学生の街・京都 再興計画

京都工芸繊維大学近くの松ヶ崎駅から、どこで降りて何分歩くといくら変わるかを比較する静的な学生生活ガイド。地図・駅名検索から、移動、施設・学割、出口・周辺を切り替える。

## 収録範囲と読み方

2026-12-13 時点で20駅、基準19経路と代替25経路、店舗・施設17件、承認済み現地観測0件。駅の代表点・施設位置は概略。路線・徒歩の線は区間の模式表示。実際の道順は詳細から外部地図で確認する。

- 京都市交通局の[地下鉄運賃](https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_tika.html)と[所要時分](https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/tika/travel_time.html)で松ヶ崎を選択。地下鉄は普通運賃と公式概算分、阪急・バスの乗車時間は便別の検索例。運賃・案内の出典は各経路に表示。
- 時間は駅地上付近から目的駅までの試算。鉄道は入出場計4分・待ち4分を置き、乗換ごとに構内移動4分と待ち4分を加算。市バスは[4号](https://www2.city.kyoto.lg.jp/kotsu/busdia/hyperdia/70410001.htm)の平日昼約30分間隔から待ち15分を仮定。信号や混雑、乗る便で変わる。徒歩の上限は駅構内を除く。実測前の比較であり到着時刻の保証はない。
- [四条地下道](https://ja.kyoto.travel/feature/traffic/access.php?id=10)は逆方向の目安を転用。阪急乗換は260＋170円、乗車16＋構内8＋待ち8＝32分。徒歩案は260円、乗車14＋構内4＋待ち4＋徒歩13＝35分。片道170円、往復340円の差。五条で降りて京都駅まで歩く案は運賃が変わらない。
- 割引定期の区間計算は行わず、経路別に片道の実負担を入力。往復は同じ手段と運賃で単純往復し、[出町柳の駐輪](https://kyoto-bicycle.com/parking/105)は同日1回分。入力はページ内のみ保持する。
- バランスは往復費用÷2＋所要分×10の小さい順。パレート判定は絞り込み前の全候補を対象に、往復費用・片道時間の両方で他案が同等以上かつ一方が優れる案を除く。混雑回避は交通手段からの仮説。現地実測・リアルタイム情報は未収録。
- 費用比較は1人分の往復交通費＋利用料＋必須料金＋追加額。ジャンカラは2026-12-14〜17の平日昼の例。サイゼリヤ4支店の店頭価格は未確認。割引評価は施設画面に計算根拠を表示する。

## 開発と検証

ビルド不要。ESモジュールのため HTTP で開く。リポジトリ名を kyoto_student_guide とし、ルートで実行する。Node.js 24、Python 3、Chromeで確認。

```powershell
python -m http.server 8937 --bind 127.0.0.1 --directory ..
```

別ターミナルで [サブパス](http://127.0.0.1:8937/kyoto_student_guide/) を確認する。上のコマンドは親ディレクトリをローカルに配信するため、試験後に停止する。ブラウザ検証用パッケージはリポジトリ外に置ける。

```powershell
node tests/validate.mjs
node --test tests/model.test.mjs
npm.cmd install --prefix ../kyoto-qa --ignore-scripts --no-audit --no-fund playwright@1.56.1
$env:NODE_PATH = (Resolve-Path ../kyoto-qa/node_modules).Path
node tests/browser.cjs http://127.0.0.1:8937/kyoto_student_guide/ ../kyoto-qa/screens
```

360、390、768、1280、1920pxで全体図・駅周辺・経路内訳・徒歩区間・施設一覧・施設詳細・投稿の画像を出力。投稿は新規IssueのURLだけを検証する。地図障害試験はCDNとタイルを別に遮断する。

## 公開と運用

開発ブランチで検証し、レビュー済み差分だけを main に反映する。既存のPages設定は変更しない。配置は index.html、assets/、data/ の相対パス。Leaflet 1.9.4 をSRI付きで読み込む。[OSMタイルの利用方針](https://operations.osmfoundation.org/policies/tiles/)に従い通常のブラウザキャッシュを使い、帰属を表示。タイルの一括取得、事前保存をしない。配信失敗時は独自の概略図と駅検索を使う。

投稿はGitHub Issuesで公開される。ログインと最終送信が必要。管理者は根拠・条件・個人情報を確認し、手動で承認した情報のみデータと履歴に反映する。投稿者はJSONの保存や下書きのコピーも可能。将来のフォーム接続先は data/submission.js に分離。外部フォームやバックエンドは未接続。

[登録手順](DATA.md) ／ [調査計画](FIELDWORK.md) ／ [画面設計](DESIGN_SYSTEM.md) ／ [変更履歴](CHANGELOG.md)
