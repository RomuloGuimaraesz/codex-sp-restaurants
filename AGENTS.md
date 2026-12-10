# Project guidance

## Product and stack

- This repository is a course-companion landing page about restaurants in São
  Paulo: https://github.com/RomuloGuimaraesz/codex-sp-restaurants
- The current stack is Vite with semantic HTML, CSS, and vanilla JavaScript.
- Keep the landing page framework-free. Do not introduce React or another UI
  framework unless the user explicitly requests it.

## GitHub planning

- The canonical GitHub Project board is `codex-sp-restaurants`, linked to this
  repository.
- For project-board requests, use that board. If it does not exist, create it
  from this repository's Projects page with the exact repository name.
- Do not infer the target from similarly named or unrelated personal boards.

## Resolve ambiguity

Read this file and the repository documentation before making product or
GitHub-project assumptions. Follow explicit decisions already recorded here.
Ask the user only when the target remains genuinely ambiguous after checking
the canonical repository and board.

## Task cards

- Read `docs/PROJECT_MEMORY.md` for the decision history; record user decisions
  there instead of relying on guesses or repeating questions.
- When a task already has a card, update that card rather than creating another.
- Keep the card in its current status during routine work. Move it to `Done` when
  complete or to `Failed` when the task has terminally failed; add only a short
  outcome or failure reason. Do not add repetitive progress comments.
- If work is waiting on user action or an external connection, do not call it a
  failure. Leave its status unchanged and ask for the specific unblocker.
- Use the same workflow for project tasks in the GitHub Project `codex-sp-restaurants`.

## Pull requests and attribution

- For every repository change tracked by a project card, create a pull request
  in `RomuloGuimaraesz/codex-sp-restaurants` in addition to updating the card.
- Work on a focused branch and target `main`. Keep changes atomic and use
  Conventional Commit messages for commits and pull request titles.
- Use `.github/PULL_REQUEST_TEMPLATE.md` and link the matching project card in
  the pull request description.
- Identify the collaboration clearly in the pull request body: Codex (AI
  coding agent) implemented the change; Romulo Guimarães is the project owner
  and supervising reviewer. Do not imply that Codex owns or authenticated as
  the GitHub account that opens the pull request.
- Create the PR when the branch is ready for review. Update the matching card
  according to the task workflow after the PR exists; do not merge without an
  explicit user instruction.
- If direct Git push cannot publish the branch, use the authenticated GitHub
  connector to publish the branch commit and open the PR. If both paths are
  blocked, keep the card pending and report the concrete blocker rather than
  claiming a PR was created.

## Local workflow

Use the setup and quality-check commands documented in `README.md`.

## Milestone storytelling

- Keep the local narrative at `docs/PROJECT_MILESTONES.md`. It is a private,
  ignored working document for telling the project's story to interviewers,
  recruiters, and clients; never stage, commit, or publish it.
- When a meaningful project milestone is reached, finish its card and PR work,
  append a dated entry describing the goal, decisions, implementation,
  evidence, lessons, and the user's supervision role, then stop. Do not begin
  the next milestone in the same turn; wait for the project owner's direction.
- Keep entries factual. Distinguish completed work from decisions, deferred
  work, and unverified outcomes. Link public cards and PRs where useful, but do
  not copy private credentials or secrets into the narrative.
