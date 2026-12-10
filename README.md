# codex-sp-restaurants

A landing page and course companion for exploring São Paulo restaurants.

## Requirements

- Node.js 22.12 or newer in the 22.x release line
- npm 10 or newer

Use [nvm](https://github.com/nvm-sh/nvm) or another Node version manager with
the version in `.nvmrc`.

## Getting started

```sh
npm ci
npm run dev
```

Vite prints the local development URL. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Quality checks

Run the full local quality gate before opening a pull request:

```sh
npm run check
```

This validates HTML with html-validate, lints CSS with Stylelint, checks
formatting with Prettier, and builds the site with Vite. Run individual checks
with `npm run lint:html`, `npm run lint:css`, and `npm run format:check`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for atomic commit and commit-message
requirements.
