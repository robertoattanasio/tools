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
    "ts:check": "tools check"
  }
}
```

| Command         | Does                                                                                  |
| --------------- | ------------------------------------------------------------------------------------- |
| `tools check`   | Type-checks without writing any file                                                  |
| `tools build`   | Empties `dist` and compiles into it                                                   |
| `tools dev`     | Compiles into `dist` and recompiles on every save                                     |
| `tools release` | Publishes from the terminal: type-checks, builds, packs, publishes, pushes the tag     |
| `tools clean`   | Removes dependencies, build outputs and caches from the project root                  |

`tools release` is not a script of the project: it is run as `npx tools release`, for the first version of a new package. See [Release](./docs/release.md). It skips the type-check and the build in a package that has no `tsconfig.json`.

`tools clean` removes `node_modules`, `package-lock.json`, `dist`, `release`, `.release`, `.output`, `.tanstack` and `.vite`, and prints what it removed. It removes the `node_modules` it runs from, so the next step has to install again: `"build": "tools clean && npm install && vite build"`.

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

## Docs

What every package and project shares, written once. It ships with the package, in `node_modules/@robertoattanasio/tools/docs/`.

- [Code](./docs/code.md): how the code is written
- [Package](./docs/package.md): how a package is made
- [Release](./docs/release.md): how a package is released

## License

[MIT](./LICENSE)
