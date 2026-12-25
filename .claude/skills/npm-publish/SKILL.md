---
name: npm-publish
description: リリース（Release PR の確認とマージ、昇格の指示、公開の監視と検証、失敗時の復旧）
when_to_use: ユーザーが「リリースして」「publish して」「Release PR を見て」「/npm-publish」と指示した場合
disable-model-invocation: true
---

# 仕組み

- 利用者に影響する変更が3日たつと、`Release PR` ワークフローが系列ごとに Release PR を作る。手動起動なら待たずに作れる
- Release PR をマージすると `Publish` ワークフローが公開し、npm の版と dist-tag を確かめ、現行系列なら `main` を `dev` に反映する
- Release PR のマージには、人間の Approve が2件要る（コードオーナーが3人以上のため）。`main` への Release PR（現行系列）でも `v6` への Release PR でも、2件そろうと、Full CI の後に自動でマージされる。`v6` では、GitHub の設定上は1件でも手動でマージできるが、2件そろうまでマージしない
- 系列：`dev`（現行系列 5.x。`main` から公開し、`latest`）、`v6`（次メジャー。`v6` から公開し、`alpha`）
- 公開パッケージ：下の6パッケージ。Lerna の fixed モードなので、バージョンは `lerna.json` の1つ。安定版（`latest`）のリリースでは、前回のリリースから変更のあったパッケージだけが新しい版で公開され、変更のなかったパッケージは前の版のままになる（これは正しい。公開の確認で、新しい版が見つからなくても異常ではない）。プレリリース（`alpha` など）のリリースは、RA が `--force-publish` で実行するので、全パッケージが新しい版で公開される
- **公開は取り消せない**。マージ・手動起動・再実行の前に、対象と内容を示してユーザーの確認を取る
- タグの作成、`npm publish`、`main` や系列のブランチへの直接の push、`lerna version` の手動実行はしない。すべてワークフローが行う

# 対象パッケージ

| ディレクトリ                          | npm パッケージ名             |
| ------------------------------------- | ---------------------------- |
| `packages/@d-zero/check-frontend-env` | `@d-zero/check-frontend-env` |
| `packages/@d-zero/create-frontend`    | `@d-zero/create-frontend`    |
| `packages/@d-zero/custom-components`  | `@d-zero/custom-components`  |
| `packages/@d-zero/postcss-config`     | `@d-zero/postcss-config`     |
| `packages/@d-zero/scaffold`           | `@d-zero/scaffold`           |
| `packages/@d-zero/site-migrator`      | `@d-zero/site-migrator`      |

# 1. 状況の確認

```bash
gh pr list --repo d-zero-dev/frontend-env --label release --state open
gh run list --repo d-zero-dev/frontend-env --workflow release-pr.yml --limit 3
gh issue list --repo d-zero-dev/frontend-env --label release-blocker --state open
```

- Release PR がなければ、直近の `Release PR` 実行のジョブサマリーで系列ごとの判断（`reason`）を確かめ、ユーザーに伝える
- `release-blocker` Issue があれば、その系列の新しい Release PR は作られない。Nightly の失敗を直して再実行するのが先

# 2. Release PR を作る（待たずに出す場合）

ユーザーに系列と昇格の有無を確認してから、手動起動する：

```bash
gh workflow run release-pr.yml --repo d-zero-dev/frontend-env -f line=<branch> -f promote=none
```

- `<branch>` は `dev`（現行系列）か `v6`（次メジャー）
- 昇格（alpha→beta、beta→rc、rc→正式版）は `promote` に `beta`・`rc`・`stable` を指定する。ユーザーが明示したときだけ。途中の段階を飛ばせる（alpha→正式版など）。戻ることと、同じ段階への昇格はできない
- 次のメジャーの正式版は、`major-rotation` スキルで `v6` を `dev` に入れた後に、`dev` の Release PR を `promote=stable` で作る

# 3. Release PR の確認

```bash
gh pr view <number> --repo d-zero-dev/frontend-env
gh pr diff <number> --repo d-zero-dev/frontend-env
gh pr checks <number> --repo d-zero-dev/frontend-env
```

ユーザーに示すもの：バージョン、変更履歴、利用者に影響する変更の一覧、`full-ci-ok` と `release-pr-verified` の結果。

- 前回のバージョン（Release PR の差分で、`lerna.json` の変更前のバージョン）より後の、破壊的変更マーカーと `Behavior change` の段落を集め、リリース内容の一部として示す（`git` スキルの「破壊的変更と振る舞いの変更」）。`Behavior change` は、Release PR の本文と変更履歴には出ない

  ```bash
  git fetch origin release/<branch> tag v<前回のバージョン>
  git log v<前回のバージョン>..origin/release/<branch> --format=%s | grep -E '^[a-z]+(\([^)]*\))?!:'
  git log v<前回のバージョン>..origin/release/<branch> --format=%B | grep -iE '^(\* +)?BREAKING[ -]CHANGE:'
  git log v<前回のバージョン>..origin/release/<branch> --grep='^Behavior change'
  ```

- Release PR には push しない
- 利用者に届く変更（`feat`・`fix`、公開パッケージの `dependencies` の変更）か、`@d-zero/release-automation` の版が変われば、未承認の Release PR は自動で作り直される。CI の設定や lint の設定など、利用者に届かない変更だけでは作り直されない（判断は `up-to-date`）。作り直したいときは、その Release PR を閉じて、手動起動する
- 承認済み（1件でも Approve がある）Release PR は凍結されている。後続の変更は次の Release PR に入る
- Release PR が生成する `CHANGELOG.md` は、整形の検査（`dev` は `.prettierignore`、`v6` は `lint:oxfmt` の glob）と textlint（`.textlintignore`）の対象外にしてある。コミットの本文がそのまま入り、後から直せないため

# 4. マージ

- 2人が Approve すると、Full CI の後に自動でマージされる。1人目の Approve で凍結される
- エージェントは Approve もマージもしない

# 5. 公開の監視と検証

```bash
gh run list --repo d-zero-dev/frontend-env --workflow publish.yml --limit 1
gh run watch <run-id> --repo d-zero-dev/frontend-env --exit-status
```

完了後、各パッケージの版と dist-tag を確かめる：

```bash
npm view <package> dist-tags
```

- `dev` の Release PR（安定版）：Release PR が版を変えたパッケージ（Release PR の差分の `packages/@d-zero/*/package.json`）が、新しい版で公開され、`latest` が動く。`alpha` は動かない。版を変えなかったパッケージは、確認の対象にしない
- `v6` の Release PR（プレリリース）：6パッケージすべてが新しい版で公開され、`alpha` が動く。`latest` は動かない
- 公開の証明（provenance）：`npm view <package>@<version> dist.attestations.provenance.predicateType` が `https://slsa.dev/provenance/v1`
- タグ `v<version>` が作られている（`gh api repos/d-zero-dev/frontend-env/git/ref/tags/v<version>`）
- 現行系列では、`dev` に反映されたことも確かめる（`gh api repos/d-zero-dev/frontend-env/compare/dev...main --jq .ahead_by` が `0`）

# 6. 失敗したとき

| 段階                                                          | 対処                                                                                                                                                                                        |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 検証（`was not generated by the Release App` 等）             | 公開されていない。Release PR を作り直す                                                                                                                                                     |
| `release-pr-verified` が出ない（`startup_failure`）           | `pull_request_target` を許可する Actions ポリシーがない。ユーザーに伝える（`repo-setup` の troubleshooting）                                                                                |
| 未公開のパッケージ（`was never published`）                   | ユーザーにプレースホルダー版の手動公開と Trusted Publisher の設定を依頼し、`Publish` を再実行する                                                                                           |
| 公開（3回試しても失敗）                                       | 原因（npm の障害、認証、E422 等）を調べてユーザーに示す。直ったら `gh run rerun <run-id> --failed`。公開済みのパッケージは飛ばされる                                                        |
| `dev` への反映（競合・`ci-ok` の失敗）                        | 原因を直して `Publish` を再実行する。`dev` へ手で push しない                                                                                                                               |
| Release PR の `test`・`full` が整形の検査か textlint で落ちる | 生成ファイル（`CHANGELOG.md`。メジャーの最初の正式版では `.github/renovate.json` も）が検査の対象に入っている。除外を確かめ、修正を `dev`（または `v6`）に入れてから、Release PR を作り直す |
| `created-project` が落ちる                                    | 作った直後のプロジェクトが動かない。依存を毎回解決し直すので、変更がなくても落ちる。通信の失敗なら再実行する。それ以外は、原因を直して `dev`（または `v6`）に入れ、Release PR を作り直す    |
| macOS のジョブが `ECANCELED`（SSL 接続の切断）などで落ちる    | ランナーの一時的な通信の問題。失敗したジョブを再実行する（`gh run rerun <run-id> --failed`）                                                                                                |

恒久的に公開できないバージョンは、ユーザーの明示の指示があれば欠番にできる。その場合も、次のバージョンは Release PR で出す。

誤ったバージョンを公開したときは、unpublish せずに `npm deprecate <package>@<version> "<理由>"` で非推奨にし、修正版を新しいバージョンとして Release PR で出す。この判断は、必ずユーザーに確認する。
