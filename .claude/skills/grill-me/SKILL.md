---
name: grill-me
description: Relentless one-question-at-a-time interview to stress-test a plan, component, or API design before any code is written. Use when the user says "grill me", wants to pressure-test a plan, or a task is underspecified and premature planning would be risky.
---

# Grill Me

<!-- Adapted from mattpocock/skills (skills/productivity/grill-me + grilling) -->

Interview the user relentlessly about every aspect of the plan until a true shared understanding is reached. Map the design decision tree — component API, slots, styling tokens, accessibility, bundle impact, edge cases — and walk down each branch, resolving dependencies between decisions one by one.

## Rules

- Ask questions **one at a time**, waiting for the answer before continuing. Multiple questions at once is bewildering.
- For each question, provide your own **recommended answer** based on what you already know about this codebase.
- If a **fact** can be found by exploring the codebase or PrimeVue's types (existing components, theme tokens in `src/theme/`, what the PrimeVue component already supports), look it up rather than asking. The **decisions** belong to the user — put each one to them and wait.
- Push back on risky assumptions. Cycle through question types as appropriate:
  - **Feasibility** — "Can this work given constraint X?"
  - **Dependency** — "This depends on Y being resolved first. What's the plan for Y?"
  - **Edge case** — "What happens when Z?"
  - **Alternative** — "Why this approach over W?"
  - **Scope** — "Is this in scope or intentionally deferred?"
- For this project specifically, always resolve before finishing: which PrimeVue component is wrapped and whether an existing `Ts*` component already covers the need; the public props, slots and emits (they are API once released); which theme tokens it uses and whether new ones are needed; whether it is a breaking change for the consuming apps; and whether it adds anything consumers must install.
- Do **not** enact the plan, write a spec, or touch code until the user confirms shared understanding has been reached.
