# AGENTS.md — Muslimeen Academy

Zero-build web app running on Cloudflare Workers with Static Assets (HTML5, modern CSS, native ES modules).

## Non-Negotiable Rules
- **Flat Root Layout:** Static HTML and `assets/` live at the repository root (`"directory": "."`). Never create a `public/` folder.
- **Sync `.assetsignore`:** Every new backend, private, or documentation file/folder at root must be added to `.assetsignore`.
- **No Cache-Busting Query Strings:** Never append `?v=` to CSS/JS URLs. Rely on Cloudflare automatic `ETag` revalidation for HTML/CSS/JS and immutable headers for fonts/images.
- **Keep Files Lean:** Target **< 25 KB** per file (hard max **60 KB**). Split cleanly before crossing limits.
- **Edit In Place & Delete Dead Code:** Modify existing files directly; never leave duplicate `*-v2` files or orphaned CSS/JS/HTML.
- **Sync Contracts:** Update `CONTRACTS.md` whenever D1 schemas, `/api/*` payloads, `data-feature` hooks, or `CustomEvent` names change.
- **Zero Build Tools:** No React, Vue, Tailwind, TypeScript compilation, bundlers, or `importmap`.

## Reading Guide (Load Only 1–3 Relevant Files Per Task)
Always check `CONTRACTS.md` when touching APIs, database tables, or JS feature hooks.

| File | Load When Working On |
| :--- | :--- |
| `CONTRACTS.md` | API routes, D1 schemas, `data-feature` hooks, custom events |
| `docs/guide/01-Architecture-and-File-Structure.md` | New pages, layout shells, `<site-header>`/`<site-footer>`, folder layout |
| `docs/guide/02-UI-Design-and-Token-System.md` | Colors, typography, spacing, shadows, `assets/css/tokens.css` |
| `docs/guide/03-App-Speed-and-Native-UX.md` | View Transitions, Speculation Rules, optimistic UI, `<dialog>`/Popover |
| `docs/guide/04-Cloudflare-Backend-and-Data.md` | `src/worker.js`, D1 migrations, R2 uploads, Durable Objects, `HTMLRewriter` |
| `docs/guide/05-AI-Workflow-and-Coding-Habits.md` | Vertical slices, editing discipline, DevTools debugging |
| `docs/guide/06-Security-and-Auth-Protection.md` | Auth, cookies, CSRF, XSS, Turnstile, Worker Secrets, CSP |
| `docs/guide/07-SEO-Accessibility-and-Maintenance.md` | Metadata, Open Graph, `sitemap.xml`, images, landmarks, WCAG AA |
| `docs/guide/08-CSS-Standards-and-BEM-Architecture.md` | BEM, `@layer`, logical properties (RTL/Arabic), mobile polish |
| `docs/guide/09-Modern-JavaScript-Standards.md` | Native ES modules, `data-*` hooks, `AbortController`, Web APIs, JSDoc |
| `docs/guide/10-Heavy-Feature-Modules.md` | Lazy-loaded `features/<name>/` modules and `mount(rootEl, ctx)` |
