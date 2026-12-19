---
"@robertoattanasio/tools": minor
---

The scripts of a package are written with the tool they run: `tools dev`, `tools build` and `tools check` are gone. `tools clean` also removes the `.tgz` files in the root. The ESLint config no longer asks for the `~/` alias instead of relative imports: a project that wants that rule adds it in its own `eslint.config.mjs`.
