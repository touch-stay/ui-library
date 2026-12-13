---
name: fix-issue
description: Fix a bug or issue with full investigation and verification
disable-model-invocation: true
---

# Fix Issue: $ARGUMENTS

## Workflow

1. **Understand the issue** — Read the description, identify the affected component or composable,
   and find out which consuming app reported it and on which package version
2. **Search memory** — Check for prior work, known patterns, or related fixes
3. **Investigate root cause** — Read the wrapper, its `passThroughOptions.ts` and the PrimeVue
   component's types. Decide whether the bug is in this library, in PrimeVue, or in how the consumer
   uses it — only the first is fixed here
4. **Reproduce it in a spec** — a failing test first; the playground (`pnpm dev`) for anything visual
5. **Plan the fix** — Enter plan mode if the fix touches multiple files. State your approach before
   coding
6. **Implement** — Make the minimal change necessary. Stay within scope. Follow project conventions
   from CLAUDE.md
7. **Verify** — Run the quality gates:
   ```bash
   pnpm format
   pnpm lint:ci
   pnpm type-check
   pnpm exec vitest run
   ```
8. **Report** — Summarize what was wrong, what you changed, and whether consumers must change
   anything

## Rules

- Fix the root cause, not the symptom
- Minimal change — only touch what's necessary
- A fix never changes a public prop, slot, emit, token or export name; if it has to, stop and ask
- Never break existing tests
- If the fix feels hacky, stop and find the elegant solution
- If unclear, ask — don't guess
