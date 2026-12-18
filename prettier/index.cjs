const { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } = require("node:fs");
const { dirname, join, relative, resolve } = require("node:path");

const PACKAGE_ROOT = resolve(__dirname, "../../../..");
const PROJECT_ROOT = existsSync(join(PACKAGE_ROOT, "package.json")) ? PACKAGE_ROOT : process.cwd();
const CACHE_DIR = join(PROJECT_ROOT, "node_modules/.cache/tools-prettier");
const SOURCE_DIR = join(PROJECT_ROOT, "src");

const IMPORT_PATTERN = /@import\s+(["'])([^"']+)\1/g;
const TAILWIND_PATTERN = /@import\s+["']tailwindcss["']/;

const jsonRead = (file) => {
  const json = readFileSync(file, "utf8");

  try {
    return JSON.parse(json);
  } catch {
    return JSON.parse(json.replace(/^\s*\/\/.*$/gm, "").replace(/,(\s*[}\]])/g, "$1"));
  }
};

const aliasesRead = () => {
  const tsconfig = join(PROJECT_ROOT, "tsconfig.json");

  if (!existsSync(tsconfig)) return [];

  const { baseUrl = ".", paths = {} } = jsonRead(tsconfig).compilerOptions ?? {};

  return Object.entries(paths)
    .filter(([alias, [target] = []]) => alias.endsWith("/*") && target?.endsWith("/*"))
    .map(([alias, [target]]) => [alias.slice(0, -1), resolve(PROJECT_ROOT, baseUrl, target.slice(0, -1))]);
};

const stylesheetFind = () => {
  if (!existsSync(SOURCE_DIR)) return undefined;

  return readdirSync(SOURCE_DIR, { recursive: true })
    .filter((file) => String(file).endsWith(".css"))
    .map((file) => join(SOURCE_DIR, String(file)))
    .sort()
    .find((file) => TAILWIND_PATTERN.test(readFileSync(file, "utf8")));
};

const stylesheetResolve = (file, aliases) => {
  const css = readFileSync(file, "utf8").replace(IMPORT_PATTERN, (statement, quote, id) => {
    const alias = aliases.find(([prefix]) => id.startsWith(prefix));
    const target = alias
      ? join(alias[1], id.slice(alias[0].length))
      : /^\.{1,2}\//.test(id) && resolve(dirname(file), id);

    if (!target || !existsSync(target)) return statement;

    return `@import ${quote}${stylesheetResolve(target, aliases)}${quote}`;
  });

  const copy = join(CACHE_DIR, relative(PROJECT_ROOT, file));

  mkdirSync(dirname(copy), { recursive: true });
  writeFileSync(copy, css);

  return copy;
};

const tailwindStylesheet = () => {
  try {
    const stylesheet = stylesheetFind();

    return stylesheet && stylesheetResolve(stylesheet, aliasesRead());
  } catch {
    return undefined;
  }
};

module.exports = {
  plugins: [
    require.resolve("@trivago/prettier-plugin-sort-imports"),
    require.resolve("prettier-plugin-tailwindcss"),
    require.resolve("prettier-plugin-classnames"),
    require.resolve("prettier-plugin-merge"),
  ],
  importOrder: ["<THIRD_PARTY_MODULES>", "^~", "^[./]"],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  printWidth: 120,
  tailwindStylesheet: tailwindStylesheet(),
  tailwindFunctions: ["cn"],
};
