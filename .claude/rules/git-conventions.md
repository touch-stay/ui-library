---
description: Git conventions — feature branches into main through a pull request, Conventional Commits, CI must be green
---

# Git conventions — every change reaches `main` through a green pull request

Branch names follow Conventional Branch 1.1.0 and commit messages Conventional Commits 1.0.0, the
same as the other Touch Stay front-end repositories. This repository lives on GitHub
(`touch-stay/ui-library`) and has one long-lived branch.

## Branches

| Branch                       | Role                                               | Receives             |
| ---------------------------- | -------------------------------------------------- | -------------------- |
| `main`                       | the published line; what npm releases are cut from | pull requests only   |
| `feat/…`, `fix/…`, `chore/…` | one ticket, or one change without a ticket         | opens against `main` |

Never commit on `main` directly. There is no `dev` or `staging` here, so the portal's promotion,
backmerge and merge-risk-tag rules do not apply.

## Branch names

`<type>/<TICKET>-<slug>`, or `<type>/<slug>` without a ticket:
`feat/TOUCH-5120-ts-input`, `fix/button-loading-icon-slot`.

- Type: `feat` for a feature, `fix` for a bug fix, `chore` for anything else. Not `feature`,
  `bugfix` or an agent prefix such as `claude/`.
- Slug: lowercase letters and digits joined by single hyphens. The Jira key stays uppercase,
  because Jira links a branch only by an uppercase key.

## Commit messages

`<type>(<scope>): <description>` on every commit.

- Type: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore` or
  `revert`.
- Scope: optional, one lowercase noun for the area. In use: `ui`, `theme`, `composables`, `build`,
  `ci`, `test`, `lint`, `format`, `deps`.
- Description: imperative, first word lowercase, names keep their case (`PrimeVue`, `Tailwind`), no
  trailing period.
- A change that breaks a consumer (removed or renamed export, prop, slot, emit, token, subpath)
  carries `!` after the type/scope and a `BREAKING CHANGE:` footer saying what to change.

The husky `pre-commit` hook runs `lint-staged` (Prettier on staged files). Never bypass it with
`--no-verify`.

## Pull requests

Open against `main`. The `CI` workflow (`.github/workflows/ci.yml`) runs `format:check`, `lint:ci`
and `type-check` on every pull request; it does **not** run the unit tests, so run
`pnpm exec vitest run` locally before opening one. Do not merge on red.

Title: the Jira key in brackets, then what the pull request delivers —
`[TOUCH-5120] Add TsInput`; `[No-ticket]` first when there is no ticket.
