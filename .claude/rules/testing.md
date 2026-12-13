---
paths:
  - 'src/**/__tests__/**'
  - 'src/**/*.spec.ts'
  - 'src/**/*.test.ts'
  - 'vitest.setup.ts'
  - 'vitest.config.ts'
---

# Specs test what a consumer can observe, and pass alone and inside the suite

Specs live in `src/**/__tests__/` next to the source, named `<source>.spec.ts`. Vitest 3, jsdom,
`@vue/test-utils`. `__tests__/` is excluded from `pnpm type-check` and from CI, so a spec is only
verified by running it.

## Already set up in `vitest.setup.ts` — do not repeat

The PrimeVue plugin is installed globally (`config.global.plugins = [PrimeVue]`), so a `Ts*`
component mounts without extra setup. The Touch Stay plugin is **not** installed: a unit that calls
`useLibraryConfig()` gets the config through `global.provide` with `TS_UI_KEY`
(`useLibraryConfig.spec.ts` shows the shape).

## Clean the file before you change it

Applies to any edit of a spec. The cleanup is its own finished, green step before the first RED.

1. Run the untouched file: `pnpm exec vitest run <spec> --sequence.shuffle.tests`
2. It is clean when every test passes alone and in shuffled order, and the output has no `stderr |`
   or `stdout |` block and no `Not implemented:` line. A `[Vue warn]` means the component rendered
   differently from what the assertions assume, so its green proves less than it looks.
3. Fix what fails on the test side only — stub, provide, or silence an expected warning with a
   scoped `vi.spyOn(console, 'warn')` that the test also asserts on. Assertions stay unchanged.
4. A test red at baseline is never skipped, deleted or weakened. Broken setup: fix it. Wrong
   production code: stop and report it to the user before any other change.
5. The cleanup is a change group of its own, never mixed into the feature diff.

## What a component spec asserts

The wrapper's contract, through the rendered DOM — not PrimeVue's internals:

- each prop the wrapper styles on produces its classes on the right element (`severity`, `link`,
  `disabled`…);
- every re-exposed slot renders its content and receives its slot props;
- emits reach the consumer; attributes and listeners passed to the wrapper land on the root element.

## Hard bans

1. **Never add to `vitest.setup.ts`.** A global mock or plugin lands in every spec. Set it up in the
   spec that needs it.
2. **Never rely on file order, and never let a mock implementation cross a test.**
   `vi.clearAllMocks()` clears call history only. Put the default in the `vi.fn(impl)` argument,
   override it inside the test that needs it, and `mockReset()` that mock in `beforeEach`.
3. **Never mount to test logic.** Pure functions (`createLibraryConfig`, a pass-through `root`
   callback) are called directly, in a file that declares `// @vitest-environment node` on line 1.
4. **Never assert existence where the value is the behaviour.** `expect(attributes('disabled'))
.toBeDefined()` passes for any value; assert the value.
5. **Never snapshot a whole component.** A class reorder by Prettier's Tailwind plugin rewrites the
   snapshot and hides the one change that mattered. Assert the specific classes.
6. **Never stub the PrimeVue component under the wrapper** — the wrapper has no behaviour without it.

Spies on globals and fake timers are undone in `afterEach` with `vi.restoreAllMocks()` and
`vi.useRealTimers()`.

## Relaxed in test files only

Magic strings and numbers as fixtures · `defineComponent` + `h()` host components.
