---
paths:
  - 'src/**/*.ts'
  - 'src/**/*.vue'
  - 'src/**/*.css'
---

# UI library code follows these repo conventions over Vue, PrimeVue and TypeScript defaults

General Vue 3 / TypeScript / PrimeVue craft is assumed. Below is only what is specific to this repo
or overrides a common default. Security limits live in `security.md`, the definition of done in
`CLAUDE.md`.

## Where code goes

```
src/components/<name>/      one folder per component, kebab-case
  Ts<Name>.vue              the wrapper
  passThroughOptions.ts     all styling
  types.ts                  Props, Emits, Slots
  index.ts                  theme import + named and default export
src/components/shared/      helpers several wrappers use (forwardedSlots.ts) — not a component, not exported
src/composables/            public composables (use*.ts), specs in __tests__/
src/plugin/ui-config.ts     plugin options, defaults, injection key
src/theme/*.css             design tokens (@theme) — palette, typography, layout, effects, motion
src/index.ts                root entry: plugin + every public export
src/components.d.ts         GlobalComponents augmentation
src/dev/                    playground only — never imported by library code, never published
```

## A component is public only when all six places know it

Miss one and it builds but cannot be imported, loses its types, or is not tree-shakeable:

1. `src/components/<name>/index.ts` — `import '@/theme/index.css'` then
   `export { default as Ts<Name>, default } from './Ts<Name>.vue'`
2. `src/index.ts` — import and re-export
3. `src/components.d.ts` — `GlobalComponents` entry
4. `vite.config.ts` — `build.lib.entry.<name>`
5. `package.json` — `exports["./<name>"]` **and** `typesVersions["*"].<name>`
6. `README.md` — "Available components"

## Component anatomy

- A wrapper renders exactly one PrimeVue component with `:unstyled="true"` and
  `:pt="Ts<Name>PassThroughOptions"`. PrimeVue is a peer dependency in unstyled mode: never import a
  PrimeVue theme or preset, never rely on a `p-*` class.
- `types.ts` derives `Props`, `Emits` and `Slots` from the PrimeVue types
  (`ButtonProps` → `Props`), extending them with `&` when the wrapper adds something. The macros take
  them as `defineProps</* @vue-ignore */ Props>()` — the `@vue-ignore` is required, because the Vue
  compiler cannot resolve PrimeVue's imported types into runtime props. Without runtime props
  everything arrives in `$attrs`; forward it (`TsButton.vue` shows the shape).
- Every slot the PrimeVue component exposes is re-exposed under the same name with its slot props
  forwarded. A dropped slot is a silent feature loss for consumers. Forward them with
  `useForwardedSlots` + `<ForwardedSlot>` from `shared/forwardedSlots.ts` (`TsSelect.vue` shows the
  shape): it passes on only the slots the consumer filled, so PrimeVue's `v-if="$slots.x"` branches
  stay off, and it type-checks where `<slot :name="name">` in a `v-for` does not.
- Props, attributes, listeners and `v-model` reach the PrimeVue component by attribute fallthrough:
  the wrapper declares no runtime props, so do not add `v-bind="$attrs"`.
- PrimeVue's form components read `$primevue.config` and **throw at render when the PrimeVue plugin
  is not installed**. The library plugin (`src/index.ts`) installs it in unstyled mode unless the app
  already did. `vitest.setup.ts` installs it for every spec, so a spec cannot catch this — open the
  playground (`pnpm dev`) for every new component.
- **All styling lives in `passThroughOptions.ts`**, typed with `satisfies <Name>PassThroughOptions`.
  No classes on the wrapper's template, no rules in `<style>`. State-dependent classes use the
  `({ props }) => ({ class: [...] })` form.

## Styling

- Tailwind v4, CSS-first, no config file and **no prefix** (`bg-primary`, not `tw:bg-primary`).
- Tokens mirror the variable collections of the Figma file "TS - Owner Portal hub 2026", name for
  name (`button/primary/bg/hover` → `--color-button-primary-bg-hover` → `bg-button-primary-bg-hover`):
  `palette.css` raw colours and opacity · `semantic.css` border/background/text/input/badge/checkbox/
  menu-item colours · `components.css` per-component colours and sizes · `typography.css` text styles ·
  `layout.css` spacing, breakpoints, radii.
- **Components use semantic and component tokens only**, never a palette colour (`bg-teal-500`) and
  never an arbitrary value (`bg-[#3ed9cc]`, `p-[13px]`). A semantic or component token always points
  at another token with `var()`, never at a raw value. Missing token → add it to the matching partial
  with the Figma name; `src/theme/__tests__/tokens.spec.ts` fails on a class whose token is undefined.
- Theme blocks are `@theme static`, so every token is emitted even when no utility uses it.
- Figma's "Desktop (large)" mode is the `@media (width >= 120rem)` override at the bottom of
  `components.css` and `typography.css`; a size token added above gets its override there.
- A token name is public API once released. Add freely; rename or remove only as a breaking change.
- `DEFAULTS.theme` in `src/plugin/ui-config.ts` is not connected to these tokens.
- Icons: Iconify utilities (`iconify-[set--name]`) or Prime Icons; no inline SVG copies.
- Every interactive part keeps a visible focus style — `focus:outline-none` only next to a
  `focus:ring-*` / `focus-visible:` replacement.

## Hard bans

- **No comments.** No JSDoc, no "why" notes, no `TODO`/`FIXME`, no banners, no commented-out code.
  If something needs explaining, the naming or the structure is wrong — extract a named variable,
  split the function, name the constant. Only a directive a tool executes survives
  (`/* @vue-ignore */`, `// @vitest-environment node`). The comments already in the repo are debt,
  not precedent: don't add to them, drop stale ones in blocks you rewrite.
- New type or lint suppressions: `@ts-ignore`, `@ts-expect-error`, `eslint-disable*`,
  `oxlint-disable*`. Fix the type or the code.
- `interface` — use `type`. The one exception is module augmentation (`GlobalComponents`), which
  only merges as an `interface`.
- `any`, and non-null `!`.
- `reactive()` — `ref` / `shallowRef` only.
- Options API, mixins, `this.*` in components.
- `console.log` / `debugger` in `src/`.
- Importing from `src/dev/` in library code, or importing anything that is not `vue`, `primevue/*` or
  a relative/`@/` path — a new runtime import changes what consumers must install.
- Runtime imports stay per-component: `primevue/button`, not `primevue`. The barrel pulls the whole
  library into a consumer's bundle; only an `import type` may use it.

## SFC shape

`<script setup lang="ts">` → `<template>` → `<style scoped>`, nothing else.

Inside setup: imports → local types → `defineOptions` → `defineModel` → `defineProps` → `defineEmits`
→ `defineSlots` → composables/`inject` → state → `computed` → `watch` → lifecycle → functions →
`defineExpose`.

## Limits

Function 60 lines · composable/util 200 · component 300 · cyclomatic complexity 10. Over the limit
means a responsibility is hiding inside another one — split it.
