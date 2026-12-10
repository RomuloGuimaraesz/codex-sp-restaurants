# Contributing

## Commit messages

Every commit must follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```text
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

The project uses these types:

| Type       | Use it for                                               |
| ---------- | -------------------------------------------------------- |
| `feat`     | A new user-facing capability                             |
| `fix`      | A bug fix                                                |
| `docs`     | Documentation only                                       |
| `style`    | Formatting or whitespace changes with no behavior change |
| `refactor` | Code change that neither fixes a bug nor adds a feature  |
| `perf`     | A performance improvement                                |
| `test`     | Adding or changing tests                                 |
| `build`    | Build system or dependency changes                       |
| `ci`       | Continuous integration and delivery changes              |
| `chore`    | Maintenance that does not fit another type               |
| `revert`   | Reverting an earlier commit                              |

Use a concise, lowercase, imperative description, no longer than 72 characters
for the entire header. Do not end it with a period. A scope is optional and names
the affected area in lowercase kebab-case, for example `feat(search): add a
district filter`. Use `!` before the colon for a breaking change. Breaking
changes may also be described in a `BREAKING CHANGE: ` footer; the footer must
state what changed and how consumers should adapt. Other footers use
`Token: value` syntax, for example `Refs: #42` or `Reviewed-by: Name`.

Put a blank line between the header, body, and footer block. Use the body to
explain why a change was made and any non-obvious consequences; wrap body text at
about 72 characters. Keep each commit atomic: one coherent, independently
reviewable change with its implementation, tests, and documentation together.
Do not combine unrelated changes or leave temporary `WIP` commits in a pull
request. Split independent changes into separate commits.

Examples:

```text
feat(search): add a district filter

Allow diners to narrow results by neighborhood.
Refs: #42
```

```text
feat(api)!: require pagination for restaurant listings

BREAKING CHANGE: Clients must send `page` and `page_size` query parameters.
```

The message linter runs in CI. Enable the local commit hook once per checkout:

```sh
git config core.hooksPath .githooks
```

To lint messages manually, run `python3 scripts/lint-commit-messages.py --range '<base>..HEAD'`.

## Before opening a pull request

1. Keep changes focused and explain user-visible behavior in the pull request.
2. Run `npm ci` and `npm run check` from the repository root.
3. Make each commit atomic and follow the message convention above.
4. Add or update automated checks when new application behavior is introduced.
5. Include or update documentation when setup or behavior changes.
6. Work on a focused branch and target `main`; do not develop task changes
   directly on `main`.
7. Link the matching card on the `codex-sp-restaurants` GitHub Project board.
8. Identify the collaboration in the PR body: Codex (AI coding agent) made the
   implementation, and Romulo Guimarães is the project owner and supervising
   reviewer. The GitHub account identity remains the account that submits the
   PR.

## Pull requests

Use the pull request template and a Conventional Commit title. Open the PR when
the branch is ready for review, update its linked project card, and leave merge
approval to the project owner.

## Issues

Use the issue templates and include enough detail to reproduce a bug or explain
the proposed change.
