import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { execa } from 'execa';
import nodePlop from 'node-plop';
import { afterEach, describe, test, expect, beforeEach, vi } from 'vitest';

/**
 *
 * @param task
 */
function getName(task) {
	return createHash('sha256').update(`${task.suite.name}_${task.name}`).digest('hex');
}

/**
 * スナップショット比較のため、実行ごとに変わる一時ディレクトリのパスを正規化する
 * @param {string[]} lines
 * @param {string} dir
 */
function normalizePaths(lines, dir) {
	return lines.map((line) => line.replaceAll(dir, '<tmpDir>'));
}

beforeEach((ctx) => {
	ctx.tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'test-'));
});

describe('CLI', () => {
	/**
	 *
	 * @param dir
	 * @param type
	 */
	async function cliTest(dir, type) {
		const { stdout } = await execa(
			'npx',
			[
				'@d-zero/create-frontend',
				...(type ? ['--type', type] : []),
				'--dir',
				dir,
				'--no-install',
				'--silent',
			],
			{
				failed: true,
				env: {
					NODE_NO_WARNINGS: '1',
					NO_COLOR: '1',
					FORCE_COLOR: '0',
				},
			},
		);
		return stdout.split('\n').filter((line) => line.trim() !== '');
	}

	/**
	 * node-plop APIを使い、CLIを経由せずジェネレーターを直接実行する。
	 * 対話モードでのプロンプト回答をシミュレートしてアクション結果を検証する。
	 * @param dir
	 * @param type
	 */
	async function interactiveTest(dir, type) {
		const plopfilePath = path.resolve(import.meta.dirname, 'plopfile.js');
		const plop = await nodePlop(plopfilePath);
		const generator = plop.getGenerator('basic');

		const { changes, failures } = await generator.runActions({
			'__d-zero_project_type__': type,
			'__d-zero_scaffold_dest__': dir,
			'__d-zero_scaffold_yarn_install__': false,
		});

		if (failures.length > 0) {
			throw new Error(`Actions failed: ${JSON.stringify(failures)}`);
		}

		return changes.map((c) => {
			if (c.type === 'add') {
				return `✔  ++ ${c.path}`;
			}
			return `✔  ${c.type} ${c.path}`;
		});
	}

	test('npx', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await cliTest(dir);
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	test('npx --type basercms4', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await cliTest(dir, 'basercms4');
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	test('npx --type static', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await cliTest(dir, 'static');
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	test('interactive basercms4', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await interactiveTest(dir, 'basercms4');
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	test('npx --type basercms5', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await cliTest(dir, 'basercms5');
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	test('interactive basercms5', async ({ tmpDir, task }) => {
		const dir = path.join(tmpDir, getName(task));
		const actual = await interactiveTest(dir, 'basercms5');
		expect(normalizePaths(actual, dir)).toMatchSnapshot();
	});

	describe('kamado.config.jsonc', () => {
		test('basercms4: startPath が "__tmpl/" に設定されている', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms4');
			const content = fs.readFileSync(path.join(dir, 'kamado.config.jsonc'), 'utf8');
			expect(content).toContain('"startPath": "__tmpl/"');
		});

		test('basercms5: startPath が "__tmpl/" に設定されている', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms5');
			const content = fs.readFileSync(path.join(dir, 'kamado.config.jsonc'), 'utf8');
			expect(content).toContain('"startPath": "__tmpl/"');
		});

		test('basercms5: output が "htdocs/webroot" に設定されている', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms5');
			const content = fs.readFileSync(path.join(dir, 'kamado.config.jsonc'), 'utf8');
			expect(content).toContain('"output": "htdocs/webroot"');
		});

		test('static: startPath と webroot の指定がない', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const content = fs.readFileSync(path.join(dir, 'kamado.config.jsonc'), 'utf8');
			expect(content).not.toContain('startPath');
			expect(content).toContain('"output": "htdocs"');
		});
	});

	describe('meta.tsx', () => {
		const metaPath = path.join('__assets', '_libs', 'mixin', 'meta.tsx');
		const metaBasercmsPath = path.join('__assets', '_libs', 'mixin', 'meta-basercms.tsx');

		test('basercms4: meta-basercms を読み込む', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms4');
			const content = fs.readFileSync(path.join(dir, metaPath), 'utf8');
			expect(content).toContain("import MetaBasercms from './meta-basercms.tsx';");
			expect(content).toContain('<MetaBasercms />');
			expect(fs.existsSync(path.join(dir, metaBasercmsPath))).toBe(true);
		});

		test('static: meta-basercms を読み込まず、ファイルも展開しない', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const content = fs.readFileSync(path.join(dir, metaPath), 'utf8');
			expect(content).not.toContain('MetaBasercms');
			expect(fs.existsSync(path.join(dir, metaBasercmsPath))).toBe(false);
		});
	});

	describe('100_sub.tsx', () => {
		const subPath = path.join('__assets', 'htdocs', '__tmpl', '100_sub.tsx');

		test('basercms4: BurgerEditor v2 のブロックを読み込む', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms4');
			const content = fs.readFileSync(path.join(dir, subPath), 'utf8');
			expect(content).toContain("data['bge-blocks-v2']");
		});

		test('basercms5: BurgerEditor v2 のブロックを読み込む', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'basercms5');
			const content = fs.readFileSync(path.join(dir, subPath), 'utf8');
			expect(content).toContain("data['bge-blocks-v2']");
		});
	});

	describe('JSX の展開', () => {
		test('dangerouslySetInnerHTML の {{ }} が式として解釈されずに展開される', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const content = fs.readFileSync(
				path.join(dir, '__assets', '_libs', 'layouts', 'l-home.tsx'),
				'utf8',
			);
			expect(content).toContain('dangerouslySetInnerHTML={{ __html: content }}');
		});
	});

	describe('package.json', () => {
		test.for(['basercms4', 'basercms5'])(
			'%s: BurgerEditor の css/runtime が create-frontend の devDependencies（v3 系）と一致し、jquery/jquery-colorbox を含まない',
			async (type, { tmpDir, task }) => {
				const dir = path.join(tmpDir, getName(task));
				await interactiveTest(dir, type);
				const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
				const selfPkg = JSON.parse(
					fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8'),
				);
				for (const name of ['@burger-editor/css', '@burger-editor/runtime']) {
					expect(selfPkg.devDependencies[name]).toMatch(/^3\.\d+\.\d+$/);
					expect(pkg.dependencies[name]).toBe(selfPkg.devDependencies[name]);
				}
				expect(pkg.dependencies).not.toHaveProperty('jquery');
				expect(pkg.dependencies).not.toHaveProperty('jquery-colorbox');
				expect(pkg.devDependencies).not.toHaveProperty('@burger-editor/local');
			},
		);

		test('static: BurgerEditor の runtime を依存に追加しない', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
			expect(pkg.dependencies).not.toHaveProperty('@burger-editor/runtime');
		});

		test('static: skills:sync がプロジェクト配下の一時ディレクトリ(.tmp)を使用する', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
			expect(pkg.scripts['skills:sync']).toContain('TMPDIR=./.tmp');
		});
	});

	describe('BurgerEditor runtime', () => {
		test.for([
			['basercms4', 'htdocs/__tmpl/__burger_editor'],
			['basercms5', 'htdocs/webroot/__tmpl/__burger_editor'],
		])(
			'%s: script.ts で runtime を import し、__tmpl に bge_functions.min.js を置かない',
			async ([type, bgeDir], { tmpDir, task }) => {
				const dir = path.join(tmpDir, getName(task));
				await interactiveTest(dir, type);
				const script = fs.readFileSync(
					path.join(dir, '__assets/htdocs/js/script.ts'),
					'utf8',
				);
				expect(script.split('\n')[0]).toBe("import '@burger-editor/runtime';");
				expect(
					fs.existsSync(path.join(dir, bgeDir, 'js/bge_modules/bge_functions.min.js')),
				).toBe(false);
			},
		);

		test.for(['basercms4', 'basercms5'])(
			'%s: meta-basercms.tsx が bge_functions.min.js・colorbox・jQuery を読み込まない',
			async (type, { tmpDir, task }) => {
				const dir = path.join(tmpDir, getName(task));
				await interactiveTest(dir, type);
				const tsx = fs.readFileSync(
					path.join(dir, '__assets/_libs/mixin/meta-basercms.tsx'),
					'utf8',
				);
				expect(tsx).not.toContain('bge_functions.min.js');
				expect(tsx).not.toContain('colorbox');
				expect(tsx).not.toContain('jquery');
			},
		);

		test('static: script.ts で runtime を import しない', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const script = fs.readFileSync(
				path.join(dir, '__assets/htdocs/js/script.ts'),
				'utf8',
			);
			expect(script).not.toContain('@burger-editor/runtime');
		});
	});

	describe('flake.nix', () => {
		test('volta の node メジャーバージョンと同じ nixpkgs パッケージを参照している', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const scaffoldPkg = JSON.parse(
				fs.readFileSync(
					path.resolve(import.meta.dirname, '../scaffold/package.json'),
					'utf8',
				),
			);
			const nodeMajor = scaffoldPkg.volta.node.split('.')[0];
			const content = fs.readFileSync(path.join(dir, 'flake.nix'), 'utf8');
			expect(content).toContain(`pkgs.nodejs_${nodeMajor}`);
			expect(content).toContain('pkgs.yarn-berry_4');
		});

		test('プロジェクト内の他ファイルを参照しない自己完結した構成になっている', async ({
			tmpDir,
			task,
		}) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const content = fs.readFileSync(path.join(dir, 'flake.nix'), 'utf8');
			expect(content).not.toMatch(/import\s+\.{1,2}\//);
			expect(content).not.toMatch(/path:\.{1,2}\//);
		});

		test('flake.lock が同時に生成される', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			expect(fs.existsSync(path.join(dir, 'flake.lock'))).toBe(true);
		});
	});

	describe('.yarnrc.yml', () => {
		// 固定した版をプロジェクト側の年齢制限が拒否すると、作った直後の`yarn install`が失敗する
		test('固定した版を拒否しない年齢制限になっている', async ({ tmpDir, task }) => {
			const dir = path.join(tmpDir, getName(task));
			await interactiveTest(dir, 'static');
			const ageGate = /^npmMinimalAgeGate: .+$/m;
			const generated = fs.readFileSync(path.join(dir, '.yarnrc.yml'), 'utf8');
			const repository = fs.readFileSync(
				path.resolve(import.meta.dirname, '../../../.yarnrc.yml'),
				'utf8',
			);
			expect(generated.match(ageGate)?.[0]).toBe(repository.match(ageGate)?.[0]);
			expect(generated).toMatch(/^npmPreapprovedPackages:\n {2}- '@d-zero\/\*'$/m);
		});
	});
});

describe('依存関係のインストール', () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	/**
	 * PATH を`commands`だけにして、依存関係のインストールまで実行する
	 * @param {string} tmpDir
	 * @param {Record<string, string>} commands コマンドの名前と、`--version`に返す版
	 * @param {string} [workspaces] `yarn workspaces list --json`が出力する内容
	 */
	async function installTest(tmpDir, commands, workspaces = '{"location":"."}') {
		const dir = path.join(tmpDir, 'project');
		const binDir = path.join(tmpDir, 'bin');
		const log = path.join(tmpDir, 'log');
		fs.mkdirSync(binDir);
		fs.writeFileSync(log, '');
		for (const [name, version] of Object.entries(commands)) {
			fs.writeFileSync(
				path.join(binDir, name),
				[
					'#!/bin/sh',
					'for last; do :; done',
					`[ "$last" = -v ] && echo ${version} && exit`,
					`[ "$last" = --version ] && echo ${version} && exit`,
					`[ "$last" = --json ] && echo '${workspaces.replaceAll("'", String.raw`'\''`)}' && exit`,
					`echo "${name} $*" >> "${log}"`,
				].join('\n'),
				{ mode: 0o755 },
			);
		}
		vi.stubEnv('PATH', binDir);

		const plop = await nodePlop(path.resolve(import.meta.dirname, 'plopfile.js'));
		const { changes, failures } = await plop.getGenerator('basic').runActions({
			'__d-zero_project_type__': 'static',
			'__d-zero_scaffold_dest__': dir,
			'__d-zero_scaffold_yarn_install__': true,
		});
		expect(failures).toStrictEqual([]);

		return {
			results: Object.fromEntries(
				changes.map(({ type, path: result }) => [type, result]),
			),
			executed: fs.readFileSync(log, 'utf8').split('\n').filter(Boolean),
			lockfile: path.join(dir, 'yarn.lock'),
		};
	}

	test('起動元がYarn 1でも、プロジェクトの版のYarnで実行する', async ({ tmpDir }) => {
		const { results, executed } = await installTest(tmpDir, {
			node: 'v24.0.0',
			yarn: '1.22.22',
			corepack: '4.0.0',
		});

		expect(executed).toStrictEqual([
			'corepack yarn install --no-immutable',
			'corepack yarn skills:sync',
		]);
		expect(results).toMatchObject({
			'Install dependencies': 'success',
			'Install agent skills': 'success',
			Finalize: 'finalized',
		});
	});

	// 空の`yarn.lock`がないと、Yarn 4 は、上のフォルダーのプロジェクトの一部とみなしてインストールを断る
	test('別のプロジェクトの下に作るときは、空のyarn.lockを置いてからインストールする', async ({
		tmpDir,
	}) => {
		const { executed, lockfile } = await installTest(
			tmpDir,
			{ node: 'v24.0.0', yarn: '4.0.0' },
			"Usage Error: The nearest package directory (/parent/project) doesn't seem to be part of the project declared in /parent.",
		);

		expect(fs.readFileSync(lockfile, 'utf8')).toBe('');
		expect(executed).toStrictEqual(['yarn install --no-immutable', 'yarn skills:sync']);
	});

	test('別のプロジェクトの下でなければ、yarn.lockはYarnに作らせる', async ({
		tmpDir,
	}) => {
		const { lockfile } = await installTest(tmpDir, { node: 'v24.0.0', yarn: '4.0.0' });

		expect(fs.existsSync(lockfile)).toBe(false);
	});

	// 空の`yarn.lock`を置くと、エラーが出ないまま、上のフォルダーのモノレポから切り離される
	test('ワークスペースの一覧をほかの理由で取得できないときは、yarn.lockを置かない', async ({
		tmpDir,
	}) => {
		const { lockfile } = await installTest(
			tmpDir,
			{ node: 'v24.0.0', yarn: '4.0.0' },
			'Internal Error: Duplicate workspace name project: /parent/other conflicts with /parent/project',
		);

		expect(fs.existsSync(lockfile)).toBe(false);
	});

	test('プロジェクトの版のYarnを実行できなければ、インストールせずに最後まで作成する', async ({
		tmpDir,
	}) => {
		const { results, executed } = await installTest(tmpDir, {
			node: 'v24.0.0',
			yarn: '1.22.22',
		});

		expect(executed).toStrictEqual([]);
		expect(results).toMatchObject({
			'Install dependencies': expect.stringContaining('run `yarn install`'),
			'Install agent skills': 'skipped',
			Finalize: 'finalized',
		});
	});
});

describe('bin', () => {
	// Yarn 1 の`yarn create @d-zero/frontend`は、パッケージ名から作った`create-frontend`というコマンドだけを探す
	test('`yarn create`が探す名前のコマンドがある', () => {
		const pkg = JSON.parse(
			fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8'),
		);
		expect(pkg.bin['create-frontend']).toBe('./index.js');
	});
});
