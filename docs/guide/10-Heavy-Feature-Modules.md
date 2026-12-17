# 10 — Heavy Feature Modules

## When to Create a Feature Module
Use a dedicated feature module only for substantial interactive domains (e.g., Quran/audio player, live classroom, quiz engine, course builder, admissions dashboard). Simple UI enhancements belong in small, focused scripts.

## Self-Contained Structure
Mirror frontend and backend boundaries cleanly:
- **Frontend:** `assets/js/features/<name>/` (e.g., `index.js`, `view.js`, `api.js`) + optional feature CSS in `@layer features`.
- **Backend:** `src/features/<name>/` (e.g., `routes.js`, `queries.js`, `validators.js`).

## Lazy Loading via `[data-feature]`
- Mark the root container in HTML: `<section data-feature="quiz-engine" data-course-id="101">`.
- Bootstrapping code scans for `[data-feature]` elements and dynamically loads each feature with native `import(\`/assets/js/features/\${name}/index.js\`)` **only** when that feature exists on the page.
- Zero bytes of heavy feature JS should download on pages that do not use it.

## Lifecycle Contract: `mount(rootEl, ctx)`
Every feature entry point exports a clean lifecycle function:
```js
/**
 * @param {HTMLElement} rootEl
 * @param {{ signal: AbortSignal, bus?: EventTarget }} ctx
 * @returns {(() => void) | void}
 */
export function mount(rootEl, ctx) {
  // Attach listeners with { signal: ctx.signal }
  // Return optional cleanup function if needed
}
```
- Scope all DOM queries inside `rootEl` (`rootEl.querySelector(...)`), never global `document` lookups when avoidable.

## Zero Cross-Feature Imports & On-Demand Event Bus
- **Never** import directly from `features/a/` inside `features/b/`.
- If two independent features genuinely need to coordinate on the same page, introduce `assets/js/core/bus.js` (a tiny `EventTarget` wrapper) **only when needed**, dispatch `CustomEvent` messages through `ctx.bus`, and register every event name + payload shape in `CONTRACTS.md`.
