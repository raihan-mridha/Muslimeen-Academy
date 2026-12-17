# 02 — UI Design & Token System

## Single Source of Truth
- Define **all** design primitives and semantic tokens in `assets/css/tokens.css` inside `@layer tokens`.
- **Zero Hardcoded Magic Values:** Never write raw hex/oklch colors, pixel radii, ad-hoc shadows, or arbitrary font families inside `layout.css`, `components.css`, or page stylesheets. Always reference CSS custom properties (`var(--...)`).

## Token Categories
Organize `assets/css/tokens.css` into clear, semantic groups:
1. **Colors:** `--color-bg`, `--color-surface`, `--color-surface-subtle`, `--color-text`, `--color-text-muted`, `--color-brand`, `--color-brand-hover`, `--color-accent`, `--color-border`, plus status colors (`--color-success`, `--color-warning`, `--color-danger`).
2. **Typography:** `--font-sans`, `--font-display`, `--font-arabic`, fluid or stepped `--text-xs` through `--text-4xl`, and `--leading-tight` / `--leading-base`.
3. **Spacing:** Consistent modular scale (`--space-1` = `0.25rem` up to `--space-16` = `4rem`).
4. **Radii & Elevation:** `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`; `--shadow-sm`, `--shadow-md`, `--shadow-lg`.
5. **Layout & Touch:** `--container-max`, `--header-height`, `--footer-min-height`, `--tap-target-min: 44px`.
6. **Motion & Stacking:** `--duration-fast`, `--duration-base`, `--ease-standard`, `--scale-active`, and `--z-base` / `--z-sticky` / `--z-overlay` / `--z-modal`.

## Brand Customization Workflow
- Keep component CSS bound to **semantic** tokens (e.g., `var(--color-brand)`, `var(--color-surface)`), not raw color names (`--emerald-700`).
- Updating brand colors or typography should require editing only `assets/css/tokens.css` and self-hosted `@font-face` rules.
- Verify WCAG AA contrast on every foreground/background token pair whenever updating the palette.
