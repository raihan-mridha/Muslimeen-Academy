# 08 — CSS Standards & BEM Architecture

## Cascade Layers (`@layer`)
- Line 1 of `assets/css/reset.css` establishes the global cascade order:
  ```css
  @layer reset, tokens, layout, components, features, pages, utilities;
  ```
- Wrap all stylesheets in their matching `@layer`.
- **Zero `!important`:** Solve specificity through `@layer` ordering and flat BEM selectors, never `!important`.

## Strict BEM Naming
- Format: `.block`, `.block__element`, `.block--modifier`, `.block__element--modifier`.
- Keep class names semantic to the UI component, not visual hacks.
- Decouple styling from JavaScript: never query `.block__element` in JS when a `data-*` attribute belongs there.

## Modern CSS Features
- **Native Nesting:** Allowed up to **2–3 levels max** (primarily for pseudo-classes, media/container queries, and tightly scoped states).
- **Container Queries (`@container`):** Prefer `@container` over viewport `@media` for reusable cards, sidebars, and widgets.
- **Logical Properties (RTL / Arabic Ready):** Use `margin-inline`, `padding-block`, `inset-inline-start`, `border-inline-end`, `inline-size`, `block-size`, and `text-align: start` so English (LTR) and Arabic (RTL) layouts mirror effortlessly.
- **Viewport & Scroll Polish:**
  - Use `dvh` / `svh` instead of `100vh` for full-height sections on mobile.
  - Keep `scrollbar-gutter: stable` and `overflow-x: clip` (never `overflow-x: hidden` on `body` when `position: sticky` is used).
  - Use `text-wrap: balance` on headings and `text-wrap: pretty` on body copy.

## Mobile, Motion & Icon Rules
- Respect `@media (prefers-reduced-motion: reduce)` by disabling non-essential motion.
- Use `-webkit-tap-highlight-color: transparent` and rely on explicit `:active` / `:focus-visible` states.
- Guard hover-only effects inside `@media (hover: hover) and (pointer: fine)` so touch devices never get stuck hover states.
- Enforce **`16px` (`1rem`) minimum `font-size`** on mobile inputs, textareas, and selects to prevent automatic iOS Safari zoom.
- Enforce **`44×44px` minimum tap targets** for buttons, links in nav/bars, and icon controls.
- **No Complex AI-Drawn SVGs:** Use crisp, minimal geometric icons (`<= 24px` UI icons) or real WebP/AVIF photography/artwork — never generate intricate multi-path SVG illustrations inline.
