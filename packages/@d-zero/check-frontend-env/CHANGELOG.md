# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.0.0-alpha.3](https://github.com/d-zero-dev/frontend-env/compare/v6.0.0-alpha.2...v6.0.0-alpha.3) (2027-01-02)

**Note:** Version bump only for package @d-zero/check-frontend-env





# [6.0.0-alpha.2](https://github.com/d-zero-dev/frontend-env/compare/v6.0.0-alpha.1...v6.0.0-alpha.2) (2026-12-25)

**Note:** Version bump only for package @d-zero/check-frontend-env





# [6.0.0-alpha.1](https://github.com/d-zero-dev/frontend-env/compare/v5.4.2...v6.0.0-alpha.1) (2026-12-03)

* refactor(check-frontend-env)!: look for Volta only where macOS and Linux put it ([c2bf648](https://github.com/d-zero-dev/frontend-env/commit/c2bf6488a91a39fd8edbd734af1fd3de27772b4b))

### BREAKING CHANGES

* Windows is no longer supported. On Windows, Volta is no longer
  found in %LOCALAPPDATA% or with `where`, and is reported as not installed. Run
  the check in WSL2 instead.


## [5.4.2](https://github.com/d-zero-dev/frontend-env/compare/v5.4.1...v5.4.2) (2026-11-09)

**Note:** Version bump only for package @d-zero/check-frontend-env

## [5.4.1](https://github.com/d-zero-dev/frontend-env/compare/v5.4.0...v5.4.1) (2026-10-07)

**Note:** Version bump only for package @d-zero/check-frontend-env

# [5.4.0](https://github.com/d-zero-dev/frontend-env/compare/v5.3.0...v5.4.0) (2026-09-08)

**Note:** Version bump only for package @d-zero/check-frontend-env

# [5.2.0](https://github.com/d-zero-dev/frontend-env/compare/v5.1.1-alpha.1...v5.2.0) (2026-08-12)

**Note:** Version bump only for package @d-zero/check-frontend-env

## [5.1.1-alpha.1](https://github.com/d-zero-dev/frontend-env/compare/v5.1.1-alpha.0...v5.1.1-alpha.1) (2026-04-10)

**Note:** Version bump only for package @d-zero/check-frontend-env

## [5.1.1-alpha.0](https://github.com/d-zero-dev/frontend-env/compare/v5.1.0...v5.1.1-alpha.0) (2026-04-09)

**Note:** Version bump only for package @d-zero/check-frontend-env

# [5.1.0](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0...v5.1.0) (2026-04-08)

**Note:** Version bump only for package @d-zero/check-frontend-env

# [5.0.0](https://github.com/d-zero-dev/frontend-env/compare/v5.0.0-beta.19...v5.0.0) (2026-01-05)

### Bug Fixes

- **check-frontend-env:** add Windows support for Volta detection ([eeb930d](https://github.com/d-zero-dev/frontend-env/commit/eeb930db7c467450f6e25d4aaa246b442b1872b2))
- **check-frontend-env:** check .huskyrc file instead of .husky directory ([85891e2](https://github.com/d-zero-dev/frontend-env/commit/85891e2e876f8dd4a67578d546cbb88054229453))
- **check-frontend-env:** correct husky v8/v9 path detection ([b74a7ee](https://github.com/d-zero-dev/frontend-env/commit/b74a7ee1d8832883b54111a0e68a28d16b58932c))

### Features

- **check-frontend-env:** add CLI functionality to display home directory ([f240787](https://github.com/d-zero-dev/frontend-env/commit/f240787ee4d10df62916c721eba723a00babb600))
- **check-frontend-env:** add new package @d-zero/check-frontend-env ([be03e4d](https://github.com/d-zero-dev/frontend-env/commit/be03e4d21e11e01709a9f1af63f6a4b312cb4825))
- 開発環境チェックツールの初期構成を追加 ([0f6eba6](https://github.com/d-zero-dev/frontend-env/commit/0f6eba6872c23b7fd3c5acee55205ea05c0dd3f8))
