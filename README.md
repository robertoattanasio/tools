# Tools

`@robertoattanasio/tools` is the tooling my packages and projects share: the commands that build and release a package, the TypeScript base, and the ESLint and Prettier configs. One dependency, so every project works the same way.

Package: [npmjs.com/package/@robertoattanasio/tools](https://www.npmjs.com/package/@robertoattanasio/tools)

## Installation

```sh
npm install --save-dev @robertoattanasio/tools
```

It brings TypeScript, ESLint, Prettier and Changesets with it: a project doesn't install them itself.

## Commands

```json
{
  "scripts": {
    "dev": "tools dev",
    "build": "tools build",
    "ts:check": "tools check",
    "build:release": "tools release"
  }
}
```

| Command         | Does                                                                                  |
| --------------- | ------------------------------------------------------------------------------------- |
| `tools check`   | Type-checks without writing any file                                                  |
| `tools build`   | Empties `dist` and compiles into it                                                   |
| `tools dev`     | Compiles into `dist` and recompiles on every save                                     |
| `tools release` | Type-checks, builds, packs, publishes with Changesets, pushes the commits and the tag |

`tools release` skips the type-check and the build in a package that has no `tsconfig.json`.

## TypeScript

```json
{
  "extends": "@robertoattanasio/tools/tsconfig.json",
  "compilerOptions": {
    "outDir": "dist",
    "rootDir": "."
  },
  "include": ["index.ts", "src"]
}
```

`outDir`, `rootDir` and `include` are paths, so they stay in the project.

## ESLint

```js
import config from "@robertoattanasio/tools/eslint";

export default config;
```

## Prettier

```json
{
  "prettier": "@robertoattanasio/tools/prettier"
}
```

## Releasing

Changes are described with [Changesets](https://github.com/changesets/changesets): a pull request that changes the package carries one.

```sh
npx changeset
```

A GitHub action keeps a "Version Packages" pull request open with the next version and its changelog. Merging it publishes the package to npm.

## License

[MIT](./LICENSE)
