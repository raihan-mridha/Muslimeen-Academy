# CONTRACTS.md — Muslimeen Academy

Single source of truth for database tables, `/api/*` payloads, and frontend `data-feature` / `CustomEvent` contracts.
**Rule:** Update this file in the same commit whenever any route, schema, or hook changes.

---

## 1. D1 Database Schema (`src/db/schema.sql`)
_No D1 tables created yet. Add each table, primary key, and key columns here as numbered migrations are added in `src/db/migrations/`._

| Table | Key Columns | Notes |
| :--- | :--- | :--- |
| _(none yet)_ | — | — |

---

## 2. API Routes (`/api/*`)
All JSON responses use `src/lib/response.js` (`Content-Type: application/json; charset=utf-8`, `X-Content-Type-Options: nosniff`, `Cache-Control: no-store`).

| Method & Path | Auth | Request Shape | Response Shape |
| :--- | :--- | :--- | :--- |
| `GET /api/health` | Public | None | `200`: `{ "ok": true, "service": "muslimeen-academy", "timestamp": "<ISO-8601>" }` |
| `* /api/*` (unmatched) | Public | Any | `404`: `{ "ok": false, "error": "Not found" }` |

---

## 3. Frontend Hooks (`data-*`) & Custom Events
Interactive controls bind exclusively to `data-*` attributes (never BEM styling classes).

| Hook / Attribute | Type | Module Path | Behavior / Notes |
| :--- | :--- | :--- | :--- |
| `data-action="open-dialog"` + `data-dialog-target` | DOM Hook | `/assets/js/pages/home.js` | Opens matching `<dialog data-dialog="search\|menu">` via `.showModal()` |
| `data-action="close-dialog"` | DOM Hook | `/assets/js/pages/home.js` | Closes parent `<dialog>` |
| `data-search-input` / `data-search-results` / `data-search-empty` | DOM Hook | `/assets/js/pages/home.js` | Live client-side filter inside search `<dialog>` |
| `data-tabs="about"` + `data-tab-target` / `data-tab-panel` | DOM Hook | `/assets/js/pages/home.js` | Accessible 3-tab switcher (`About Us` / `Our Mission` / `Our Vision`) |
| `data-form="newsletter"` + `data-submit-btn` / `data-form-status` | DOM Hook | `/assets/js/pages/home.js` | Client-side validation and submit state for footer newsletter form |
