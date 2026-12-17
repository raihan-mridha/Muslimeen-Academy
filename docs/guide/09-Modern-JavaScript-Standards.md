# 09 — Modern JavaScript Standards

## Module System & Imports
- Use native ES modules (`<script type="module" src="/assets/js/..."></script>`).
- Always use **root-absolute paths** for imports (e.g., `import { apiFetch } from "/assets/js/core/api.js";`) so nested routes (`/courses/fiqh/`) resolve identically.
- **Forbidden:** `var`, `eval()`, `new Function()`, `document.write()`, inline `<script>` blocks, inline `onclick`/`onchange` attributes, and `<script type="importmap">`.

## Syntax & Control Flow
- Default to `const`; use `let` only when reassignment is required.
- Use `async`/`await` wrapped in `try`/`catch` for all network and async operations, surfacing clear error states to the user.
- Keep functions small, pure where possible, and early-return to avoid deep nesting.

## DOM Hooks & Event Handling
- **Decouple JS from CSS:** Bind behavior using `data-*` attributes (e.g., `data-action="close-modal"`, `data-feature="course-filter"`), never BEM styling classes.
- **Event Delegation:** Attach listeners to a stable container when handling lists or dynamic items rather than binding per-row listeners.
- **Cleanup & Cancellation:** Use `AbortController` (`signal`) to tear down event listeners on unmount and cancel superseded `fetch()` calls (search, filters, tabs).

## Native Web APIs & JSDoc
- Reach for standard browser APIs before writing helpers: `URL`, `URLSearchParams`, `FormData`, `Intl.DateTimeFormat` / `Intl.NumberFormat`, `IntersectionObserver`, `ResizeObserver`, and `crypto.randomUUID()`.
- Document function parameters, return shapes, and complex objects with **JSDoc** (`@param`, `@returns`, `@typedef`) to preserve strong editor clarity without a build step.
