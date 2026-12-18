# Package

How a package is made. The code inside it follows [code.md](./code.md).

## Files

```
README.md        what it does, install, links to the docs
CHANGELOG.md     written by Changesets
LICENSE
package.json
tsconfig.json
index.ts         the barrel
src/
docs/            one file per part of the API
.changeset/
.github/workflows/release.yml
```

- `dist` is compiled, never committed.
- `CLAUDE.md`, when there is one, holds only what is true in that package: its structure, its naming, how a part is added. Nothing written here is repeated there.

## Setup

One dev dependency, `@robertoattanasio/tools`. It brings TypeScript, ESLint, Prettier and Changesets, the commands of `package.json` and the base of `tsconfig.json`: see the [README](../README.md).

## Conventions

- Written in TypeScript, built with `tsc`.
- Relative imports end in `.js`. Types are imported with `import type`.
- Everything public is exported by name from the barrel.
- React is a peer dependency, never a dependency.
- A dependency is added only when the package cannot do without it.

## Docs

- One file per part of the API in `docs/`, kebab-case, linked from `README.md`.
- Read the doc of a part before changing it. When a behavior, a prop or an option changes, its doc changes in the same commit.
- How the package is built and released is not written in the package: it is [release.md](./release.md).
