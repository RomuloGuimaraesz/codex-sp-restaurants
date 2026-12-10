# Project memory

This file records decisions explicitly made for this project so future work can
continue without guessing or re-asking settled questions. Update it when the
user makes a new project decision; do not treat suggestions or assumptions as
decisions.

## Product

- Canonical repository: [RomuloGuimaraesz/codex-sp-restaurants](https://github.com/RomuloGuimaraesz/codex-sp-restaurants).
- Product: a high-quality landing page that accompanies a course about
  restaurants in São Paulo.
- The landing page is not a React project. Keep it framework-free unless the
  user explicitly changes this decision.

## Architecture and quality

- Use Vite with semantic HTML, CSS, and vanilla JavaScript.
- Node.js follows the 22.x line in `.nvmrc`; npm dependencies are recorded in
  `package-lock.json`.
- Validate HTML with html-validate, lint CSS with Stylelint, check formatting
  with Prettier, and build with Vite through `npm run check` and GitHub Actions.
- Configure application tests, linting, and formatting for the chosen stack;
  keep CI checks read-only (formatting runs in check mode).
- The initial repository contract check lives in `scripts/test-repository.sh`
  and runs in GitHub Actions.

## Engineering workflow

- Apply TDD to new behavior: establish a failing check, implement the smallest
  change that passes it, then keep the check in the repository.
- Keep commits atomic: one focused, reviewable change per commit.
- Use Conventional Commits 1.0.0 with this repository's approved types, scope,
  header, body, footer, and breaking-change rules in `CONTRIBUTING.md`.
- The local `commit-msg` hook and GitHub Actions lint commit messages.

## GitHub planning

- Use the repository-linked GitHub Project named exactly `codex-sp-restaurants`.
- The board is currently private and linked from the repository's Projects tab.
- Do not infer the destination from similarly named or unrelated personal
  boards. The earlier `React TDD` board was not the landing-page project.
- Reuse an existing task card. Keep its current status during routine work; move
  it to `Done` on completion or `Failed` on terminal failure, with a concise
  outcome or failure reason. Do not add repetitive progress comments.
- If a task is waiting for user action or an external connection, it is pending,
  not failed. Leave its status unchanged and ask only for the needed unblocker.
- The board currently has `Todo`, `In Progress`, `Done`, and `Failed` statuses.
- For every repository change tracked by a project card, open a pull request
  as a reviewable proposal. Keep the PR linked to its card, use a focused
  branch targeting `main`, and do not merge without the project owner's
  explicit instruction.
- Pull request descriptions must identify Codex as the AI coding agent that
  implemented the change and Romulo Guimarães as project owner and supervising
  reviewer. The GitHub submitter remains the authenticated account; do not
  misrepresent account authorship.

## Figma handoff

- Figma MCP is the next design workflow step for the landing page.
- Connect Figma MCP, confirm access to the intended design file, identify the
  relevant frames, breakpoints, design tokens, components, and assets, then map
  those choices to the existing Vite/HTML/CSS implementation.
- The approved Figma file is
  [Untitled](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=8564-4),
  with landing-page frame `8564:4` selected for implementation.
- The Figma MCP connection is active and the account connection was verified.
- The `Set up Figma MCP for the landing page` card was marked `Done` after
  connection verification.
- The selected frame establishes this order: page introduction, three-star
  restaurants, two-star restaurants, one-star restaurants, and footer. It
  contains empty layout regions; restaurant copy, imagery, and carousel
  behavior remain to be specified in later steps.
- Start implementation by establishing semantic HTML landmarks and section
  headings. Avoid generic `div` wrappers and add concise source comments that
  explain meaningful page regions. Comments support maintainers; indexation
  relies on useful page content and metadata.

## Repository state

- Local commits follow the commit policy above.
- The GitHub repository has an initialized `main` branch containing the
  existing project baseline. The local checkout has the canonical `origin`,
  but direct Git push authentication is unavailable. The authenticated GitHub
  connector can publish branch commits and create pull requests instead.
- The semantic structure PR (#5) and the attributed PR workflow PR (#6) are
  merged into `main`.
- Keep `docs/PROJECT_MILESTONES.md` as an ignored local storytelling record.
  At each meaningful milestone, add a dated entry after completing its card
  and PR work, then stop for the project owner's next direction.
