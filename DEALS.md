# 学割・クーポンの更新

- 一覧は `deals.html`。最初の15件はHTML内。追加分は `data/deals-expansion.json` の店舗とブランド条件を更新し、`node tools/deals.mjs` で静的カードを再生成します。店舗リンクと特典の出典を分けて確認します。トップへの入口を変更したときは `tools/index.template.html` を直して `node tools/publish.mjs` で生成してください。
- `data-kind` は `student`（学生向け）か `coupon`（アプリ等）。エリアは `matsugasaki` / `ichijoji` / `takano` / `hyakumanben` / `kyoto` / `center` / `west` / `campus` / `south` です。
- 店頭写真だけの情報は `data-review="true"` とし、表示を確認した事実と現在使えるかを分けます。写真に写っていない学生証や時間の条件を補わず、撮影日が不明なら明記します。人物やレシート等の原本は載せません。
- 公式キャンペーンは配布期間・利用期限・対象店・会計方法を区別します。終了した特典を現行として残さず、アプリは配信や利用可否を保証しません。
- 確認: `node --test tests/deals.test.mjs` と `node tools/deals.mjs --check` と `node tools/publish.mjs --check`。
