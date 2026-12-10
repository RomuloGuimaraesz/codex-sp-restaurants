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
npx playwright install chromium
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
formatting with Prettier, builds the site with Vite, and runs Playwright browser
checks. Run individual checks with `npm run lint:html`, `npm run lint:css`,
`npm run format:check`, and `npm run test:e2e`. Install Chromium once with
`npx playwright install chromium`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for atomic commit and commit-message
requirements.

## Refreshing the Michelin restaurant cache

The landing page loads `public/data/restaurants.json` and fills the one-, two-,
and three-star sections from that local cache. To refresh it, open the first page
of the [Michelin São Paulo restaurant listing](https://guide.michelin.com/en/br/sao-paulo-region/sao-paulo/restaurants),
run the contents of `scripts/scrape-michelin.js` in that page's browser console,
then replace `public/data/restaurants.json` with the downloaded file. The
scraper requests only the listing page and exports restaurants carrying one,
two, or three stars. Review the downloaded cache before committing it; the
source page and its card markup can change.

