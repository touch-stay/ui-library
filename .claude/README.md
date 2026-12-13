# `.claude/`

Modelled on the `.claude/` of `touch-stay-fe-portal`, rewritten against this repository.

```
rules/                 path-scoped, load automatically on file match
  security.md          always (no paths:)
  git-conventions.md   always — branches, commits, pull requests
  project.md           src/**/*.{ts,vue,css}
  testing.md           spec files — setup facts, clean-file gate, hard bans
skills/                load on demand
  review/              /review
  create-component/    /create-component
  fix-issue/           /fix-issue
  quality-gates/       model-invoked before any "done"
  grill-me/            model-invoked on "grill me"
hooks/block-env-read.sh
settings.json          permissions + hooks (committed)
settings.local.json    personal overrides (gitignored)
```

Every session loads `security.md` and `git-conventions.md`; touching a file under `src/` adds
`project.md`.

## What belongs here

Only what Claude **cannot infer** — component anatomy, the export wiring, project-specific bans, the
size limits. General Vue 3 / TypeScript / PrimeVue / WCAG craft is not written down; the model
already has it, and restating it costs context on every single file read while diluting the rules
that matter.

Before adding anything, ask: would a competent Vue developer who has never seen this repo get this
wrong? If no, don't write it.

## Rules of maintenance

- **One fact, one file.** Two copies drift, and a contradiction is worse than no rule.
- **Align files to `paths:`.** Two rules with the same glob load together, so split them only by
  responsibility.
- **Verify against the codebase, not memory.** A stale rule is worse than a missing one: it makes
  Claude confidently write code against an API that does not exist. Nothing from the portal's rules
  (`tw:` prefix, `Touch*` primitives, `useComponentContext`, stores, API factories, Makefile targets)
  applies here unless this repo grows it.
- **Never name a project skill after a global one.** `~/.claude/skills/` wins; a shadowed project
  skill never loads and fails silently.
- **Hooks for anything that must be guaranteed.** Rules and `CLAUDE.md` are advisory; hooks run
  whether the model wants them to or not.
