# Release

How a package is released. The same in every package: nothing about it is written in the package itself.

## A change

A change that should reach the users of the package carries a changeset.

```sh
npx changeset
```

It asks for the bump (patch, minor, major) and a summary, and writes them in a file under `.changeset/`. The file is committed with the change.

## A release

1. The change lands on `master`.
2. The action opens a pull request named "Version Packages", and keeps it up to date: it holds the next version in `package.json` and the summaries in `CHANGELOG.md`.
3. Merging that pull request publishes the version to npm, tags it and writes the release on GitHub.

Nothing is published until the pull request is merged.

## The action

Every package has the same file, `.github/workflows/release.yml`. It says when; the steps live in this repo, in [publish.yml](../.github/workflows/publish.yml).

```yaml
name: Release

on:
  push:
    branches:
      - master

concurrency: ${{ github.workflow }}-${{ github.ref }}

permissions:
  contents: write
  pull-requests: write
  id-token: write

jobs:
  release:
    uses: robertoattanasio/tools/.github/workflows/publish.yml@master
```

## Setting up a package

Once per package.

1. On GitHub, in the repo: Settings → Actions → General → Workflow permissions → "Allow GitHub Actions to create and approve pull requests".
2. On npm, in the package: Settings → Trusted Publisher → GitHub Actions, with the repository and `release.yml` as the workflow. No token is stored anywhere.

## From the terminal

```sh
npx changeset version
git commit -am "Release x.y.z"
npm run build:release
```

`npm run build:release` type-checks, builds, packs, publishes and pushes the commits and the tag. It needs `npm login`.
