# Take the more restrictive option whenever security is at stake

Loaded in every session. This package ships into every Touch Stay app, so a hole here is a hole in all
of them. The overall priority order is in `CLAUDE.md`; when two options are defensible, take the more
restrictive one.

- **XSS:** no `v-html` on a prop, slot value or attribute, no `innerHTML`/`outerHTML`, no
  `eval`/`new Function`/string-form timers. A component never turns a consumer-supplied string into
  markup; content that needs markup comes in through a slot.
- **Attribute pass-through:** wrappers forward `$attrs` and props to the PrimeVue component. Never
  build a `href`, `src`, `style` or event handler out of a prop by string concatenation.
- **Secrets:** nothing secret belongs in this repo — the package is public and `dist/` is published
  with sourcemaps. No keys, tokens or internal URLs in source, tests, the playground or comments.
  `VITE_*` values are bundled: public config only. Never read `.env*`.
- **No side effects on import:** a component module does not touch `window`, `document`,
  `localStorage` or the network at module scope, and never sends data anywhere. Consumers import it
  during SSR and in tests.
- **Types as defence:** plugin options and anything read from `inject`, storage or the DOM are
  untrusted — narrow with a guard, no `as T`, no `!`.
- **Errors:** a thrown message names the package (`[@touch-stay/ui-library] …`) and the fix, never a
  consumer's data.
- **Dependencies:** everything a consumer must install is a `peerDependency`; everything else is a
  `devDependency`. A new runtime `dependency` ships to every app — check maintenance, downloads and
  CVEs first, and add nothing for a ten-line utility.
- **Publishing:** never run `pnpm publish` / `npm publish` or bump `version` unless the user asks for
  a release in that message.
