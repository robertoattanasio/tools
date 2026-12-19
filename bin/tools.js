#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const TSC = require.resolve("typescript/bin/tsc");
const CHANGESET = require.resolve("@changesets/cli/bin.js");

const run = (command, args) => {
  const { status } = spawnSync(command, args, { stdio: "inherit" });

  if (status !== 0) process.exit(status ?? 1);
};

const hasSources = () => existsSync(join(process.cwd(), "tsconfig.json"));

const check = () => run(process.execPath, [TSC, "--noEmit"]);

const build = () => {
  rmSync(join(process.cwd(), "dist"), { recursive: true, force: true });
  run(process.execPath, [TSC]);
};

const release = () => {
  if (hasSources()) {
    check();
    build();
  }

  run("npm", ["pack"]);
  run(process.execPath, [CHANGESET, "publish"]);
  run("git", ["push", "--follow-tags"]);
};

const clean = () => {
  if (!existsSync(join(process.cwd(), "package.json"))) {
    console.error("clean: run it from a project root, next to package.json.");
    process.exit(1);
  }

  const outputs = ["node_modules", "package-lock.json", "dist", "release", ".release", ".output", ".tanstack", ".vite"];
  const packs = readdirSync(process.cwd()).filter((path) => path.endsWith(".tgz"));
  const removed = [...outputs, ...packs].filter((path) => existsSync(join(process.cwd(), path)));

  removed.forEach((path) => {
    rmSync(join(process.cwd(), path), {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 200,
    });
  });

  console.log(removed.length ? `Removed ${removed.join(", ")}` : "Nothing to remove");
};

const COMMAND = { release, clean };
const name = process.argv[2];

if (!COMMAND[name]) {
  console.error(`Unknown command: ${name ?? ""}. Use one of: ${Object.keys(COMMAND).join(", ")}.`);
  process.exit(1);
}

COMMAND[name]();
