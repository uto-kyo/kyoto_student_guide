# KYOTO Campus Navi
学生の街・京都 再興計画 — GitHub Pages向け静的サイト（試作版）

松ヶ崎駅を起点に、6エリアの交通手段・混雑回避案・学生向け店舗を比較する参加型の生活支援サイトです。大学や自治体の公式サイトではありません。

## 公開方法
1. GitHubで新規Publicリポジトリ（例：`kyoto-campus-navi`）を作成。
2. ZIPを展開し、**このフォルダの中身すべて**（`index.html`, `assets/`, `.github/`, `.nojekyll`, `README.md`等）をリポジトリのルートにコミットします。隠しファイルも忘れずに。
3. Settings > General > FeaturesでIssuesを有効にします。
4. Settings > Pages > Build and deployment > Source: Deploy from a branch、`main` / `/(root)`を選択してSave。
5. GitHub Pagesの表示URLを確認します（例：`https://<ユーザー名>.github.io/kyoto-campus-navi/`）。

公式ガイド：https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## ローカル確認
ブラウザで `index.html` を開くか、フォルダ内で `python -m http.server 8000` を実行し `http://localhost:8000/` を開きます。データはローカルのJSなので、地図以外はネット接続なしでも動きます。

地図はLeaflet 1.9.4 + OpenStreetMapタイル（インターネット必須、地図データ © OpenStreetMap contributors）。失敗時は概略位置図に切り替わります。概略座標は現地未測量で、経路の線は実際の道路ではありません。徒歩経路ボタンはGoogle Mapsを開きます。公開後に地図ピンを現地・地図で検証してください。

## 投稿と管理
- サイトのフォームで入力後、GitHub Issuesの新規投稿画面に引き継ぎます。ログインと最終送信が必要です。
- 通常の `owner.github.io/repo/` URLから投稿先を自動推定します。カスタムドメインの場合は `assets/app.js` 冒頭の `REPO_OVERRIDE` に `owner/repo` を設定してください。
- ローカルプレビューではJSONの保存が可能です。自動でデータベースに保存される仕組みはありません。
- GitHubを利用できない人も参加する場合は、別途Google Formsなどの匿名投稿フォームを用意し、同じ承認フローに接続してください。初期版では外部フォームのアカウント作成・接続はしていません。
- 公開Issuesには氏名・学生証番号・顔写真・住所等の個人情報を載せないよう注意してください。
- 管理者は価格・条件・確認日・出典・位置を検証し、`assets/data.js` に反映するPRを作成し、レビューしてマージします。投稿の無審査自動公開はしません。
- `.github/ISSUE_TEMPLATE/` はGitHubのIssues画面から直接追加したい人向けです。

## データの扱い
`assets/data.js` に `areas`（駅、交通手段、混雑回避案）と `places`（店舗、価格、適用条件、出典、位置）を格納。`price: null` は未確認であり、0円ではありません。`reference` はチェーン共通参考価格で支店の確認済み価格とは区別します。`validUntil` は一時料金の期限です。期限後の価格は履歴として残りますが、割引評価・予算計算から除外します。`checked` は初期Web調査日。更新後は各施設レコードに `checked: "YYYY-MM-DD"` を追加すると個別確認日を表示します。

比較は同一商品・時間・曜日・人数・会員条件で行います。交通費込みの予算は往復運賃＋1回分利用料（別途追加料金等を含まず）。おすすめ度は割引率・徒歩分数・価格根拠に基づく試作指標で、口コミ評価ではありません。混雑は公式観光情報へのリンクと未計測の回避案のみ。実測・予測・意見を区別し、未確認の混雑を数値化しません。

## 初期データの追加調査
- 駅から店舗までの正確な座標・実歩行時間、バスの往路所要時間、自転車の実走時間と駐輪料。
- サイゼリヤ4店舗で同じ商品を調査。公式サイトの下限価格と実際の価格の違いを記録。
- 平日／休日の交通・飲食店混雑を複数回記録し、サンプル数と中央値を掲載。
- 学生証提示の有無、利用資格、割引期間の確認。ジャンカラの初期料金は2026年12月17日までの条件付きスナップショットなので期限後は更新。

## ディレクトリ
```
index.html                 ページ構造
assets/style.css           レスポンシブデザイン
assets/data.js             店舗・駅・交通・出典
assets/app.js              検索・比較・地図・投稿
.github/ISSUE_TEMPLATE/    GitHubの投稿テンプレート
.nojekyll                  静的サイト用設定
README.md                  公開・運用手順
FIELDWORK.md               フィールドワーク・評価方針
```
