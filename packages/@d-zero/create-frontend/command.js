import { spawn } from 'node:child_process';

/** 実行中に Ctrl+C で止められたことを表す。ほかの失敗と違い、続きの処理に進まない */
export class InterruptedError extends Error {}

/**
 * コマンドを実行する。
 *
 * 標準出力をパイプすると（`stdio`の既定）、終了コードに関係なく、出力した内容を返す。
 * パイプしないときは、終了コードが 0 でなければエラーにする
 * @param {string} commandName
 * @param {string[]} args
 * @param {import("node:child_process").SpawnOptions} options
 * @returns {Promise<string>}
 */
export async function command(commandName, args, options) {
	return new Promise((resolve, reject) => {
		const child = spawn(commandName, args, options);
		const commandLine = `${commandName} ${args.join(' ')}`;
		let output = '';
		let interrupted = false;

		const interrupt = () => {
			interrupted = true;
			child.kill('SIGINT');
		};

		process.on('SIGINT', interrupt);

		child.stdout?.on('data', (data) => {
			output += data.toString();
		});

		child.on('error', (error) => {
			process.off('SIGINT', interrupt);
			reject(error);
		});

		child.on('close', (code) => {
			process.off('SIGINT', interrupt);

			if (interrupted) {
				reject(new InterruptedError(`Command "${commandLine}" was interrupted`));
				return;
			}

			if (!child.stdout && code !== 0) {
				reject(new Error(`Command "${commandLine}" exited with code ${code}`));
				return;
			}

			resolve(output.trim());
		});
	});
}
