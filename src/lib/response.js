/**
 * Build a secure, non-cached JSON response for Worker API endpoints.
 *
 * @param {unknown} data - Serializable JSON payload.
 * @param {number} [status=200] - HTTP status code.
 * @param {HeadersInit} [extraHeaders] - Optional additional response headers.
 * @returns {Response}
 */
export function jsonResponse(data, status = 200, extraHeaders = {}) {
  const headers = new Headers(extraHeaders);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cache-Control", "no-store");

  return new Response(JSON.stringify(data), { status, headers });
}
