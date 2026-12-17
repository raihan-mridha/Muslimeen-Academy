import { jsonResponse } from "./lib/response.js";

/**
 * Muslimeen Academy Cloudflare Worker entry point.
 * Static files are served directly by Cloudflare Static Assets;
 * this Worker runs first only for /api/* and /ws/*.
 */
export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: Fetcher }} env
   * @returns {Promise<Response>}
   */
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return jsonResponse({
        ok: true,
        service: "muslimeen-academy",
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ ok: false, error: "Not found" }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
