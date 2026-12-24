---
name: pr
description: プルリクエストの作成とプッシュ（プリフライトチェック、base 追従、コンフリクト検知、PR 本文の節構成、Draft PR の仕上げ、CI 監視、マージの検知。マージ後は merged スキルへ）
---

1. `dev`・`main`・`v6`ではないトピックブランチにいることを確認する。base は、トピックブランチを切った元のブランチ（通常は`dev`。`main`は Release PR だけを受けるので base にしない。次メジャー（v6）だけに入れる変更なら`v6`）。以下、`<base>`は PR の base（手順 1 で決めたブランチ。通常`dev`）。
2. **base 追従（コンフリクト予防）**: `git fetch origin <base>`を実行し、`git log HEAD..origin/<base> --oneline`で base が進んでいないか確認する。進んでいれば push 前に`git merge origin/<base>`で取り込む。**rebase はしない** — worktree では rebase 中の`git commit --amend`で husky のフック解決が壊れることがあり、merge ならレビュー済みの履歴がそのまま残る。ドキュメント系のコンフリクトは機械的に解決せず、base 側で追加された内容を方針（README/JSDoc の役割分担）に沿って取り込むこと。
3. **プリフライトチェック（必須 — 省略不可）:**
   - `yarn build`、`yarn lint`、`yarn test`（この順。CI と同じ）がこのセッション内でまだ実行・成功していない場合、続行する前に**今すぐ実行**する。base を取り込んだ場合は取り込み後に再実行する。
   - 全てがパスしなければならない。失敗があれば続行前に修正する。
   - `package.json`（`bin`/`exports`/`files`）に触れた場合は`npm pack --dry-run`で`bin`の警告が出ないことも確認する。
   - **`yarn lint:fix`の書き換え**: `yarn lint`は検査だけを行い、CI も同じコマンドで検査する。`yarn lint:fix`で直したときは、自分の変更と無関係な再整形を取り込まず、ユーザーに報告する。
4. 適切な`git`コマンドを使って現在のトピックブランチの変更をレビューする。
   - **機密・案件情報とサンプル慣例のダブルチェック**: base branch との全 diff（`git diff origin/<base>...HEAD`）に対して、`.claude/skills/git/SKILL.md`の「機密・案件情報の検出」と「サンプル値の慣例チェック」を再実行する。コミット単位のチェックをすり抜けた企業名・顧客情報・実在ドメイン・未取得ドメイン・案件識別子・実データ断片がないかを PR 全体で確認する。検出したら汎用値へ書き換えて追加コミットする。
5. **PR body を一時ファイルに保存する**: scratchpad ディレクトリに PR body（markdown）を書き出す。タイトルは英語、本文は日本語で書く。**PR body は diff の要約であり会話の要約ではない** — セッション中に出てきた顧客名・案件名・社外秘情報は、diff 自体に含まれていない限り書き込まない。元の Issue があれば、最初の行に`Fixes #N`と書く（複数なら`Fixes #1, fixes #2`）。Draft PR の本文は丸ごと置き換わるので、書かないと Issue との紐づけが消える。以下の 3 つの節は見出しの文字列をこのとおりに書く（スクリプトとレビューが見出しで節を探す）。
   - **`## 振る舞いの変更`**: diff が公開するパッケージのランタイムの振る舞い、CLI のコマンド・フラグ・出力、`exports`、`@d-zero/scaffold`が展開するファイルを変えるときに置く。docs やテストだけの PR には置かない。変更ごとに (a) 判定 — `not breaking`（利用側のプロジェクトが手を入れずに動き続ける。その理由を書く）か`breaking`（利用側のプロジェクトの手当てが要る）、(b) 影響するパッケージ・コマンド・フラグ、(c) before → after の例、(d) 利用側がすること（scaffold から作ったプロジェクトの手当て）。`product-manager`のレビューがこの節を検査する。
   - **`## 対象外`**: 持ち越し台帳。マージ後に`impl`の手順 15 がスクリプトで読む。1 件につき`- `の箇条書き 1 つ。各項目はこの会話が無くても Issue にできるだけの内容 — 最小の入力、観察した出力、疑われる原因とそのファイル — を書き、末尾に` — Filed as #N`を付ける。`impl`経由ならこの節は計画ファイルの`Carry-over`台帳をそのまま写したもので、`impl`の手順 12 がコミット前に全項目を Issue にしている。このスキルを単独で動かすときも同じ形式で書き、`gh pr create`の前に 1 件ずつ`create-issue`スキルで Issue にしてマーカーを付ける。マーカーの無い項目はメモではなく未完の作業。何も無ければ節の本文を`なし`にする（スクリプトが読む表記。節ごと省いてもよい）。「変更しないと決めたもの」は持ち越しではなく、次の節に入れる。
   - **`## 意図的に変更しないもの`**: 変更しないという決定と、そのユーザーの理由（`impl`経由なら計画の`Decisions`の`leave as is`の項目）。無ければ省く。
6. **push と PR 作成**: このリポジトリをプロジェクトルートにしたセッションでは、push と PR 作成はユーザーが `!` で実行する（`.claude/settings.json` で deny されている）。プロジェクトルートがオーケストレーションディレクトリ（`d-zero-dev/repos-manager`）のときだけは Claude が行ってよく、その前に diff と PR 本文の全文を見せて同意を得る。ユーザーが実行するときは、そのまま実行できる`!`付きの 1 行を提示する。`&&`でつなぐのは、ユーザーの操作を 1 回で済ませるため。ルート`CLAUDE.md`の「コマンドの連続実行禁止」は Claude が実行するコマンドの決まりで、この 1 行には当てはまらない。ファイルパス引数は必ずダブルクオーテーションで囲む。

   計画の段階で Draft PR を作ってあれば（番号は計画の`要求`にある。計画が無ければ`gh pr list --head <branch> --json number,isDraft`で確かめる）、新しく作らずに仕上げる。

   ```
   ! git push && gh pr edit <number> --title "<title>" --body-file "<PR body の一時ファイルパス>" && gh pr ready <number>
   ```

   Draft PR が無ければ作成する。

   ```
   ! git push -u origin <branch> && gh pr create --base <base> --title "<title>" --body-file "<PR body の一時ファイルパス>"
   ```

7. **マージ可能性の確認（CI watch では捕捉できない）:**
   - PR を作成するか Ready にしたら、まず`gh pr view <number> --json baseRefName,mergeable,mergeStateStatus`で、`baseRefName`が`<base>`であることを確かめ（`v6`の作業が`dev`に向いていないか）、**`CONFLICTING` / `DIRTY`を検知**する。`gh pr checks --watch`はステータスチェックしか見ないため、コンフリクトは黙って素通りする。
   - `CONFLICTING`なら CI を待たずにステップ 2 の base 追従（merge + 方針に沿った解決）に戻り、解決後に push する（手順 6 と同じ主体が行う。Claude が行うときは、追加の diff を見せて同意を得てから）。
8. **CI 監視:**
   - `gh pr checks --watch`を**バックグラウンド実行**で起動して CI の完了を待機する（フォアグラウンド実行はターン内タイムアウトで出力が欠損する）。
   - テストが途中で失敗した場合は完了を待たずに修正作業に戻る。
   - 全テストが通ったら、`gh pr view <number> --json mergeable,mergeStateStatus`で再度`CONFLICTING`/`DIRTY`になっていないか確認する（CI 実行中に base が進んで新たにコンフリクトが発生している可能性があるため）。
   - `CONFLICTING`ならステップ 7 の対処に戻る。問題なければ`gh pr view <number> --web`でブラウザを開き、マージ可能であることと、マージのしかた（下の項目）をユーザーに報告する。
   - **マージのしかた**: ほかの人が承認すると、`auto-merge.yml`が自動でマージに進める。Admin が自分で作った PR なら、承認を待たずに、GitHub の「Merge when ready」を押すか`! gh pr merge <number> --auto`を実行する。base が`dev`か次メジャー系列（`v<番号>`）なら merge queue を通る。キューは PR のマージ結果で CI をもう一度回し、落ちたら PR を外すので、原因を直して入れ直す。旧系列にはキューが無い。
9. **マージの検知**: ブラウザを開いて報告したら、返事を待たずに同じターンで、Skill ツールで`merged`スキルを`<number> --wait-for-queue`付きで起動する。ユーザーがマージの操作をしたことを検知し、「マージした」と言われなくても、マージ後の手順（完了コメント、linked issue への報告、デフォルトブランチ以外へのマージで閉じなかった issue のクローズ）まで進む。見張りが切れた後に「マージした」と言われたら、フラグなしの PR 番号だけで起動する。`impl`経由の PR では、続けて`impl`の手順 15（`## 対象外`の台帳確認）がある。
