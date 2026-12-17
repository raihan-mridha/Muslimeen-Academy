# 03 — App Speed & Native UX

## Instant Navigation
- **Cross-Document View Transitions:** Keep `@view-transition { navigation: auto; }` enabled in `assets/css/reset.css` for smooth MPA page transitions with zero JS overhead.
- **Speculation Rules:** Serve `/speculation.json` via the `Speculation-Rules: "/speculation.json"` header in `_headers` (CSP-safe; no inline `<script type="speculationrules">`).
  - Prefetch internal routes (`/*`) at `eagerness: "moderate"`, strictly excluding `/logout`, `/api/*`, `/admin/*`, and query URLs (`*\?*`).
  - Prerender high-value entry pages (starting with `["/"]`).

## Native Platform Primitives First
Prefer built-in browser elements before writing custom JS widgets:
- **`<dialog>`** with `.showModal()` / `.close()` for modals and confirmations (automatic focus trap, `Esc` dismissal, `::backdrop`).
- **`<details>` / `<summary>`** for FAQs, accordions, and curriculum modules.
- **Popover API (`popover`, `popovertarget`)** for menus, tooltips, and lightweight dropdowns.

## Tactile & Responsive Feedback
- **Micro-Transitions:** Keep hover, focus, disclosure, and state transitions crisp at **`150ms–220ms`** using `transform` and `opacity` (GPU-composited).
- **Press Feedback:** Apply subtle `:active` scale feedback (e.g., `transform: scale(var(--scale-active))`) on buttons and interactive cards.
- **Zero Tap Delay:** Apply `touch-action: manipulation` on interactive controls so mobile taps fire immediately without 300ms double-tap delay.
- **Optimistic UI & Submit Guards:**
  - Disable submit buttons and show inline pending state immediately on form submission to prevent duplicate requests.
  - For fast toggles (bookmarks, lesson completion), update UI optimistically and roll back cleanly with an accessible error message if the request fails.
