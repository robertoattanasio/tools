# @robertoattanasio/tools

## 0.5.0
### Minor Changes

- 809e28c: Docs: `package.md` says that the rules of a package live in `AGENTS.md` and that `CLAUDE.md` imports it and the shared docs. `release.md` says that every change starts from an issue, on a branch named `issues/<issue number>`.

## 0.4.0
### Minor Changes

- 22eb555: The scripts of a package are written with the tool they run: `tools dev`, `tools build` and `tools check` are gone. `tools clean` also removes the `.tgz` files in the root. The ESLint config no longer asks for the `~/` alias instead of relative imports: a project that wants that rule adds it in its own `eslint.config.mjs`.

## 0.3.0
### Minor Changes

- 84a59ed: `tools clean`: removes dependencies, build outputs and caches from the project root.

### Patch Changes

- 8e7be77: `tools release` is run as `npx tools release`, for the first version of a new package: no `build:release` script in a project.

## 0.2.0
### Minor Changes

- 8228d93: The shared docs, in `docs/`: how the code is written, how a package is made, how it is released. The release steps as a workflow other repos call.

## 0.1.1
### Patch Changes

- b4b8b0e: The package is released by a GitHub action: merging the "Version Packages" pull request publishes it to npm.

## 0.1.0
### Minor Changes

- f7dee18: First release. The commands `tools check`, `tools build`, `tools dev` and `tools release`, the TypeScript base at `@robertoattanasio/tools/tsconfig.json`, and the ESLint and Prettier configs at `@robertoattanasio/tools/eslint` and `@robertoattanasio/tools/prettier`.
