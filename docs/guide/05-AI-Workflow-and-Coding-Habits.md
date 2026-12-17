# 05 — AI Workflow & Coding Habits

## Vertical Slices Over Half-Built Layers
- Deliver complete, testable vertical slices (HTML + CSS + JS + API route + `CONTRACTS.md` update) rather than scattering unused abstractions across folders.
- Verify every path, import, and API contract works end-to-end before moving to the next feature.

## Inspect Before Editing
- Always list and inspect the exact target file(s) before making edits.
- **Edit In Place:** Update existing files cleanly. Never create shadow copies like `styles-new.css`, `app-v2.js`, or `index-old.html`.
- **Zero Dead Code:** When replacing a component, rule, or endpoint, delete every obsolete selector, function, HTML hook, and contract entry immediately.

## Contract & Index Discipline
- Keep `CONTRACTS.md` synced every time you add, rename, or remove:
  - D1 tables or columns
  - `/api/*` or `/ws/*` endpoints and JSON shapes
  - `[data-feature]` hooks or `CustomEvent` names
- Update `AGENTS.md` and `.assetsignore` if you introduce any new top-level file or folder.

## Zero Manual Cache-Busting
- Never add `?v=1`, `?v=2026`, or hash query strings to `<link>` or `<script>` tags.
- Cloudflare Static Assets automatically handles `ETag` revalidation for HTML, CSS, and JS, while `_headers` applies `immutable` caching to fonts and images.

## Browser DevTools Verification
Before declaring any UI or backend task complete, verify via DevTools:
1. **Console:** Zero uncaught errors, CSP violations, or broken module imports.
2. **Network:** All assets return `200`/`304`, API calls return expected status + `Cache-Control: no-store`, and no unexpected 404s occur.
3. **Layout / Responsive:** Test mobile (~375px), tablet, and desktop widths plus keyboard focus navigation.
