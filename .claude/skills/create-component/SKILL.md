---
name: create-component
description: Scaffold a new Ts* component wrapping an unstyled PrimeVue component, wired into every export
disable-model-invocation: true
---

# Create component: $ARGUMENTS

## Workflow

1. **Name it** — folder kebab-case (`input-text`), component `Ts<PascalCase>` (`TsInputText`),
   matching the PrimeVue component it wraps. Read that component's props, slots, emits and
   pass-through sections from `node_modules/primevue/<name>/index.d.ts` before writing anything.
2. **Create the folder**, using `src/components/button/` as the reference:
   ```
   src/components/<name>/
   ├── Ts<Name>.vue
   ├── passThroughOptions.ts
   ├── types.ts
   ├── index.ts
   └── __tests__/Ts<Name>.spec.ts
   ```
3. **Write the spec first** and see it fail — what it asserts is in `.claude/rules/testing.md`.
4. **Implement** — `types.ts` from the PrimeVue types, styling only in `passThroughOptions.ts` with
   theme tokens, every PrimeVue slot re-exposed in the wrapper.
5. **Wire all six places** (`.claude/rules/project.md`): the component's `index.ts`, `src/index.ts`,
   `src/components.d.ts`, `vite.config.ts` `build.lib.entry`, `package.json` `exports` and
   `typesVersions`, README "Available components".
6. **Show it in the playground** — add a usage to `src/dev/DevPlayground.vue` (gitignored; copy it
   from `DevPlayground.template.vue` if missing).
7. **Run the gates:**
   ```bash
   pnpm format && pnpm lint:ci && pnpm type-check && pnpm exec vitest run
   pnpm build   # then confirm dist/<name>.js and dist/components/<name>/index.d.ts exist
   ```

## Rules

- One PrimeVue component per wrapper; `:unstyled="true"`, no PrimeVue theme
- No new runtime dependency — if the PrimeVue component needs one, stop and ask
- Missing design token → add it to the matching `src/theme/*.css` partial, never an arbitrary value
- Do not bump `version` or publish
