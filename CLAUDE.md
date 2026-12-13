# Touch Stay UI Library

Vue 3 component library published to npm as `@touch-stay/ui-library` and consumed by the Touch Stay
apps. Every component is a `Ts*` wrapper around an **unstyled PrimeVue 4** component, styled through
PrimeVue pass-through options with Tailwind v4 classes and the tokens in `src/theme/`.
Vite (rolldown-vite, library mode, ESM only) · TypeScript 5.9 · Vitest 3 · Node ≥ 24.
Import alias `@/*` → `src/*`.

**Priority: Security > Correctness > Type Safety > Performance > Accessibility > Style.**

This is a public package: every export, prop, slot, emit and CSS token is API that other repos depend
on. Renaming or removing one is a breaking change — say so in the reply and never do it silently.

## Runtime

pnpm (pinned in `packageManager`), run on the host — no Docker, no Makefile. Never npm, yarn or bun.

```bash
pnpm dev            # playground (vite.config.dev.ts)
pnpm build          # type-check + library build into dist/
pnpm type-check     # vue-tsc, tsconfig.build.json — the gate CI runs
pnpm lint           # oxlint + eslint, auto-fix        pnpm lint:ci       # validate only
pnpm format         # prettier --write src/            pnpm format:check  # validate only
pnpm exec vitest run [file]                            # single run; `pnpm test:unit` watches
```

The playground needs `src/dev/DevPlayground.vue`, which is gitignored: copy it from
`src/dev/DevPlayground.template.vue`. Until it exists `pnpm dev` and `pnpm type-check:dev` fail;
`pnpm type-check` excludes `src/dev/` and is unaffected.

Prettier owns layout (semicolons, single quotes, 120 columns, one attribute per line, indented
`<script>`/`<style>`, sorted Tailwind classes, organised imports) — never hand-format against it.

## Definition of done

1. Behaviour covered by a test that was **seen failing first**.
2. `pnpm format` → `pnpm lint:ci` → `pnpm type-check` → `pnpm exec vitest run` all pass.
3. Deliberate shortcuts reported in the reply to the user, never written into the code.

## Where the rules live

`.claude/` is committed and deliberately small. Rules load automatically by path; skills load on
demand.

| File                                             | Loads                                                                             |
| ------------------------------------------------ | --------------------------------------------------------------------------------- |
| `.claude/rules/security.md`                      | every session                                                                     |
| `.claude/rules/git-conventions.md`               | every session — branch names, commit messages, pull requests                      |
| `.claude/rules/project.md`                       | any `src/**/*.{ts,vue,css}` — component anatomy, export wiring, hard bans, limits |
| `.claude/rules/testing.md`                       | spec files — setup facts, clean-file gate, hard bans                              |
| `.claude/skills/review/`                         | `/review`                                                                         |
| `.claude/skills/create-component/`, `fix-issue/` | `/create-component`, `/fix-issue`                                                 |
| `.claude/skills/quality-gates/`, `grill-me/`     | automatically, before "done" and on "grill me"                                    |

Everything not written down is ordinary Vue 3 / TypeScript craft — apply it without being told.
