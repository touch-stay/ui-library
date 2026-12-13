---
name: quality-gates
description: MANDATORY hard gate before presenting any src/ change as done, complete, or ready. Enforces the strict pipeline type-check → lint/format → unit tests → build; a failing gate blocks "done". Apply at the end of every implementation task, bug fix, or refactor — and whenever tempted to summarize work as finished.
---

# Quality Gates

Code is **not done** until every gate passes. Compiler, linter, and test output override your own judgment about whether the code "looks correct". Never present work as complete, and never commit, while any gate fails.

## The pipeline (strict order, stop at first failure)

```bash
pnpm type-check        # Gate 1 — vue-tsc, tsconfig.build.json
pnpm lint:ci           # Gate 2 — oxlint + eslint, no auto-fix
pnpm format:check      # Gate 3 — prettier validation
pnpm exec vitest run   # Gate 4 — Vitest single run (CI does NOT run this; you must)
pnpm build-only        # Gate 5 — only when exports, vite.config.ts or package.json changed
```

Fix-ups may use `pnpm lint` / `pnpm format` (auto-fix variants), but the gate that counts is the validating run above.

## Non-negotiables

- A gate failure means **fix the code**, then re-run the failed gate _and every gate after it_.
- **Forbidden bypasses** — these never count as fixing a gate:
  - deleting, skipping (`it.skip`, `describe.skip`), or weakening a failing test so it passes
  - `@ts-ignore`, `@ts-expect-error`, `any`, or unsafe `as` casts to silence type errors
  - eslint/oxlint `disable` comments to silence lint errors
  - narrowing the test run to hide failures elsewhere
  - `git commit --no-verify`
- If a gate fails for a **pre-existing** reason unrelated to the change, say so explicitly with the output — do not silently absorb or ignore it.
- Report gate results honestly: paste the failing output when something fails; state plainly when all gates pass.

## Known environment quirks

- `pnpm test:unit` starts Vitest in watch mode when run in a terminal — use `pnpm exec vitest run` for a single run.
- `pnpm type-check:dev` and `pnpm dev` fail with `Cannot find module './DevPlayground.vue'` until `src/dev/DevPlayground.vue` is copied from `DevPlayground.template.vue`. That is setup, not a regression; `pnpm type-check` is the gate.
- Spec files are excluded from `pnpm type-check`, so a type error in a spec only shows when the spec runs or in the editor.
