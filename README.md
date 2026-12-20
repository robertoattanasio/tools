# Tools

`@robertoattanasio/tools` is the tooling shared by Roberto Attanasio's packages and projects: the TypeScript base, the ESLint and Prettier configs, the release workflow and the shared docs. One dependency, so every project works the same way.

Package: [npmjs.com/package/@robertoattanasio/tools](https://www.npmjs.com/package/@robertoattanasio/tools)

## Installation

```sh
npm install --save-dev @robertoattanasio/tools
```

It brings TypeScript, ESLint, Prettier and Changesets with it: a project doesn't install them itself.

## Scripts

Every package has the same scripts in its `package.json`, written with the tool they run, so they read without knowing this package. In every package and project they are in alphabetical order.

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

| Script             | Does                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `npm run build`    | Empties `dist` and compiles into it                                  |
| `npm run clean`    | Removes dependencies, build outputs and caches from the project root |
| `npm run dev`      | Compiles into `dist` and recompiles on every save                    |
| `npm run lint`     | Checks the code with ESLint; `lint:fix` also fixes what it can       |
| `npm run prettier` | Formats every file; `prettier:check` only reports                    |
| `npm run ts:check` | Type-checks without writing any file                                 |

## Commands

| Command         | Does                                                                               |
| --------------- | ---------------------------------------------------------------------------------- |
| `tools clean`   | Removes dependencies, build outputs and caches from the project root               |
| `tools release` | Publishes from the terminal: type-checks, builds, packs, publishes, pushes the tag |

`tools clean` removes `node_modules`, `package-lock.json`, `dist`, `release`, `.release`, `.output`, `.tanstack`, `.vite` and every `.tgz` in the root, and prints what it removed. It removes the `node_modules` it runs from, so an install has to follow. A site runs it before a build: `"build": "npm run clean && npm install && vite build"`.

`tools release` is not a script of the project: it is run as `npx tools release`, for the first version of a new package. See [Release](./docs/release.md). It skips the type-check and the build in a package that has no `tsconfig.json`.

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

A project adds its own rules after it, in its `eslint.config.mjs`: the files it ignores, or the rule that asks for the `~/` alias instead of relative imports.

```js
import config from "@robertoattanasio/tools/eslint";

export default [
  ...config,
  {
    files: ["src/**/*.{js,jsx,ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["./*", "../*"], message: "Use the ~/ alias instead of a relative import." }] },
      ],
    },
  },
];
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

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
