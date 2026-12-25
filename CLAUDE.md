# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

D-ZERO 株式会社のフロントエンド開発環境パッケージ群（`@d-zero/frontend-env`）。Lerna + Yarn Workspaces のモノレポ構成で、フロントエンド環境チェッカー、プロジェクトの作成ツール、共通カスタム要素、PostCSS 設定、スキャフォールド、サイト移行ツール（`.nitpicker`アーカイブから移行先のファイルを作る）を`@d-zero/`スコープで提供する（fixed バージョンモード）。

## プロジェクト構成

作業前に以下のファイルを確認し、プロジェクトの状態を把握すること:

- `package.json` — scripts、devDependencies、Volta（Node 26/Yarn 4）
- `lerna.json` — fixed バージョンモード、`packages/@d-zero/*`
- `README.md` — リポジトリ概要
- `tsconfig.json` — TypeScript 設定
- 各パッケージの構成は`packages/@d-zero/*/package.json`を参照

## コマンド

- `yarn build` — `@d-zero/check-frontend-env`、`@d-zero/custom-components`、`@d-zero/site-migrator`のみビルド（lerna run build --scope）
- `yarn dev` — `lerna run dev`
- `yarn test` — Vitest でテスト（test-timeout 60000）
- `yarn lint` — oxlint/oxfmt/textlint/cspell と、scaffold のテンプレートの検査（`lint:scaffold`。markuplint/stylelint/tsc/textlint）を直列実行（検査のみ）。自動修正は`yarn lint:fix`
- `yarn storybook` — `@d-zero/custom-components`の Storybook を起動
- リリースのコマンドはない。リリースは Release PR のマージで行う（`lerna version`・`npm publish`・タグの作成は手動で実行しない）。手順は`.claude/skills/npm-publish/SKILL.md`参照

### コマンド制約

- **yarn のみ使用**: npm/pnpm/bun/deno によるコマンド実行は禁止
- **パッケージディレクトリに cd しない**: 常にリポジトリルートから実行
- **ビルドは`yarn build`のみ**: `npx tsc`、`lerna run build --scope`の個別指定は禁止
- **コマンドの連続実行禁止**: `&&`、`;`、改行によるコマンド連結をしない。1回の Bash 呼び出しで1コマンドのみ実行する。連結されたコマンドは settings.json の permissions allow/deny でパターンマッチできず、毎回ユーザーの手動承認が必要になり効率が大幅に低下する
- **main / dev / v6 ブランチでの作業・コミット禁止**: 作業開始前に`git branch --show-current`で現ブランチを確認し、`main`/`master`/`dev`/`develop`/`v6`にいる場合は`git switch -c <topic>`でトピックブランチを作ってから作業する。これらのブランチでの直接コミットはリポジトリのルールで禁止されている

## ブランチ構成

| ブランチ | 役割                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------- |
| `main`   | 現行メジャー（v5）の公開ブランチ。Release PR だけを受ける（`.claude/skills/npm-publish/SKILL.md`） |
| `dev`    | デフォルトブランチ。現行メジャー（v5）の開発ライン                                                 |
| `v6`     | 次メジャー（v6）の開発と公開のライン。scaffold の v6 向け変更はここに入れる                        |

- マージは`dev` → `v6`の一方向のみ（`chore(repo): merge dev into v6`）。`v6`を`dev`にマージするのは、v6 を正式版にするときだけ（`.claude/skills/major-rotation/SKILL.md`）
- `v6`向けの作業は`v6`からトピックブランチを切り、PR の base を`v6`にする
- `Fixes #N`が issue を閉じるのはデフォルトブランチ（`dev`）へのマージだけ。`v6`への PR では`merged`スキルが手で閉じる
- 両ラインに当てはまる指針は条件を明示して 1 つのファイルに書く。同じ段落の分岐コピーは`dev` → `v6`のマージのたびに衝突するので作らない

## ドキュメント原則

情報は置き場で役割が決まる。**コードには How、テストコードには What、コミットログには Why、コードコメントには Why not**（Why が必要なときは Why も書く）。

- **JSDoc = 公開 API（export）の API ユーザー向け文書**: IDE ホバーで実装を読まない読者に届くため、WHAT/HOW/WHY を適切に書き、`@example`を必須とする
- **非公開 API の JSDoc は必須にしない**: ただし複雑な内部モジュールの設計 WHY/Why not はファイルレベル JSDoc が推奨置き場
- **計画相対概念の禁止**: 実装計画に由来する相対概念（Phase/Step 番号、「本 PR」「今回」「旧実装」「導入予定」）を JSDoc・テスト名・ドキュメントに書かない。現在の挙動と意図的な不在（Why not）として自己完結に書く。コードコメント・JSDoc・テスト名に issue/PR 番号も書かず、理由そのものを書く（例外は PR 本文とコミットメッセージ）
- **ドキュメントと実装の矛盾**: 実装が正としてドキュメントを直す

## 依存関係の追加

- バージョンは固定で追加する（`yarn add foo@1.2.3`）。`^`/`~`を付けない
- **追加したら`.github/renovate.json`の`packageRules`を確認する**。そのパッケージが既存の`groupName`グループに入るべきか、新しいグループを作るべきかを判断する
  - `config:recommended`は`group:monorepos`を含むため、**同一 monorepo から公開されるパッケージ群（`@vitest/*`、`@tiptap/*`、`playwright`系など）は設定なしで自動的に束ねられる**。手で書く必要はない
  - 手当てが必要なのは Renovate が推測できない**ベンダー横断の結合**:
    - 本体と型定義のペア（`debug`+`@types/debug`）。DefinitelyTyped は別リポジトリで公開されるため自動グループ化されない
    - peer dependency で結ばれた別ベンダーのパッケージ（`hono`+`zod`+`@hono/zod-validator`）
    - `resolutions`で固定しているパッケージとその利用側
    - 自前の`@d-zero/*`パッケージ群
  - グループ化の基準は「**片方だけバージョンが上がった状態でビルドと型チェックが通るか**」。通らないなら同じ`groupName`にまとめる
- グループ化を怠ると、Renovate が個別に PR を作り、片方だけマージされた中間状態で CI が赤になる。結果として**両方の PR がマージできなくなる**
- グルーピングの現状は`git branch -r --list 'origin/renovate/*'`で確認できる。`*-monorepo`サフィックスのブランチは`group:monorepos`による自動グループ

## 判断基準

- **変更・修正・レビュー指摘を採用するかは 2 つで決める**: 各パッケージが README と JSDoc で宣言した契約どおりに動き、利用側（`@d-zero/scaffold`から作った各プロジェクト）を壊さないこと、そして`@d-zero/create-frontend`が展開したプロジェクトが、展開した直後から`yarn install`・ビルド・lint を通ること。製品の振る舞いでない変更（tooling・docs・CI・skills）では「宣言した意図に対する正しさ」と「既存コードとの一貫性」。実装コスト、diff の大きさ、影響件数、「軽微」は基準ではなく、スキップ・先送り・質問の理由にならない
- **基準が決めることは聞かずにやる**。質問は、基準が決めないことと、リポジトリ外への書き込みのためにある（質問の種別は`impl`スキルが定める）。Claude は「持ち越す」「スキップする」「そのままにする」を自分で決めない。それらは質問に対するユーザーの回答としてだけ存在し、「あとで」「別 PR で」「意図的に変更しない」と書く応答・PR 本文・コミットは、その質問と回答を指せなければならない
- **レビュー指摘は直すか、証拠を添えてユーザーに出す**。「false positive」「元からあった」「意図どおり」はユーザーに対して主張することであって、Claude が 1 人で指摘を閉じる手段ではない

## セキュリティ

### 機密情報の取り扱い

- `.env`、`.env.*`等の機密ファイルを読み取り・編集・コミットしない（機密ファイルの判断は`.gitignore`を参考にすること）
- コミット前に`git diff --staged`で機密情報（API キー、トークン、パスワード、企業名、顧客情報）が含まれていないか確認する
- **サンプル値は予約済み慣例に従う**: ドメインは`example.com`/`*.example`/`*.test`等（RFC 2606/6761）、IP は TEST-NET。実在の無関係ドメイン、未取得の創作ドメイン、案件識別子、実データ・実コーパスの断片を成果物に残さない（詳細は`.claude/skills/git/SKILL.md`のサンプル値慣例チェック）
- 環境変数やシークレットをコード内にハードコードしない

### サプライチェーン保護

- **yarn dlx は完全禁止**: ローカルパッケージを使わずリモートから直接実行するため、サプライチェーン攻撃に脆弱
- **npx は原則使わない**: package.json の scripts で定義されたコマンドを`yarn <script>`で実行すること
- 新しい依存パッケージの追加は慎重に。既存の依存で解決できないか先に確認する
- `yarn add`する前にパッケージの信頼性（ダウンロード数、メンテナンス状況、既知の脆弱性）を確認する
- `yarn add`する場合はバージョンを固定する（例: `yarn add foo@1.2.3`）
- lockfile（yarn.lock）の手動編集は禁止

## スキル

タスクに応じて`.claude/skills/`配下のスキルを参照すること。

| スキル          | パス                                      | 用途                                                                                                                         |
| --------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Product Manager | `.claude/skills/product-manager/SKILL.md` | リポジトリ分析、ドキュメント生成・レビュー、PR レビュー                                                                      |
| QA Engineer     | `.claude/skills/qa-engineer/SKILL.md`     | コードレビュー、テスト品質チェック、カバレッジ改善                                                                           |
| Impl            | `.claude/skills/impl/SKILL.md`            | 合意済み計画の実装 → レビュー → コミット → PR 作成。`/impl scaffold の bug を片付けて`のように、Issue の番号や種類でも頼める |
| git             | `.claude/skills/git/SKILL.md`             | コミット作成ルール（粒度、メッセージ形式、コミット前チェック、破壊的変更の扱い）                                             |
| pr              | `.claude/skills/pr/SKILL.md`              | PR 作成（プリフライト、base 追従、本文の節構成、CI 監視、マージの検知）                                                      |
| merged          | `.claude/skills/merged/SKILL.md`          | マージ後の手順（外部作者への完了コメント、issue への報告）                                                                   |
| analyze-issue   | `.claude/skills/analyze-issue/SKILL.md`   | Issue の種別・重大度・領域・系列のラベルを決める（Issue の分類が話題になると、自動で読み込まれる）                           |
| create-issue    | `.claude/skills/create-issue/SKILL.md`    | 原因まで調べて Issue を起票する（持ち越しの引き継ぎ先）                                                                      |
| grill-me        | `.claude/skills/grill-me/SKILL.md`        | 計画・設計の合意形成（実装前の徹底質問）                                                                                     |
| npm publish     | `.claude/skills/npm-publish/SKILL.md`     | リリース（Release PR の確認、昇格の指示、公開の監視と検証、失敗時の復旧）                                                    |
| major-rotation  | `.claude/skills/major-rotation/SKILL.md`  | 系列の移行（次メジャーの開始・正式版化、旧系列の終了）                                                                       |

コミットは必ず`.claude/skills/git/SKILL.md`、PR 作成は`.claude/skills/pr/SKILL.md`、リリースは`.claude/skills/npm-publish/SKILL.md`の手順に従うこと。

`packages/@d-zero/scaffold/.claude/skills/`（`v6`ライン）は、展開先のプロジェクトへ配るテンプレートで、このリポジトリの作業には使わない。scaffold のファイルを触ると、Claude Code はそこのスキル（`git`、`grill-me`など）も一覧に出すが、このリポジトリのコミット・PR・計画の詰めには、ルートの`.claude/skills/`の同名のスキルを使うこと。
