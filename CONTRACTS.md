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

## 3. Frontend Hooks (`data-feature`) & Custom Events
_No interactive features mounted yet. Register every `[data-feature]` entry point and `CustomEvent` name here before wiring._

| Hook / Event | Type | Module Path | Payload / Notes |
| :--- | :--- | :--- | :--- |
| _(none yet)_ | — | — | — |
