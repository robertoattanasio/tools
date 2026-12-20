# Package

How a package is made. The code inside it follows [code.md](./code.md).

## Files

```
README.md           what it does, install, links to the docs
CHANGELOG.md        written by Changesets
LICENSE
AGENTS.md           what is true in this package, for every agent
CLAUDE.md           imports AGENTS.md and the shared docs
package.json
tsconfig.json
eslint.config.mjs
.prettierignore     CHANGELOG.md, which Changesets writes
.npmrc              the scope points to npm
index.ts            the barrel
src/
docs/               one file per part of the API
.changeset/
.github/workflows/release.yml
```

- `dist` is compiled, never committed. `package-lock.json` is ignored.
- `AGENTS.md` holds only what is true in that package: its structure, its naming, how a part is added. Nothing written here is repeated there. It links these docs, for the agents that follow links.
- `CLAUDE.md` holds no rule of its own. It imports `AGENTS.md` and these docs, so Claude loads them in every session:

  ```markdown
  @AGENTS.md
  @node_modules/@robertoattanasio/tools/docs/code.md
  @node_modules/@robertoattanasio/tools/docs/package.md
  @node_modules/@robertoattanasio/tools/docs/release.md
  ```

## Setup

One dev dependency, `@robertoattanasio/tools`. It brings TypeScript, ESLint, Prettier and Changesets, and the base of `tsconfig.json`: see the [README](../README.md).

## Scripts

The same in every package, written with the tool they run. Scripts are always in alphabetical order, in a package and in a project:

```json
{
  "scripts": {
    "build": "rm -rf dist && tsc",
    "clean": "tools clean",
    "dev": "tsc --watch --preserveWatchOutput",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "prettier": "prettier --write .",
    "prettier:check": "prettier --check .",
    "ts:check": "tsc --noEmit"
  }
}
```

A package that needs one more adds it in its alphabetical place.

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
