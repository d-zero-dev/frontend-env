import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { env } from 'node:process';

import { command, InterruptedError } from './command.js';

/**
 * `yarn`をそのまま実行できない環境がある。
 *
 * - Yarn 1 は、自分を実行する`yarn`のフォルダーを、起動したコマンドの PATH の先頭に足す
 * - Volta は、起動したときに選んだ版の`yarn`を、起動したコマンドの PATH に入れる
 *
 * どちらも、展開したプロジェクトのフォルダーで`yarn`を実行しても、起動元の版が動く。
 * `volta run`と`corepack yarn`は、実行したフォルダーの`package.json`から版を選び直す
 */
const CANDIDATES = [['yarn'], ['volta', 'run', 'yarn'], ['corepack', 'yarn']];

const YARN_CLASSIC_WRAPPER = /^yarn--\d+-[\d.]+$/;

/**
 * 展開したプロジェクトの Yarn を実行する方法を探す。
 *
 * プロジェクトの`packageManager`と同じ版を優先し、なければメジャーバージョンが同じものを使う。
 * メジャーバージョンが違う Yarn は使わない。Yarn 1 は、`packageManager`を見てインストールを断るか、
 * プロジェクトの`.yarnrc.yml`（公開直後の版を避ける設定など）が効かないまま`yarn.lock`を作る。
 * その`yarn.lock`では、次に Yarn 4 で`yarn install`を実行したときに失敗することがある
 * @param {string} dest 展開したプロジェクトのフォルダー
 * @returns {Promise<((args: string[], stdio?: import('node:child_process').StdioOptions) => Promise<string>) | null>} 引数を渡して Yarn を実行する関数。プロジェクトの Yarn を実行できない環境では`null`
 */
export async function findProjectYarn(dest) {
	const pkg = JSON.parse(await readFile(path.join(dest, 'package.json'), 'utf8'));
	const [, projectVersion, projectMajor] = pkg.packageManager.match(
		/^yarn@((\d+)\.\d+\.\d+)/,
	);
	const options = {
		cwd: dest,
		env: {
			...env,
			PATH: env.PATH.split(path.delimiter)
				.filter((dir) => !YARN_CLASSIC_WRAPPER.test(path.basename(dir)))
				.join(path.delimiter),
		},
	};
	let sameMajorYarn = null;

	for (const [name, ...prefix] of CANDIDATES) {
		const yarn = (args, stdio = 'inherit') =>
			command(name, [...prefix, ...args], { ...options, stdio });

		const version = await yarn(['--version'], ['ignore', 'pipe', 'ignore']).catch(
			(error) => {
				if (error instanceof InterruptedError) {
					throw error;
				}
				return '';
			},
		);

		if (version === projectVersion) {
			return yarn;
		}

		if (version.split('.')[0] === projectMajor) {
			sameMajorYarn ??= yarn;
		}
	}

	return sameMajorYarn;
}
