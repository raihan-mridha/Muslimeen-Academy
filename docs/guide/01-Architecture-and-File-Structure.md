# 01 — Architecture & File Structure

## Core Philosophy
- **Zero-Build Native Stack:** Pure semantic HTML5, modern CSS, and native ES modules (`<script type="module">`). No bundlers, transpilers, React, Vue, or Tailwind.
- **Flat Root Static Layout:** Serve static files directly from the repository root (`"directory": "."` in `wrangler.jsonc`). Never create a `public/` folder.
- **Strict `.assetsignore` Hygiene:** Every backend, config, or doc path at the root (`src`, `docs`, `AGENTS.md`, `CONTRACTS.md`, `wrangler.jsonc`, `.dev.vars`, `.git`, `.gitignore`, `.wrangler`) must stay listed in `.assetsignore` so Cloudflare never serves it publicly.

## Directory Layout
```text
/
├── index.html                 # Clean root pages (plus /courses/index.html, 404.html, etc.)
├── _headers                   # Security headers, CSP, immutable font/image caching
├── speculation.json           # CSP-safe prefetch & prerender rules
├── wrangler.jsonc             # Cloudflare Worker + Static Assets config
├── .assetsignore              # Excludes private/backend paths from static serving
├── AGENTS.md                  # AI entry index
├── CONTRACTS.md               # Live schema, API, and hook registry
├── docs/guide/                # Architecture & coding standards (01–10)
├── assets/
│   ├── css/                   # reset.css, tokens.css, layout.css, components.css, pages/
│   ├── js/                    # Components, page scripts, and lazy features/ when needed
│   ├── fonts/                 # Self-hosted WOFF2 fonts (immutable cached)
│   └── img/                   # WebP/AVIF images under 150 KB (immutable cached)
└── src/
    ├── worker.js              # Thin Worker entry router
    ├── lib/                   # Shared backend helpers (response.js, auth.js, etc.)
    ├── db/                    # schema.sql + migrations/ (when D1 is added)
    └── features/              # Heavy backend domain modules (only when needed)
```

## File Size Budgets
- **Target:** `< 25 KB` per file.
- **Hard Max:** `60 KB` per file.
- Split oversized CSS by page/feature and JS into focused modules before crossing 25 KB.

## Shared Shell Components (Light DOM)
- Use Light-DOM custom elements (`<site-header>`, `<site-footer>`) so global styles, cascade layers, and tokens apply cleanly without Shadow DOM duplication.
- Reserve explicit `min-height` (via tokens in `layout.css`) on `<site-header>` and `<site-footer>` to eliminate Cumulative Layout Shift (CLS) while scripts upgrade.

## YAGNI Guardrail
- Do **not** create `bus.js`, `state.js`, `features/`, or empty utility folders prematurely.
- Add shared infrastructure only when two or more real screens/modules genuinely need it.
