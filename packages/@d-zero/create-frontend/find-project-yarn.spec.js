import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { findProjectYarn } from './find-project-yarn.js';

/** Yarn 1 が、起動したコマンドの PATH の先頭に足すフォルダーの名前 */
const YARN_CLASSIC_WRAPPER = 'yarn--1798204254367-0.02647483109722426';

describe('findProjectYarn', () => {
	let root;
	let dest;

	beforeEach(() => {
		root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'find-project-yarn-')));
		dest = path.join(root, 'project');
		fs.mkdirSync(dest);
		fs.writeFileSync(
			path.join(dest, 'package.json'),
			JSON.stringify({ packageManager: 'yarn@4.19.0' }),
		);
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		fs.rmSync(root, { recursive: true, force: true });
	});

	/**
	 * コマンドの代わりを作る。`--version`には決めた版を返し、それ以外は、呼ばれた内容を`log`に書く
	 * @param {string} binDir
	 * @param {string} name
	 * @param {string} version
	 */
	function addCommand(binDir, name, version) {
		fs.mkdirSync(path.join(root, binDir), { recursive: true });
		fs.writeFileSync(
			path.join(root, binDir, name),
			[
				'#!/bin/sh',
				'for last; do :; done',
				`[ "$last" = --version ] && echo ${version} && exit`,
				`echo "${binDir}/${name} $* ($(pwd))" >> "${root}/log"`,
			].join('\n'),
			{ mode: 0o755 },
		);
	}

	/**
	 * @param {...string} binDirs
	 */
	function usePath(...binDirs) {
		vi.stubEnv('PATH', binDirs.map((dir) => path.join(root, dir)).join(path.delimiter));
	}

	/**
	 * 見つけた Yarn で`install`を実行し、実際に呼ばれたコマンドを返す
	 */
	async function runInstall() {
		const yarn = await findProjectYarn(dest);
		await yarn(['install']);
		return fs.readFileSync(path.join(root, 'log'), 'utf8').trim();
	}

	test('PATHのyarnがプロジェクトの版なら、それを使う', async () => {
		addCommand('bin', 'yarn', '4.19.0');
		usePath('bin');

		expect(await runInstall()).toBe(`bin/yarn install (${dest})`);
	});

	test('起動元のYarn 1がPATHに足したyarnは使わない', async () => {
		addCommand(YARN_CLASSIC_WRAPPER, 'yarn', '1.22.22');
		addCommand('bin', 'yarn', '4.19.0');
		usePath(YARN_CLASSIC_WRAPPER, 'bin');

		expect(await runInstall()).toBe(`bin/yarn install (${dest})`);
	});

	test('PATHのyarnがYarn 1なら、Voltaにプロジェクトの版を選ばせる', async () => {
		addCommand('bin', 'yarn', '1.22.22');
		addCommand('bin', 'volta', '4.19.0');
		addCommand('bin', 'corepack', '4.19.0');
		usePath('bin');

		expect(await runInstall()).toBe(`bin/volta run yarn install (${dest})`);
	});

	test('Voltaがなければ、Corepackにプロジェクトの版を選ばせる', async () => {
		addCommand('bin', 'yarn', '1.22.22');
		addCommand('bin', 'corepack', '4.19.0');
		usePath('bin');

		expect(await runInstall()).toBe(`bin/corepack yarn install (${dest})`);
	});

	test('PATHのyarnがYarn 4でも、プロジェクトの版を動かせるなら、そちらを使う', async () => {
		addCommand('bin', 'yarn', '4.5.0');
		addCommand('bin', 'corepack', '4.19.0');
		usePath('bin');

		expect(await runInstall()).toBe(`bin/corepack yarn install (${dest})`);
	});

	test('プロジェクトの版を動かせなければ、メジャーバージョンが同じYarnを使う', async () => {
		addCommand('bin', 'yarn', '4.20.0');
		addCommand('bin', 'corepack', '1.22.22');
		usePath('bin');

		expect(await runInstall()).toBe(`bin/yarn install (${dest})`);
	});

	test('メジャーバージョンが同じYarnもなければ、nullを返す', async () => {
		addCommand('bin', 'yarn', '1.22.22');
		usePath('bin');

		expect(await findProjectYarn(dest)).toBeNull();
	});

	test('版を確かめている間にCtrl+Cを押したら、次の候補を試さずにエラーにする', async () => {
		addCommand('bin', 'yarn', '4.19.0');
		addCommand('bin', 'corepack', '4.19.0');
		fs.writeFileSync(path.join(root, 'bin', 'yarn'), '#!/bin/sh\nexec /bin/sleep 10\n');
		usePath('bin');
		const listeners = process.listenerCount('SIGINT');

		const result = findProjectYarn(dest);
		await vi.waitUntil(() => process.listenerCount('SIGINT') > listeners);
		process.emit('SIGINT');

		await expect(result).rejects.toThrow('interrupted');
		expect(process.listenerCount('SIGINT')).toBe(listeners);
	});

	test('見つけたYarnが失敗したら、エラーにする', async () => {
		addCommand('bin', 'yarn', '4.19.0');
		usePath('bin');
		const yarn = await findProjectYarn(dest);
		fs.writeFileSync(path.join(root, 'bin', 'yarn'), '#!/bin/sh\nexit 1\n');

		await expect(yarn(['install'])).rejects.toThrow('exited with code 1');
	});
});
