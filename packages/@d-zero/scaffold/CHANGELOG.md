# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.0.0-alpha.3](https://github.com/d-zero-dev/frontend-env/compare/v6.0.0-alpha.2...v6.0.0-alpha.3) (2027-01-02)

### Bug Fixes

* **deps:** update dependency @burger-editor/css to v4.0.0-alpha.82 ([dd607a3](https://github.com/d-zero-dev/frontend-env/commit/dd607a316bef3e98b22b898f7aa7d1f9e4f8e781))
* **deps:** update dependency oxfmt to v0.85.0 ([4ee98a8](https://github.com/d-zero-dev/frontend-env/commit/4ee98a8329d5ff30ba1c5a8ebc46150d9c9f2ee3))


# [6.0.0-alpha.2](https://github.com/d-zero-dev/frontend-env/compare/v6.0.0-alpha.1...v6.0.0-alpha.2) (2026-12-25)

- feat(scaffold)!: use Node.js 26 in new projects ([5d2ea46](https://github.com/d-zero-dev/frontend-env/commit/5d2ea46c2791607dcfba837b572d5ff5f2c210a5))

### Bug Fixes

- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.80 ([469d93f](https://github.com/d-zero-dev/frontend-env/commit/469d93f29f6c36415e9ab1190dac1b70bd31216c))
- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.81 ([36e7f1b](https://github.com/d-zero-dev/frontend-env/commit/36e7f1b7b5a2a2c6bfd9cee78371bd960921bf40))
- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.81 ([1c09135](https://github.com/d-zero-dev/frontend-env/commit/1c091357f5fb8d9f6c43794c198dbb8e71fe9a38))
- **deps:** update dependency @d-zero/prettier-config to v5.1.4 ([806bab7](https://github.com/d-zero-dev/frontend-env/commit/806bab75d673c21e83a38b23f8578dcdd34b8c8d))
- **deps:** update dependency invokers-polyfill to v1.0.5 ([5e61534](https://github.com/d-zero-dev/frontend-env/commit/5e61534d74ba385a6bd1b49b1aee2ebfb7acdd8f))
- **deps:** update dependency kiso.css to v1.2.5 ([3036d3d](https://github.com/d-zero-dev/frontend-env/commit/3036d3d0ec425057b04652545835fe4724e70d28))
- **deps:** update dependency oxfmt to v0.82.0 ([9b02af5](https://github.com/d-zero-dev/frontend-env/commit/9b02af575551bbbc4f588829efc716b0ecaf15cd))
- **deps:** update dependency oxfmt to v0.83.0 ([31ae900](https://github.com/d-zero-dev/frontend-env/commit/31ae90014df83a2010555f9ca22b31fdf85cf4ff))
- **deps:** update dependency oxfmt to v0.84.0 ([7030474](https://github.com/d-zero-dev/frontend-env/commit/70304741871b35c81705350e241e119214c35a45))
- **deps:** update the d-zero linter configs to v5.1.5 ([9f8ff1d](https://github.com/d-zero-dev/frontend-env/commit/9f8ff1d1821e32d2ef33645ea32813ae9744ab8b))
- **deps:** update the d-zero linter configs to v6.0.0-alpha.6 ([4260c51](https://github.com/d-zero-dev/frontend-env/commit/4260c51475a9382fe70bee26ef2226c610a701eb))
- **scaffold:** align c-page-sub class names between layout and styles ([55fee9e](https://github.com/d-zero-dev/frontend-env/commit/55fee9efb8837bfdf24980be53b0e35758e2ccfc)), closes [#899](https://github.com/d-zero-dev/frontend-env/issues/899)
- **scaffold:** let a new project install the versions it pins ([4812012](https://github.com/d-zero-dev/frontend-env/commit/4812012c1867f0d15c9a083249fe87f2b7d4ce6c))
- **scaffold:** let markuplint read TSX files in a TypeScript 7 project ([b889b0b](https://github.com/d-zero-dev/frontend-env/commit/b889b0bdb213de30cb96636b0add00882a250af9))
- **scaffold:** remove general/all.css that fails stylelint ([8d916ed](https://github.com/d-zero-dev/frontend-env/commit/8d916edf318b0aa517ab494571719d44a4a5b423))
- **scaffold:** split lint:format glob so it does not scan every root folder ([d5e3a6c](https://github.com/d-zero-dev/frontend-env/commit/d5e3a6cabcba7511c52e1e8313cedbbcdcacda3f))
- **scaffold:** unify page side padding to 2rem ([2afadda](https://github.com/d-zero-dev/frontend-env/commit/2afadda1160e4d72149ac95c1e3fd29e931ac660))

### Features

- **scaffold:** drop bundled BurgerEditor runtime and jQuery from baserCMS templates ([459f49a](https://github.com/d-zero-dev/frontend-env/commit/459f49ac6c956f215abd1a130a6221bd3d45c80d))

### BREAKING CHANGES

- a new project pins Node.js 26 instead of 24, in both Volta and flake.nix. Every
  [@d-zero](https://github.com/d-zero) linter config of v6 requires Node.js 26 or later.

# [6.0.0-alpha.1](https://github.com/d-zero-dev/frontend-env/compare/v5.4.2...v6.0.0-alpha.1) (2026-12-03)

- feat(scaffold)!: move the scaffold from Pug to TSX on kamado v3 ([78390d1](https://github.com/d-zero-dev/frontend-env/commit/78390d1d153b101dba3640a78827856f46ddf432))

### Bug Fixes

- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.80 ([5703157](https://github.com/d-zero-dev/frontend-env/commit/5703157c1199094a131fff9e4df9f720ef6fbbaf))
- **deps:** update dependency invokers-polyfill to v1.0.5 ([6b64138](https://github.com/d-zero-dev/frontend-env/commit/6b64138194003089aba611d06199f7ebfd37fddb))
- **deps:** update dependency kiso.css to v1.2.5 ([03c499f](https://github.com/d-zero-dev/frontend-env/commit/03c499f8f132c954f4cbc30efd471dacf63c5bf9))
- **deps:** update dependency oxfmt to v0.80.0 ([5a09a36](https://github.com/d-zero-dev/frontend-env/commit/5a09a3654edd9670e1d1dce040a0fc19b71e9c11))
- **scaffold:** build the title and breadcrumbs from the base path of the site ([f45b9b2](https://github.com/d-zero-dev/frontend-env/commit/f45b9b2faf1c957a56b3e4c153ee9359725e2dc4))
- **scaffold:** keep tags and comments out of the links diff-pages reports ([68f4f0d](https://github.com/d-zero-dev/frontend-env/commit/68f4f0d251e3ae538af699a3d92f82e457b18347))
- **scaffold:** match the kamado prop types to what kamado passes ([5bb26f9](https://github.com/d-zero-dev/frontend-env/commit/5bb26f9a96935479ad4a025118b0a1665afcec67))
- **scaffold:** resolve links in diff-pages and correct the kamado guides ([32a6867](https://github.com/d-zero-dev/frontend-env/commit/32a686754484a39bb93e9f0562a9b5a99e0bc219))

### Features

- **scaffold:** document the kamado site layout and add a skill to organize pages ([6622206](https://github.com/d-zero-dev/frontend-env/commit/662220628ffe9eaccc178ff2b79afea4bd6a04dd))

### BREAKING CHANGES

- the scaffold is built with kamado v3, and its pages, layouts and
  components are TSX instead of Pug. kamado.config.ts becomes kamado.config.jsonc, and
  ESLint, Prettier, pug-lint and PostCSS are replaced by oxlint, oxfmt and markuplint
  with the JSX parser.

  - Convert the Pug files with kamado's pug-to-tsx script and type their props in
    __assets/_libs/types/kamado.ts instead of keeping the generated any types
  - Read the BurgerEditor blocks from the data directory (data['bge-blocks']) and drop
    blocks.js, because kamado v3 no longer loads JavaScript data files
  - Write the baserCMS-only elements with html(), because the marker attribute cannot
    be a JSX attribute
  - Remove the image preload links that React 19 adds to the head with html.rules
  - Use @d-zero/*-config 6.0.0-alpha.3, [@burger-editor](https://github.com/burger-editor) 4.0.0-alpha.77 and kamado
    3.0.0-alpha.4
  - Generate the projects with oxfmt in create-frontend, and escape the {{ of JSX
    before plop renders the templates with Handlebars
  - Edit kamado.config.jsonc, meta.tsx and 100_sub.tsx by string replacement for the
    baserCMS types, and fail when the text to replace is gone
  - Update the create-frontend snapshots and add tests for the generated files

  Behavior change: the built HTML keeps the same elements, text and attributes. The
  whitespace between inline elements, the order of head elements, and the title of
  pages without a title (the directory name before, now the page's own title) differ.

## [5.5.4](https://github.com/d-zero-dev/frontend-env/compare/v5.5.3...v5.5.4) (2026-12-25)

**Note:** Version bump only for package @d-zero/scaffold

## [5.5.3](https://github.com/d-zero-dev/frontend-env/compare/v5.5.2...v5.5.3) (2026-12-25)

**Note:** Version bump only for package @d-zero/scaffold

## [5.5.2](https://github.com/d-zero-dev/frontend-env/compare/v5.5.1...v5.5.2) (2026-12-24)

### Bug Fixes

- **scaffold:** let a new project install the versions it pins ([4812012](https://github.com/d-zero-dev/frontend-env/commit/4812012c1867f0d15c9a083249fe87f2b7d4ce6c))
- **scaffold:** split lint:format glob so it does not scan every root folder ([d5e3a6c](https://github.com/d-zero-dev/frontend-env/commit/d5e3a6cabcba7511c52e1e8313cedbbcdcacda3f))

## [5.5.1](https://github.com/d-zero-dev/frontend-env/compare/v5.5.0...v5.5.1) (2026-12-24)

### Bug Fixes

- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.80 ([469d93f](https://github.com/d-zero-dev/frontend-env/commit/469d93f29f6c36415e9ab1190dac1b70bd31216c))
- **deps:** update dependency @burger-editor/css to v4.0.0-alpha.81 ([1c09135](https://github.com/d-zero-dev/frontend-env/commit/1c091357f5fb8d9f6c43794c198dbb8e71fe9a38))
- **deps:** update dependency @d-zero/prettier-config to v5.1.4 ([806bab7](https://github.com/d-zero-dev/frontend-env/commit/806bab75d673c21e83a38b23f8578dcdd34b8c8d))
- **deps:** update dependency invokers-polyfill to v1.0.5 ([5e61534](https://github.com/d-zero-dev/frontend-env/commit/5e61534d74ba385a6bd1b49b1aee2ebfb7acdd8f))
- **deps:** update dependency kiso.css to v1.2.5 ([3036d3d](https://github.com/d-zero-dev/frontend-env/commit/3036d3d0ec425057b04652545835fe4724e70d28))
- **deps:** update the d-zero linter configs to v5.1.5 ([9f8ff1d](https://github.com/d-zero-dev/frontend-env/commit/9f8ff1d1821e32d2ef33645ea32813ae9744ab8b))

# [5.5.0](https://github.com/d-zero-dev/frontend-env/compare/v5.4.2...v5.5.0) (2026-12-03)

### Bug Fixes

- **scaffold:** align c-page-sub class names between layout and styles ([55fee9e](https://github.com/d-zero-dev/frontend-env/commit/55fee9efb8837bfdf24980be53b0e35758e2ccfc)), closes [#899](https://github.com/d-zero-dev/frontend-env/issues/899)
- **scaffold:** remove general/all.css that fails stylelint ([8d916ed](https://github.com/d-zero-dev/frontend-env/commit/8d916edf318b0aa517ab494571719d44a4a5b423))
- **scaffold:** unify page side padding to 2rem ([2afadda](https://github.com/d-zero-dev/frontend-env/commit/2afadda1160e4d72149ac95c1e3fd29e931ac660))

### Features

- **scaffold:** drop bundled BurgerEditor runtime and jQuery from baserCMS templates ([459f49a](https://github.com/d-zero-dev/frontend-env/commit/459f49ac6c956f215abd1a130a6221bd3d45c80d))

## [5.4.2](https://github.com/d-zero-dev/frontend-env/compare/v5.4.1...v5.4.2) (2026-11-09)

### Bug Fixes

- **scaffold:** stop generating .htaccess files for basercms5 type ([6a3ad49](https://github.com/d-zero-dev/frontend-env/commit/6a3ad49c1eb0eedfc746a0d312f5c62de4531ccd)), closes [#894](https://github.com/d-zero-dev/frontend-env/issues/894)

## [5.4.1](https://github.com/d-zero-dev/frontend-env/compare/v5.4.0...v5.4.1) (2026-10-07)

**Note:** Version bump only for package @d-zero/scaffold

# [5.4.0](https://github.com/d-zero-dev/frontend-env/compare/v5.3.0...v5.4.0) (2026-09-08)

### Bug Fixes

- **scaffold:** ignore .claude/settings.local.json ([d78940c](https://github.com/d-zero-dev/frontend-env/commit/d78940cfe613274ba5134a80e99b426505139735)), closes [#1055](https://github.com/d-zero-dev/frontend-env/issues/1055)
- **scaffold:** sandbox skills:sync tmp dir under project root ([8bf9f4f](https://github.com/d-zero-dev/frontend-env/commit/8bf9f4fdf2e3c0d6e8658c1260c03ad92a2a9ac6)), closes [#1054](https://github.com/d-zero-dev/frontend-env/issues/1054)

### Features

- **scaffold:** add flake.nix and flake.lock for nix-based toolchain ([4553a74](https://github.com/d-zero-dev/frontend-env/commit/4553a7455f403f7eb87dac5f7ce43ce5177650af))

# [5.3.0](https://github.com/d-zero-dev/frontend-env/compare/v5.2.0...v5.3.0) (2026-08-24)

### Features

- **scaffold:** distribute agent skills and make AGENTS.md the canonical agent instructions ([e93906a](https://github.com/d-zero-dev/frontend-env/commit/e93906a454ad2d202cf3c64b02e85bd0647c71bc))

# [5.2.0](https://github.com/d-zero-dev/frontend-env/compare/v5.1.1-alpha.1...v5.2.0) (2026-08-12)

### Bug Fixes

- **scaffold:** restore .c-page-sub__content-main style in c-page-sub.css ([f725fa5](https://github.com/d-zero-dev/frontend-env/commit/f725fa5d24d3ed662d017c0ad972ba723d2b8269))

### Features

- **scaffold:** add __type directory for type-specific static files ([c45db5c](https://github.com/d-zero-dev/frontend-env/commit/c45db5ce2e2972700a9f16f7bace20365ac63179))
- **scaffold:** add .htaccess content for basercms5 type ([adc4ff9](https://github.com/d-zero-dev/frontend-env/commit/adc4ff991fe3c3aa0c053e77156ee7512b81558c))
- **scaffold:** add grill-me command to scaffold template ([8561e5e](https://github.com/d-zero-dev/frontend-env/commit/8561e5e227c11811d4066081fb9bc1bfef8c5c49))

## [5.1.1-alpha.1](https://github.com/d-zero-dev/frontend-env/compare/v5.1.1-alpha.0...v5.1.1-alpha.1) (2026-04-10)

### Bug Fixes

- **scaffold:** remove husky postinstall script ([eca511b](https://github.com/d-zero-dev/frontend-env/commit/eca511b990c843adf19c7496668e6823b3f13291))
- **scaffold:** replace postinstall with prepare for husky ([e81b36d](https://github.com/d-zero-dev/frontend-env/commit/e81b36dce310c6a91ea010fe4a5d24cd40274a26))

## [5.1.1-alpha.0](https://github.com/d-zero-dev/frontend-env/compare/v5.1.0...v5.1.1-alpha.0) (2026-04-09)

**Note:** Version bump only for package @d-zero/scaffold

# [5.1.0](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0...v5.1.0) (2026-04-08)

### Bug Fixes

- **repo:** disable postinstall scripts for third-party packages ([1fa4660](https://github.com/d-zero-dev/frontend-env/commit/1fa46609d04aa4811d7718a454e9c37ceb63c590))
- **scaffold:** add defaultSemverRangePrefix to .yarnrc.yml ([14b75c3](https://github.com/d-zero-dev/frontend-env/commit/14b75c3f17da62584efba47865ae6436bf9c4faa))
- **scaffold:** replace prepare with postinstall for husky setup ([8ee55e0](https://github.com/d-zero-dev/frontend-env/commit/8ee55e03ba0858157891ba298be2ce842dd9772a))
- **scaffold:** update deprecated permission pattern syntax and add emulate tool ([c73e280](https://github.com/d-zero-dev/frontend-env/commit/c73e2808be5bece35793cf5135c33d5aa61e1902))
- use url constant in meta.pug ([3b3bc48](https://github.com/d-zero-dev/frontend-env/commit/3b3bc489f8c865df01d8289ab73ee08e476f557e))

### Features

- **scaffold:** add 7-day cooldown period for npm package releases ([81e20f4](https://github.com/d-zero-dev/frontend-env/commit/81e20f45534a60451fdaf2a3e28f3cb0bcc73942))
- **scaffold:** replace redirect in index.pug with top page template ([9237385](https://github.com/d-zero-dev/frontend-env/commit/92373859f990922f7ad13d50afa57736f3dde0e7))

# [5.0.0](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.19...v5.0.0) (2026-01-05)

### Bug Fixes

- **scaffold:** change 'dev' script to use 'kamado server' instead of 'kamado dev' ([f64b633](https://github.com/d-zero-dev/frontend-env/commit/f64b633de7543a59c552167a43a312cd1cb5c3e8))

# [5.0.0-beta.19](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.18...v5.0.0-beta.19) (2025-12-22)

### Features

- **scaffold:** upgrade kamado to v1.0.0-alpha.1 and update config ([14186ad](https://github.com/d-zero-dev/frontend-env/commit/14186ad6fe3842950a31e005dc65649f5e09fae6))

# [5.0.0-beta.18](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.17...v5.0.0-beta.18) (2025-11-25)

### Bug Fixes

- **scaffold:** correct typo in script name from 'cleaer' to 'clear' ([1ad45c8](https://github.com/d-zero-dev/frontend-env/commit/1ad45c8b7bb43ca665b5fd03c3e414917778dfb9))

# [5.0.0-beta.17](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.16...v5.0.0-beta.17) (2025-10-23)

### Bug Fixes

- **scaffold:** load jQuery before baserCMS editor scripts ([2d6130c](https://github.com/d-zero-dev/frontend-env/commit/2d6130c76393893950472d76d62bbaed2ed49890))

# [5.0.0-beta.16](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.15...v5.0.0-beta.16) (2025-10-23)

### Features

- **builder:** add parserOptions.pugOptions configuration ([803044c](https://github.com/d-zero-dev/frontend-env/commit/803044c4d3ea2e53dbf3cb30c61d4a46df847831))
- **scaffold:** add build scripts with cache clearing option ([6adb2be](https://github.com/d-zero-dev/frontend-env/commit/6adb2be332bf2d09b6afe1c450f7aec7c5129fc3))

# [5.0.0-beta.15](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.14...v5.0.0-beta.15) (2025-10-20)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.14](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.13...v5.0.0-beta.14) (2025-10-20)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.13](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.12...v5.0.0-beta.13) (2025-10-20)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.12](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.11...v5.0.0-beta.12) (2025-10-20)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.11](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.10...v5.0.0-beta.11) (2025-10-20)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.10](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.9...v5.0.0-beta.10) (2025-10-20)

### Bug Fixes

- update prettier glob patterns for rc files ([80231cb](https://github.com/d-zero-dev/frontend-env/commit/80231cb5af39cbcbd8c5d4c5d08bb3e5ac80a350))

### Features

- **create-frontend:** add library copying functionality for baserCMS projects ([8e73300](https://github.com/d-zero-dev/frontend-env/commit/8e73300a730aa7dcdcc2f19bb57b99eb5f4d561c))
- **create-frontend:** update project type options and remove unused blocks.html ([b003628](https://github.com/d-zero-dev/frontend-env/commit/b00362847c11493ab14f8c87c01f9577563f2e07))
- **scaffold:** add baserCMS-specific meta template and conditional inclusion ([885fe35](https://github.com/d-zero-dev/frontend-env/commit/885fe352ecb692cd1ccf3ca4ee1d82749193a60d))

# [5.0.0-beta.9](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.8...v5.0.0-beta.9) (2025-10-05)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.8](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.7...v5.0.0-beta.8) (2025-10-05)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.7](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.6...v5.0.0-beta.7) (2025-10-03)

### Features

- **builder:** add --clear-cache option to CLI ([a09aa0b](https://github.com/d-zero-dev/frontend-env/commit/a09aa0b304a7c693a2b856314a39ffa25f35141e))

# [5.0.0-beta.6](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.5...v5.0.0-beta.6) (2025-10-03)

### Bug Fixes

- **scaffold:** filter empty strings in breadcrumb depth calculation ([02d5ffc](https://github.com/d-zero-dev/frontend-env/commit/02d5ffc7935b055d22fbb9dbf0cf2ee7767fc60a))

# [5.0.0-beta.5](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.4...v5.0.0-beta.5) (2025-09-17)

### Bug Fixes

- **scaffold:** add dotenv ([f9e09fb](https://github.com/d-zero-dev/frontend-env/commit/f9e09fbc1e32f99dd0529b5fba40cc8c205471cb))
- **scaffold:** remove unnecessary async keyword from breadcrumbs function ([2e1e11f](https://github.com/d-zero-dev/frontend-env/commit/2e1e11f29face454705de7b359ab1bc598c549cf))
- **scaffold:** use rel="icon" for favicon ([af6c9e8](https://github.com/d-zero-dev/frontend-env/commit/af6c9e83c2bd2b454bf54745de0b8275063450d5))

### Features

- **scaffold:** add dynamic breadcrumb generation ([4816002](https://github.com/d-zero-dev/frontend-env/commit/4816002823cb0698cac60858db26bffe081ab8e0))
- **scaffold:** add dynamic title generation using breadcrumbs ([39fd107](https://github.com/d-zero-dev/frontend-env/commit/39fd1076cd7d722bb97942751bc6f65826f93c1a))
- **scaffold:** update c-title-page component ([77d8bbe](https://github.com/d-zero-dev/frontend-env/commit/77d8bbe534392b1ae2bd82ea0e0da02287f32ff0))
- **scaffold:** update layout and template files ([6f95978](https://github.com/d-zero-dev/frontend-env/commit/6f9597865bf66e9d8f336a4e5e9db0462953116b))
- **scaffold:** update meta mixin, sample page and package config ([f97f141](https://github.com/d-zero-dev/frontend-env/commit/f97f1416ddd2053cdfab38823fe66adfdf3ef5f9))
- **scaffold:** update template data with Japanese titles ([7c60679](https://github.com/d-zero-dev/frontend-env/commit/7c606797db4a94b527de69b3ec79980fed275f61))

# [5.0.0-beta.4](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.3...v5.0.0-beta.4) (2025-08-14)

### Bug Fixes

- **scaffold:** update burger-editor config and sample file format ([e45030d](https://github.com/d-zero-dev/frontend-env/commit/e45030d19b8adbc63ad4aef4d8abb42dcf84aff1))
- **scaffold:** update CSS to use logical properties and fix formatting ([d2339db](https://github.com/d-zero-dev/frontend-env/commit/d2339db25cd4f227a1476af4b533b69d39c0ccb3))

### Features

- **scaffold:** add 11ty layout files ([fafeb55](https://github.com/d-zero-dev/frontend-env/commit/fafeb557c47d372a3037c94d5d093873ad47b84a))
- **scaffold:** add sample page for static file production ([f2cacbd](https://github.com/d-zero-dev/frontend-env/commit/f2cacbdf90c237aa7dc80e7bae2a8b80c8732088))
- **scaffold:** enable prettier by default in eleventy config ([ba539bd](https://github.com/d-zero-dev/frontend-env/commit/ba539bd0228fc86a0e126bd48cd04df41da91f3d))
- **scaffold:** integrate lint check into build process ([9c99c22](https://github.com/d-zero-dev/frontend-env/commit/9c99c22eeb986ed07a774e82467c82e1403da1fe))
- **scaffold:** update burger-editor dependencies to 4.0.0-alpha.14 ([3bec3a5](https://github.com/d-zero-dev/frontend-env/commit/3bec3a594af622aff826cd3c9ef29704ad95306b))

# [5.0.0-beta.3](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.2...v5.0.0-beta.3) (2025-07-11)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-beta.2](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.1...v5.0.0-beta.2) (2025-07-11)

### Features

- **scaffold:** introduce @burger-editor/local for local development ([1524937](https://github.com/d-zero-dev/frontend-env/commit/15249370d68aeeb9c5b20d7c29dd4c8dfc0d000e))

# [5.0.0-beta.1](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.0...v5.0.0-beta.1) (2025-07-01)

### Features

- **scaffold:** add CSS layer structure and burger-editor integration ([89b4fa6](https://github.com/d-zero-dev/frontend-env/commit/89b4fa63209e43a130d592f729962b1a4a2876ca))

# [5.0.0-beta.0](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.46...v5.0.0-beta.0) (2025-06-20)

### Bug Fixes

- **scaffold:** remove independent yarn.lock for workspace consistency ([3099cf7](https://github.com/d-zero-dev/frontend-env/commit/3099cf71c16b2828a092c2e32ba15f0479a1ad66))
- **scaffold:** replace SCSS comments with CSS comments in component styles ([ff1345f](https://github.com/d-zero-dev/frontend-env/commit/ff1345fb0fd219c00ca956e4dc7f00705d03c95f))

### Features

- **scaffold:** add `print` command ([355a71a](https://github.com/d-zero-dev/frontend-env/commit/355a71a89a7c404d5483e05ca6a38dedb464f5d4))
- **scaffold:** リセットCSSにdestyle.cssからkiso.cssを採用 ([c2ed37d](https://github.com/d-zero-dev/frontend-env/commit/c2ed37dc628c8d97278117a9ff8bc831e2544698))

### Reverts

- Revert "chore(repo): migrate to Yarn v4" ([d9d6623](https://github.com/d-zero-dev/frontend-env/commit/d9d66235d04bc0b7c423a9d2a0678bfedd6022b3))

### BREAKING CHANGES

- **scaffold:** destyle.cssを廃止

# [5.0.0-alpha.46](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.45...v5.0.0-alpha.46) (2025-05-19)

### Features

- **scaffold:** add ai tasks and enhance rules ([db109a8](https://github.com/d-zero-dev/frontend-env/commit/db109a8d268dee572431d1865d870a5bb30c7193))

# [5.0.0-alpha.45](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.44...v5.0.0-alpha.45) (2025-04-11)

### Features

- **custom-components:** add `custom-components` ([1eb7b04](https://github.com/d-zero-dev/frontend-env/commit/1eb7b04b12d0aeec457a32e8c2b398374b8bca89))
- **scaffold:** clinerulesの改善 ([154348b](https://github.com/d-zero-dev/frontend-env/commit/154348bbd6e59adc60a0d43fc404de3225665c82))
- **scaffold:** remove SASS variables and theme files ([f48f60f](https://github.com/d-zero-dev/frontend-env/commit/f48f60f243b19ad7aac704f59fb473eb3842b568))

### BREAKING CHANGES

- **scaffold:** remove SASS variables

# [5.0.0-alpha.44](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.43...v5.0.0-alpha.44) (2025-03-12)

### Features

- **scaffold:** add dialog and invokers polyfills ([eee8c7b](https://github.com/d-zero-dev/frontend-env/commit/eee8c7bf8fecbe6eb10b5e4a5ddee0dce7421988))

# [5.0.0-alpha.43](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.42...v5.0.0-alpha.43) (2025-03-12)

### Features

- **scaffold:** add AI prompt behavior and coding guidelines ([522752f](https://github.com/d-zero-dev/frontend-env/commit/522752f171d2afad212cedd5ffbfd68098ab0e57))

# [5.0.0-alpha.42](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.41...v5.0.0-alpha.42) (2025-03-06)

### Bug Fixes

- **scaffold:** update .gitignore to reflect correct temporary directory ([aa17c0c](https://github.com/d-zero-dev/frontend-env/commit/aa17c0caee9c01792b9ef15de78ce50919ce5b78))

# [5.0.0-alpha.41](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.40...v5.0.0-alpha.41) (2025-03-03)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.40](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.39...v5.0.0-alpha.40) (2025-03-03)

### Features

- **builder:** add option `outDir` ([a3d0843](https://github.com/d-zero-dev/frontend-env/commit/a3d0843afd50db2305661a65a863c0c9fa2223fd))

# [5.0.0-alpha.39](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.38...v5.0.0-alpha.39) (2025-02-12)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.38](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.37...v5.0.0-alpha.38) (2025-02-05)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.37](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.36...v5.0.0-alpha.37) (2025-02-03)

### Bug Fixes

- **scaffold:** .bge-contentsクラス名のsが抜けていたので修正 ([c9b4757](https://github.com/d-zero-dev/frontend-env/commit/c9b4757e16aa35178883fed8e8e0fb5a34b24c90))
- **scaffold:** 301_form_confirmテンプレートの最初の.cc-form-fieldset直下にdiv要素追加 ([32aba92](https://github.com/d-zero-dev/frontend-env/commit/32aba92639dacae38579c5a5e3b0966de57a97d0))
- **scaffold:** bge-style.scssのファイル名を変更 ([071dc15](https://github.com/d-zero-dev/frontend-env/commit/071dc15ae0647455bb25f707c6edf537c89e2058))

### Features

- **scaffold:** componentsレイヤーの廃止 ([024eda3](https://github.com/d-zero-dev/frontend-env/commit/024eda3e417396b0f33637f6803f346c822503dd))
- **scaffold:** componentsレイヤーの廃止 ([1339a56](https://github.com/d-zero-dev/frontend-env/commit/1339a565655d8ed6e168dc6eb790a2d21b543718))

### BREAKING CHANGES

- **scaffold:** componentsレイヤーの廃止
- **scaffold:** componentsレイヤーの廃止

# [5.0.0-alpha.36](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.35...v5.0.0-alpha.36) (2025-01-06)

### Bug Fixes

- **scaffold:** fix markuplint config ([e302169](https://github.com/d-zero-dev/frontend-env/commit/e302169a04d5e45afe0b5f6b3b080846e9fe496b))

# [5.0.0-alpha.35](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.34...v5.0.0-alpha.35) (2024-12-23)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.34](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.33...v5.0.0-alpha.34) (2024-12-16)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.33](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.32...v5.0.0-alpha.33) (2024-12-10)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.32](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.31...v5.0.0-alpha.32) (2024-12-10)

### Features

- **scaffold:** update eslint config to flat ([c423fab](https://github.com/d-zero-dev/frontend-env/commit/c423fabe7f0cbd1240ef533cb6e657aef94f6e7a))
- **scaffold:** クラス名をMarkuplintに追加しやすいようにコンフィグファイルを改善 ([33dc4c8](https://github.com/d-zero-dev/frontend-env/commit/33dc4c89a4c02bc0a34779d7eda1ca14528de4eb))

# [5.0.0-alpha.31](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.30...v5.0.0-alpha.31) (2024-11-06)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.30](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.29...v5.0.0-alpha.30) (2024-11-06)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.29](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.28...v5.0.0-alpha.29) (2024-11-06)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.28](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.27...v5.0.0-alpha.28) (2024-11-05)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.27](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.26...v5.0.0-alpha.27) (2024-10-31)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.26](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.25...v5.0.0-alpha.26) (2024-10-31)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.25](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.24...v5.0.0-alpha.25) (2024-10-29)

### Features

- **scaffold:** add `.bge-content` styles with `bge-style.css` ([081f7ee](https://github.com/d-zero-dev/frontend-env/commit/081f7ee9e03b659ec9b964f0bcb17dee2b3be9ec))
- **scaffold:** add `checkJs=false` to tsconfig ([1fb9ed1](https://github.com/d-zero-dev/frontend-env/commit/1fb9ed1d1d34004748f3fd7c1caeebcc6ade597d))

# [5.0.0-alpha.24](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.23...v5.0.0-alpha.24) (2024-10-24)

### Features

- **scaffold:** コンポーネントファイル名を`_c-*`から`c-*`に変更 ([ae6d450](https://github.com/d-zero-dev/frontend-env/commit/ae6d4507f37f7f674c8f70026910bf260fc53334))

### BREAKING CHANGES

- **scaffold:** コンポーネントファイル名を`_c-*`から`c-*`に変更

# [5.0.0-alpha.23](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.22...v5.0.0-alpha.23) (2024-10-15)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.22](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.21...v5.0.0-alpha.22) (2024-10-11)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.21](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.20...v5.0.0-alpha.21) (2024-10-11)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.20](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.19...v5.0.0-alpha.20) (2024-10-11)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.19](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.18...v5.0.0-alpha.19) (2024-10-11)

### Features

- **scaffold:** add `lint:text` command ([59ff16e](https://github.com/d-zero-dev/frontend-env/commit/59ff16eb99ccccec667ada4d030041d1c5e98c20))
- **scaffold:** add Textlint PRH setting ([635a9d2](https://github.com/d-zero-dev/frontend-env/commit/635a9d2adaca43d6dbbd6eb4865f2a7ecd115205))

# [5.0.0-alpha.18](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.17...v5.0.0-alpha.18) (2024-10-11)

### Bug Fixes

- **scaffold:** fix `build` command ([1a12364](https://github.com/d-zero-dev/frontend-env/commit/1a12364aa593ae9074e8496730982ee47759ccea))

### Features

- **scaffold:** add `test` command ([6df437e](https://github.com/d-zero-dev/frontend-env/commit/6df437eed5ac86947db3fea0e90557da7644fa8c))
- **scaffold:** add TS compile checker as `lint:ts` command ([a330265](https://github.com/d-zero-dev/frontend-env/commit/a330265447568acf8aef6eb1bc454b4de6061ffb))
- **scaffold:** remove `release` command ([7e1c8df](https://github.com/d-zero-dev/frontend-env/commit/7e1c8dfecf6c7705d432e48f0c3a5100adad4f6e))

### BREAKING CHANGES

- **scaffold:** remove `release` command

# [5.0.0-alpha.17](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.16...v5.0.0-alpha.17) (2024-10-10)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.16](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.15...v5.0.0-alpha.16) (2024-10-09)

### Bug Fixes

- **scaffold:** add `--fix` option to lint commands ([78208e3](https://github.com/d-zero-dev/frontend-env/commit/78208e3bb482391c5e3fea2eb44c2447fb8f1a0f))

# [5.0.0-alpha.15](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.14...v5.0.0-alpha.15) (2024-10-01)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.14](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.13...v5.0.0-alpha.14) (2024-07-31)

### Features

- **builder:** css,js,画像ファイルのアウトプット先ディレクトリを指定できるようにする ([bd6028b](https://github.com/d-zero-dev/frontend-env/commit/bd6028b501c872e5667878b754f48938db39e130))

# [5.0.0-alpha.13](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.12...v5.0.0-alpha.13) (2024-07-22)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.12](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.11...v5.0.0-alpha.12) (2024-07-05)

### Bug Fixes

- **scaffold:** fix ignore path within lint-staged ([c62c532](https://github.com/d-zero-dev/frontend-env/commit/c62c5327bd7f142960950fbe4300905301d34a6f))

# [5.0.0-alpha.11](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.10...v5.0.0-alpha.11) (2024-07-05)

### Bug Fixes

- **repo:** fix deprecated husky command on prepare script ([d72833b](https://github.com/d-zero-dev/frontend-env/commit/d72833bcc90cdf3abb649a5e865551fadccf72ee))
- **scaffold:** fix to ignore `htdocs` on lint staged process ([8292cc9](https://github.com/d-zero-dev/frontend-env/commit/8292cc90098076ad613c33162610e8536bd89ff7))

### Features

- **scaffold:** 301_form_confirmテンプレートに「入力画面に戻る」ボタンを追加 ([7aa3614](https://github.com/d-zero-dev/frontend-env/commit/7aa3614ffd8f1e7cebe64c97428c0d830f9abb70))
- **scaffold:** add `@d-zero/component` stylelint rule ([7c42f10](https://github.com/d-zero-dev/frontend-env/commit/7c42f10fc01edf42082844c5334447025cc81bda))
- **scaffold:** huskyの追加 ([7f485dc](https://github.com/d-zero-dev/frontend-env/commit/7f485dcb28cfaf5ff78eec9e93bcd0a56ff52b95))

# [5.0.0-alpha.10](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.9...v5.0.0-alpha.10) (2024-06-11)

### Bug Fixes

- **scaffold:** 生成ファイルや静的ファイルがリント対象となっていたため除外設定を追加 ([0938636](https://github.com/d-zero-dev/frontend-env/commit/0938636ec260337914eaa4d0ab98aead709164fc))
- **scaffold:** 文字選択の背景色が表示できない設定になっていたので削除 ([5b7a559](https://github.com/d-zero-dev/frontend-env/commit/5b7a559adb103a868901cfe7ab8dc7ef2f5d5e12))

### Features

- **scaffold:** リセットを`destyle.css`に変更 ([10f05c7](https://github.com/d-zero-dev/frontend-env/commit/10f05c79f54b41114c3d26194ad1ba84b15fd61d))

# [5.0.0-alpha.9](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.8...v5.0.0-alpha.9) (2024-06-10)

### Features

- **builder:** `publicDir`を`eleventyConfig.addGlobalData`に設定できるように追加 ([26e2740](https://github.com/d-zero-dev/frontend-env/commit/26e2740c8df32cc60cb4e407fe4cfc20919a7e5a))
- **scaffold:** `[@static](https://github.com/static)`フォルダを空フォルダとして予め準備 ([7fe485b](https://github.com/d-zero-dev/frontend-env/commit/7fe485b2ef4d5a13e23e494c1d2c5422ef3fdc3b))

# [5.0.0-alpha.8](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.7...v5.0.0-alpha.8) (2024-05-23)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.7](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.6...v5.0.0-alpha.7) (2024-05-14)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.6](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.5...v5.0.0-alpha.6) (2024-05-14)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.5](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.4...v5.0.0-alpha.5) (2024-05-14)

### Bug Fixes

- **scaffold:** fix published files ([f35ae2b](https://github.com/d-zero-dev/frontend-env/commit/f35ae2b9c46f14efda206acf518d10bd3b4a582f))

# [5.0.0-alpha.4](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.2...v5.0.0-alpha.4) (2024-05-14)

**Note:** Version bump only for package @d-zero/scaffold

# [5.0.0-alpha.2](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-alpha.1...v5.0.0-alpha.2) (2024-05-14)

### Bug Fixes

- **scaffold:** fix to include `.gitignore` in package ([e432294](https://github.com/d-zero-dev/frontend-env/commit/e43229418c0cd7c97100bc421fb277dd53883284))

# 5.0.0-alpha.1 (2024-05-14)

### Features

- **repo:** first commit ([8d3d8e5](https://github.com/d-zero-dev/frontend-env/commit/8d3d8e54ba047d5431b958d7f28af026357a4886))
