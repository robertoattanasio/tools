# @robertoattanasio/tools

The tooling every package and project of mine shares: the commands `tools clean` and `tools release`, the TypeScript base, the ESLint and Prettier configs, the release workflow the other repos call, and the shared docs. Public package on npm.

## Shared rules

The rules every package shares are written here, in [docs/](./docs/): [code.md](./docs/code.md), [package.md](./docs/package.md), [release.md](./docs/release.md). Read them first: this package follows them too. Below, only what is true in this package.

## Docs

- [README.md](./README.md): install, the scripts, the commands, each config and how a project uses it.
- [docs/](./docs/): the shared docs. They ship with the package, and every other repo loads them from `node_modules/@robertoattanasio/tools/docs/`.

A change to a doc changes the rules of every repo: it carries a changeset, and reaches a repo when that repo updates this package.

## Structure

```
bin/tools.js                 the commands: tools clean, tools release
eslint/index.js              the ESLint config, exported as "@robertoattanasio/tools/eslint"
prettier/index.cjs           the Prettier config, exported as "@robertoattanasio/tools/prettier"
typescript/tsconfig.json     the TypeScript base, exported as "@robertoattanasio/tools/tsconfig.json"
docs/                        code.md, package.md, release.md
.github/workflows/
  publish.yml                the release steps, called by every repo
  release.yml                this package's own release
```

## Conventions

- Plain JavaScript, no build: what is in the repo is what is published.
- `publish.yml` is called by every repo at `@master`: a change to it takes effect everywhere on the next push, without a release.
- When a command, a config or a script changes, the README changes in the same commit.
