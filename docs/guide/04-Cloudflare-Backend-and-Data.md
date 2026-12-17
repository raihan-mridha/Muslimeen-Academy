# 04 — Cloudflare Backend & Data

## Worker Architecture
- **Static First:** In `wrangler.jsonc`, keep `run_worker_first` strictly scoped to `["/api/*", "/ws/*"]`. Never set `run_worker_first: true` or `"/*"`, so static pages and assets serve directly from Cloudflare's edge cache without invoking the Worker.
- **Thin Entry Router:** Keep `src/worker.js` concise. Route `/api/*` and `/ws/*` to focused handlers in `src/features/<name>/` or `src/routes/`, and delegate everything else to `env.ASSETS.fetch(request)`.
- **Standard JSON Helper:** Always return API responses via `src/lib/response.js` (`jsonResponse`), which enforces:
  - `Content-Type: application/json; charset=utf-8`
  - `X-Content-Type-Options: nosniff`
  - `Cache-Control: no-store`

## D1 Database Rules
- **Parameterized Queries Only:** Always use `env.DB.prepare("SELECT ... WHERE id = ?").bind(id)`. Never interpolate user input into SQL strings.
- **Schema & Migrations:** Store sequential numbered migrations in `src/db/migrations/` (e.g., `0001_init.sql`, `0002_courses.sql`) and keep `src/db/schema.sql` updated as the clean snapshot of the current schema.
- Document every table and column change in `CONTRACTS.md`.

## R2 Media Uploads
- Validate file MIME type, extension, and max byte size server-side before storing.
- Generate collision-free UUID object keys (`crypto.randomUUID()`) rather than trusting user filenames.
- Stream request bodies (`request.body`) directly to R2 (`env.BUCKET.put(key, request.body, ...)`) instead of buffering large files in Worker memory.

## Real-Time Rooms (Durable Objects)
- Route live interactive sessions through `/ws/*` to Durable Objects using the **WebSocket Hibernation API** (`ctx.acceptWebSocket(server)`, `webSocketMessage`, `webSocketClose`) to minimize idle billing and scale cleanly.

## Dynamic Public SEO Routes
- When a public page needs dynamic database-backed `<title>`, meta description, or Open Graph tags (e.g., `/courses/:slug`), serve the static HTML template via `env.ASSETS.fetch()` and inject tags on the fly with `HTMLRewriter`.
