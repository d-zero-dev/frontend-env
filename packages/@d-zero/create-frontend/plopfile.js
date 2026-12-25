import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { argv } from 'node:process';

import prettierConfig from '@d-zero/prettier-config/base';
import ignore from 'ignore';
import { generateCode, parseModule } from 'magicast';
import meow from 'meow';
import { minimatch } from 'minimatch';
import { format as prettierFormat } from 'prettier';

import { findProjectYarn } from './find-project-yarn.js';
import { t } from './locale.js';
import { readFileSafe } from './read-file-safe.js';
import { voltaInstallNode } from './volta-install-node.js';

/**
 * baserCMS タイプは BurgerEditor v3、static タイプ（scaffold 本体）は v4 を使い、両者は共存しない。
 * v3 系のバージョンは分岐点であるこのパッケージの devDependencies で管理し（Renovate の更新対象にするため）、
 * 生成時に dependencies へ書き写す。devDependencies なので利用者の環境にはインストールされない
 */
const BGE_BASERCMS_PACKAGES = ['@burger-editor/css', '@burger-editor/runtime'];
const selfPkg = JSON.parse(
	fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf8'),
);

const cli = meow(
	`
	Usage
	  $ yarn create @d-zero/frontend
	  or
	  $ npx @d-zero/create-frontend

	Options
	  --type, -t             Specify the type of project. Then, no interactive mode will be shown.
	  --dir,  -d             Specify the destination directory. Default is the current directory.
	  --ignore-document-root Ignore document root files in .gitignore. Use --no-ignore-document-root to track them. Default is true.
	  --install              Install dependencies with yarn after scaffolding.

	Examples
	  $ yarn create @d-zero/frontend
	  $ yarn create @d-zero/frontend --type cms --dir ./my-cms --install

	Note
	  Running the command without any options will start in interactive mode, allowing you to configure the project step-by-step.
`,
	{
		importMeta: import.meta,
		flags: {
			type: {
				type: 'string',
				shortFlag: 't',
				default: 'static',
			},
			dir: {
				type: 'string',
				shortFlag: 'd',
				default: '.',
			},
			install: {
				type: 'boolean',
				default: true,
			},
			ignoreDocumentRoot: {
				type: 'boolean',
				default: true,
			},
			debug: {
				type: 'boolean',
				default: false,
			},
		},
	},
);

/**
 * Recursively get all files in a directory
 * @param {string} dir - Directory to search
 * @param {string} rootDir - Root directory for relative paths
 * @returns {Promise<string[]>} Array of relative file paths
 */
async function getAllFiles(dir, rootDir) {
	const files = [];
	const entries = await fsp.readdir(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		const relativePath = path.relative(rootDir, fullPath);

		if (entry.isDirectory()) {
			const subFiles = await getAllFiles(fullPath, rootDir);
			files.push(...subFiles);
		} else {
			files.push(relativePath);
		}
	}

	return files;
}

/**
 * @param {import('plop').NodePlopAPI} plop
 */
export default async function (plop) {
	const scaffoldDir = path.normalize(
		path.dirname(import.meta.resolve('@d-zero/scaffold').replace('file:', '')),
	);

	const gitignoreOriginContent =
		readFileSafe(path.resolve(scaffoldDir, '.gitignore')) ?? '';
	const ignoreFiles = gitignoreOriginContent?.split('\n').filter(Boolean) ?? [];
	const hasArgs = argv.length > 2;
	const interactive = !hasArgs;

	const ig = ignore()
		// Ignore files in .gitignore
		.add(ignoreFiles)
		// Ignore test files
		.add([
			// Test directories
			'**/*.test/**/*',
			// Test Files
			'*.test.*',
		])
		// Ignore type-specific files (handled separately per type)
		.add(['__type/**/*']);

	const scaffoldFiles = ig.filter(await getAllFiles(scaffoldDir, scaffoldDir)).toSorted();

	const typeBaseDir = path.resolve(scaffoldDir, '__type');
	const typeFilesMap = {};
	if (fs.existsSync(typeBaseDir)) {
		for (const entry of fs.readdirSync(typeBaseDir, { withFileTypes: true })) {
			if (entry.isDirectory()) {
				const typeDir = path.resolve(typeBaseDir, entry.name);
				typeFilesMap[entry.name] = await getAllFiles(typeDir, typeDir);
			}
		}
	}

	plop.setActionType('Install dependencies', async (answers) => {
		const { dest, doInstall } = answerToConfig(answers);
		if (!doInstall) {
			return 'skipped';
		}
		return await installDependencies(dest);
	});

	plop.setActionType('Install agent skills', async (answers) => {
		const { dest, doInstall } = answerToConfig(answers);
		if (!doInstall) {
			return 'skipped';
		}
		return await installAgentSkills(dest);
	});

	plop.setActionType('Finalize', async (answers) => {
		const { dest, ignoreDocumentRoot } = answerToConfig(answers);
		rewriteDotGitignore(dest, gitignoreOriginContent, ignoreDocumentRoot);
		return 'finalized';
	});

	plop.setGenerator('basic', {
		description: 'Basic scaffolding',
		prompts: [
			{
				type: 'list',
				name: '__d-zero_project_type__',
				message: t`What's the type of project?`,
				choices: [
					{
						name: 'Static Site (with BurgerEditor Local App)',
						value: 'static',
					},
					{
						name: 'baserCMS v4 (with BurgerEditor v3)',
						value: 'basercms4',
					},
					{
						name: 'baserCMS v5 (with BurgerEditor v3)',
						value: 'basercms5',
					},
				],
				default: cli.flags.type,
				filter: (val) => val.toLowerCase(),
				when: interactive,
			},
			{
				type: 'input',
				name: '__d-zero_scaffold_dest__',
				message: t`Destination path`,
				default: cli.flags.dir,
				when: interactive,
			},
			{
				type: 'confirm',
				name: '__d-zero_scaffold_ignore_document_root__',
				message: t`Ignore document root files in gitignore?`,
				default: cli.flags.ignoreDocumentRoot,
				when: interactive,
			},
			{
				type: 'confirm',
				name: '__d-zero_scaffold_yarn_install__',
				message: t`Install dependencies with yarn?`,
				default: cli.flags.install,
				when: interactive,
			},
		],
		actions: function (answers) {
			const config = answerToConfig(answers);

			if (cli.flags.debug) {
				// eslint-disable-next-line no-console
				console.log(config);
			}

			const ignoredFiles = [];

			if (!config.type.startsWith('basercms')) {
				ignoredFiles.push('**/bge_style.css');
			}

			if (config.type === 'static') {
				ignoredFiles.push('**/__tmpl/**/*');
			} else {
				ignoredFiles.push('__assets/htdocs/index.pug', '__assets/htdocs/index.json');
			}

			const filteredFiles = scaffoldFiles.filter(
				(file) =>
					!ignoredFiles.some((pattern) => minimatch(file, pattern, { dot: true })),
			);

			return [
				...filteredFiles.map(
					/**
					 * @see https://plopjs.com/documentation/#add
					 * @type {import('plop').AddActionConfig}
					 */
					(originFile) => {
						const destFile =
							config.type === 'basercms5' && originFile.startsWith('htdocs/')
								? path.join('htdocs', 'webroot', originFile.slice('htdocs/'.length))
								: originFile;
						return {
							type: 'add',
							path: path.resolve(config.dest, destFile),
							templateFile: path.resolve(scaffoldDir, originFile),
							async transform(content) {
								const nameCandidate = path.basename(path.resolve(config.dest));

								switch (originFile) {
									case 'package.json': {
										const pkg = JSON.parse(content);
										pkg._createdBy = `${pkg.name}@${pkg.version}`;
										pkg.name = nameCandidate;
										pkg.private = true;
										delete pkg.version;
										delete pkg.description;
										delete pkg.repository;
										delete pkg.author;
										delete pkg.license;
										delete pkg.publishConfig;
										delete pkg.files;
										if (config.type.startsWith('basercms')) {
											delete pkg.scripts.bge;
											delete pkg.devDependencies['@burger-editor/local'];
											for (const name of BGE_BASERCMS_PACKAGES) {
												pkg.dependencies[name] = selfPkg.devDependencies[name];
											}
										}
										pkg.scripts.postinstall = 'husky';
										content = JSON.stringify(pkg, null, '\t');
										break;
									}
									case '__assets/_libs/data/blocks.js': {
										if (config.type === 'basercms4' || config.type === 'basercms5') {
											content = content.replace('bge-blocks.html', 'bge-blocks-v2.html');
										}
										break;
									}
									case '__assets/htdocs/js/script.ts': {
										if (config.type.startsWith('basercms')) {
											content = `import '@burger-editor/runtime';\n${content}`;
										}
										break;
									}
									case '__assets/_libs/mixin/meta.pug': {
										if (!config.type.startsWith('basercms')) {
											content = content.replace('\ninclude meta-basercms.pug', '');
										}
										break;
									}
									case 'kamado.config.ts': {
										if (config.type.startsWith('basercms')) {
											const mod = parseModule(content);
											mod.exports.default.devServer.startPath = '__tmpl/';
											content = generateCode(mod).code;
										}
										if (config.type === 'basercms5') {
											content = content.replace(
												"path.resolve(import.meta.dirname, 'htdocs')",
												"path.resolve(import.meta.dirname, 'htdocs', 'webroot')",
											);
										}
										break;
									}
								}

								const ext = path.extname(originFile);
								const parserMap = {
									'.ts': 'typescript',
									'.js': 'babel',
									'.mjs': 'babel',
									'.cjs': 'babel',
									'.json': 'json',
								};
								const parser = parserMap[ext];
								if (parser) {
									content = await prettierFormat(content, { ...prettierConfig, parser });
								}

								return content;
							},
						};
					},
				),
				...(typeFilesMap[config.type] ?? []).map((typeFile) => ({
					type: 'add',
					path: path.resolve(config.dest, typeFile),
					templateFile: path.resolve(scaffoldDir, '__type', config.type, typeFile),
				})),
				{
					type: 'Install dependencies',
				},
				{
					type: 'Install agent skills',
				},
				{
					type: 'Finalize',
				},
			];
		},
	});
}

/**
 *
 * @param answers
 */
function answerToConfig(answers) {
	const type = answers['__d-zero_project_type__'] ?? cli.flags.type;
	const dest = answers['__d-zero_scaffold_dest__'] ?? cli.flags.dir;
	const doInstall = answers['__d-zero_scaffold_yarn_install__'] ?? cli.flags.install;
	const ignoreDocumentRoot =
		answers['__d-zero_scaffold_ignore_document_root__'] ?? cli.flags.ignoreDocumentRoot;

	return { type, dest, doInstall, ignoreDocumentRoot };
}

/**
 * @param {string} dest
 * @returns {Promise<string>}
 */
async function installDependencies(dest) {
	await voltaInstallNode();
	const projectDir = path.resolve(process.cwd(), dest);
	const yarn = await findProjectYarn(projectDir);
	if (!yarn) {
		return 'skipped (the Yarn version of the project is not available; set up Volta or Corepack, then run `yarn install` and `yarn skills:sync` in the project)';
	}
	// Yarn 4 は、上のフォルダーに別のプロジェクトがあると、その一部でないフォルダーでのインストールを断る。
	// `yarn init`と同じように、空の`yarn.lock`を置いて、独立したプロジェクトにする。
	// ワークスペースの名前の重複など、ほかのエラーでは置かない。次の`yarn install`が、そのエラーを表示する
	const workspaces = await yarn(
		['workspaces', 'list', '--json'],
		['ignore', 'pipe', 'ignore'],
	);
	if (workspaces.includes("doesn't seem to be part of the project")) {
		fs.writeFileSync(path.join(projectDir, 'yarn.lock'), '');
	}
	// CI では、Yarn 4 が`yarn.lock`の作成を断る設定になる
	await yarn(['install', '--no-immutable']).catch(() => {
		throw new Error('Failed to install dependencies');
	});
	return 'success';
}

/**
 * D-ZERO 共通のエージェントスキルを .claude/skills/ に展開する。
 * 取得元は scaffold の package.json の scripts["skills:sync"] に定義されている
 * （skills CLI 本体は devDependencies としてインストール済み）
 * @param {string} dest
 * @returns {Promise<string>}
 */
async function installAgentSkills(dest) {
	try {
		const yarn = await findProjectYarn(path.resolve(process.cwd(), dest));
		if (!yarn) {
			// 後で実行するコマンドは、依存関係のインストールの結果に表示している
			return 'skipped';
		}
		await yarn(['skills:sync']);
		return 'success';
	} catch {
		// オフライン等で失敗しても生成自体は継続する（後から yarn skills:sync で導入できる）
		return 'skipped (failed to fetch skills; run `yarn skills:sync` later)';
	}
}

/**
 * @param {string} dest
 * @param {string} gitignoreOriginContent
 * @param {boolean} ignoreDocumentRoot
 */
function rewriteDotGitignore(dest, gitignoreOriginContent, ignoreDocumentRoot) {
	let gitignore = gitignoreOriginContent;

	if (!ignoreDocumentRoot) {
		const documentRootSection = gitignore.indexOf('\n# Document Root\n');
		if (documentRootSection !== -1) {
			gitignore = gitignore.slice(0, documentRootSection);
		}
	}

	return fs.writeFileSync(path.resolve(dest, '.gitignore'), gitignore);
}
