#!/usr/bin/env python3
"""Lint Conventional Commit messages for local hooks and CI."""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path


ALLOWED_TYPES = {
    "build",
    "chore",
    "ci",
    "docs",
    "feat",
    "fix",
    "perf",
    "refactor",
    "revert",
    "style",
    "test",
}
HEADER_RE = re.compile(
    r"^(?P<type>[a-z][a-z0-9-]*)"
    r"(?:\((?P<scope>[a-z0-9]+(?:-[a-z0-9]+)*)\))?"
    r"(?P<breaking>!)?: (?P<description>\S.*)$"
)
FOOTER_RE = re.compile(r"^(?P<token>[A-Za-z][A-Za-z0-9-]*(?: [A-Za-z][A-Za-z0-9-]*)*): (?P<value>\S.*)$")


def clean_message(message: str) -> list[str]:
    """Apply the same basic cleanup Git uses for comment lines and whitespace."""
    lines = [line.rstrip() for line in message.splitlines() if not line.lstrip().startswith("#")]
    while lines and not lines[0]:
        lines.pop(0)
    while lines and not lines[-1]:
        lines.pop()
    return lines


def lint_message(message: str, label: str) -> list[str]:
    lines = clean_message(message)
    if not lines:
        return [f"{label}: commit message is empty"]

    errors: list[str] = []
    header = lines[0]
    match = HEADER_RE.fullmatch(header)
    if not match:
        errors.append(
            f"{label}: header must use '<type>[optional scope][!]: <description>'"
        )
        return errors

    commit_type = match.group("type")
    if commit_type not in ALLOWED_TYPES:
        errors.append(f"{label}: unsupported type '{commit_type}'")
    if len(header) > 72:
        errors.append(f"{label}: header is {len(header)} characters; maximum is 72")

    description = match.group("description")
    if not (description[0].islower() or description[0].isdigit()):
        errors.append(f"{label}: description must start with a lowercase letter or digit")
    if description.endswith("."):
        errors.append(f"{label}: description must not end with a period")

    if len(lines) > 1 and lines[1] != "":
        errors.append(f"{label}: separate the header and body with a blank line")

    footer_start = next(
        (index for index in range(len(lines) - 1, 0, -1) if lines[index] == ""),
        len(lines),
    )
    footer_block = lines[footer_start + 1 :] if footer_start < len(lines) else []
    footer_values: dict[str, list[str]] = {}
    current_footer: str | None = None
    for line in footer_block:
        if line == "BREAKING CHANGE:":
            errors.append(f"{label}: BREAKING CHANGE footer must describe the migration")
            current_footer = None
            continue
        footer = FOOTER_RE.fullmatch(line)
        if footer:
            current_footer = footer.group("token")
            footer_values.setdefault(current_footer, []).append(footer.group("value"))
        elif current_footer is not None and line.startswith((" ", "\t")):
            footer_values[current_footer][-1] += " " + line.strip()
        else:
            current_footer = None

    breaking_footer = footer_values.get("BREAKING CHANGE", [])
    if any(not value.strip() for value in breaking_footer):
        errors.append(f"{label}: BREAKING CHANGE footer must describe the migration")

    return errors


def git_output(*args: str) -> str:
    return subprocess.check_output(["git", *args], text=True).strip()


def messages_for_range(revision_range: str) -> list[tuple[str, str]]:
    commits = git_output("rev-list", "--reverse", "--no-merges", revision_range).splitlines()
    result = []
    for commit in commits:
        message = git_output("show", "-s", "--format=%B", commit)
        result.append((commit[:12], message))
    return result


def event_messages() -> list[tuple[str, str]]:
    event_name = os.environ.get("EVENT_NAME", "")
    after = os.environ.get("EVENT_AFTER", "HEAD")
    before = os.environ.get("EVENT_BEFORE", "")

    if event_name == "pull_request":
        base_ref = os.environ["BASE_REF"]
        revision_range = f"origin/{base_ref}..{after}"
        return messages_for_range(revision_range)
    if event_name == "push" and before and set(before) == {"0"}:
        return [(after[:12], git_output("show", "-s", "--format=%B", after))]
    if event_name == "push" and before:
        return messages_for_range(f"{before}..{after}")
    return [(after[:12], git_output("show", "-s", "--format=%B", after))]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--file", type=Path, help="Commit message file, as passed by Git hooks")
    source.add_argument("--commit", help="Lint one commit already in the Git repository")
    source.add_argument("--range", dest="revision_range", help="Lint non-merge commits in a Git revision range")
    source.add_argument("--event-range", action="store_true", help="Lint commits selected from GitHub Actions event variables")
    args = parser.parse_args()

    if args.file:
        messages = [(str(args.file), args.file.read_text(encoding="utf-8"))]
    elif args.commit:
        messages = [(args.commit[:12], git_output("show", "-s", "--format=%B", args.commit))]
    elif args.revision_range:
        messages = messages_for_range(args.revision_range)
    else:
        messages = event_messages()

    errors = [error for label, message in messages for error in lint_message(message, label)]
    if errors:
        print("\n".join(errors), file=sys.stderr)
        print("See CONTRIBUTING.md for the commit message policy.", file=sys.stderr)
        return 1
    print(f"Conventional Commit check passed ({len(messages)} commit(s)).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
