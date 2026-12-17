# 06 — Security & Auth Protection

## Server-Side Authority
- Enforce authentication and role/ownership checks (`student`, `instructor`, `admin`) server-side on every protected `/api/*` and `/ws/*` route.
- Never rely on hidden UI elements, client-side flags, or localStorage to protect data or actions.

## Sessions & Cookies
- Store session tokens in cookies with `HttpOnly; Secure; SameSite=Lax; Path=/`.
- Hash session tokens or passwords with strong cryptographic primitives (Web Crypto / salted hashes); never store plaintext secrets or passwords in D1.

## CSRF Protection
- Never perform state-changing actions (`logout`, enrollment, updates, deletes) via `GET` requests. Always use `POST`, `PUT`, `PATCH`, or `DELETE`.
- Verify `Origin` (matching the site's origin) and/or `Sec-Fetch-Site` (`same-origin`) on all mutating `/api/*` requests.

## XSS & Content Security Policy
- Render untrusted or dynamic text with `textContent`, `createElement`, or `document.createTextNode` — never `innerHTML` with unescaped user input.
- Respect the strict CSP in `_headers`:
  - No inline `<script>` tags, no `onclick="..."` HTML attributes, no `eval()`, and no external third-party scripts unless explicitly approved and added to `_headers`.
  - Keep `frame-ancestors 'none'` and `X-Frame-Options: DENY` to block clickjacking.

## Public Form & Bot Protection
- Protect public-facing forms (signup, contact, admissions inquiries, password reset) with **Cloudflare Turnstile** and verify the token server-side before processing.

## Secrets & Repo Exposure
- Store API keys, signing secrets, and Turnstile secret keys only in **Cloudflare Worker Secrets** (`wrangler secret put`) and local `.dev.vars` (git-ignored and `.assetsignore`-blocked).
- Keep `.assetsignore` updated so backend source, migrations, docs, and config files can never be downloaded as static assets.
