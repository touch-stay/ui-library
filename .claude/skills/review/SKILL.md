---
name: review
description: Review code changes for correctness, security, and project conventions
disable-model-invocation: true
---

# Code review: $ARGUMENTS

**Security > Correctness > Type Safety > Performance > Accessibility > Style.**

Load `.claude/rules/security.md` and `.claude/rules/project.md` first — they hold the project facts
this checklist assumes. Skip anything Prettier, Oxlint, ESLint or `vue-tsc` already catches; that is
noise, not review.

## Security (non-negotiable)

- [ ] No `v-html`, `innerHTML`, `eval`, `new Function`, string-form timers
- [ ] No `href` / `src` / `style` / handler assembled from a prop by string concatenation
- [ ] No keys, tokens or internal URLs anywhere — source, specs, playground
- [ ] No `window` / `document` / storage / network access at module scope
- [ ] No new runtime `dependency`; consumer-side requirements are `peerDependencies`

## Public API (this is a published package)

- [ ] No export, prop, slot, emit, CSS token or subpath removed or renamed without a `!` commit and a
      `BREAKING CHANGE:` footer
- [ ] A new component is wired in all six places (`project.md`): its `index.ts`, `src/index.ts`,
      `src/components.d.ts`, `vite.config.ts` entry, `package.json` `exports` + `typesVersions`,
      README
- [ ] Runtime imports are per-component (`primevue/button`), never the `primevue` barrel
- [ ] Nothing in library code imports from `src/dev/`

## Correctness

- [ ] Every changed behaviour has a test that would fail if it broke
- [ ] Every slot of the wrapped PrimeVue component is re-exposed with its slot props
- [ ] Props and `$attrs` both reach the PrimeVue component; listeners are not dropped or doubled
- [ ] Every listener, timer, observer released in `onUnmounted` / `onScopeDispose`
- [ ] `watch` and lifecycle hooks registered synchronously, not after an `await`

## Project conventions

- [ ] `:unstyled="true"` and `:pt` on the wrapped component; no PrimeVue theme, no `p-*` class
- [ ] All styling in `passThroughOptions.ts` with `satisfies`; none in the template or `<style>`
- [ ] Design tokens only — no arbitrary Tailwind values; a brand colour changed in both
      `palette.css` and `ui-config.ts`
- [ ] Focus stays visible on every interactive part; icon-only controls have an accessible name
- [ ] No `interface` (module augmentation aside), no `any`, no `!`, no new suppressions
- [ ] **No comments, JSDoc or commented-out code added**
- [ ] Function ≤ 60 lines, composable ≤ 200, component ≤ 300, cyclomatic ≤ 10

## Gates

```bash
pnpm format:check && pnpm lint:ci && pnpm type-check && pnpm exec vitest run
```

## Output

One numbered finding per issue, anchored to `file:line`, written in English:

```
**[SEVERITY]** `path/to/file.vue:42`
What: [the defect in one sentence]
Why:  [concrete failure — inputs/state → wrong result]
Fix:  [the change]
```

**CRITICAL** security or a silent breaking change · **ERROR** broken behaviour, missing export
wiring, missing cleanup, type-safety hole · **WARNING** performance, a11y gap, convention drift.

Close with a one-line verdict per dimension (security, public API, correctness, conventions) and the
count. Report only findings you verified against the current code — a plausible-sounding finding that
doesn't reproduce costs more than silence.
