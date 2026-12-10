#!/usr/bin/env bash
set -euo pipefail

required_files=(
  AGENTS.md
  .editorconfig
  .gitignore
  CONTRIBUTING.md
  README.md
  .github/workflows/ci.yml
  .github/ISSUE_TEMPLATE/bug_report.md
  .github/ISSUE_TEMPLATE/feature_request.md
  .github/PULL_REQUEST_TEMPLATE.md
  .githooks/commit-msg
  playwright.config.js
  scripts/lint-commit-messages.py
  tests/restaurant-rendering.spec.js
)

for file in "${required_files[@]}"; do
  if [[ ! -s "$file" ]]; then
    printf 'Missing required repository file: %s\n' "$file" >&2
    exit 1
  fi
done

printf 'Repository foundation checks passed.\n'
