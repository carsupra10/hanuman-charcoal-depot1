import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

const securityHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy":
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self' https://sovo-website.strucureo.space https://sovocommunity.com https://*.sovocommunity.com; form-action 'self' https://wa.me; img-src 'self' data: https://res.cloudinary.com https://houseofcharcoal.co.uk; media-src 'self' https://res.cloudinary.com https://houseofcharcoal.co.uk; font-src 'self' https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self' 'unsafe-inline'; connect-src 'self'; upgrade-insecure-requests",
};

function cachePolicyFor(request: Request): { browser: string; cdn?: string } {
  const method = request.method.toUpperCase();
  const path = new URL(request.url).pathname;

  // This project currently has no write API. Keep any future mutation/API route
  // out of shared caches by default instead of relying on route authors to remember.
  if (method !== "GET" && method !== "HEAD") return { browser: "no-store" };
  if (path.startsWith("/api/")) return { browser: "no-store" };

  // Vite emits fingerprinted build assets: safe for long-lived immutable caching.
  if (path.startsWith("/assets/")) {
    const immutable = "public, max-age=31536000, immutable";
    return { browser: immutable, cdn: immutable };
  }

  // Public product images use stable filenames, so use bounded caching with
  // revalidation rather than immutable caching.
  if (path.startsWith("/images/")) {
    const images = "public, max-age=604800, stale-while-revalidate=86400";
    return { browser: images, cdn: images };
  }

  if (path === "/robots.txt" || path === "/sitemap.xml") {
    const discovery = "public, max-age=3600, stale-while-revalidate=86400";
    return { browser: discovery, cdn: discovery };
  }

  // SSR documents should revalidate; do not let an edge cache serve stale HTML.
  if (!/\.[a-z0-9]+$/i.test(path)) {
    return { browser: "public, max-age=0, must-revalidate", cdn: "no-store" };
  }

  const publicFile = "public, max-age=86400, stale-while-revalidate=604800";
  return { browser: publicFile, cdn: publicFile };
}

function applySecurityHeaders(response: Response, request: Request): Response {
  if (!import.meta.env.PROD) return response;
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) {
    if (!headers.has(name)) headers.set(name, value);
  }

  // Preserve any route-specific policy. Otherwise, choose a conservative default.
  const cache = cachePolicyFor(request);
  if (!headers.has("Cache-Control")) headers.set("Cache-Control", cache.browser);
  if (cache.cdn && !headers.has("CDN-Cache-Control")) {
    headers.set("CDN-Cache-Control", cache.cdn);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return applySecurityHeaders(await normalizeCatastrophicSsrResponse(response), request);
    } catch (error) {
      console.error(error);
      return applySecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        request,
      );
    }
  },
};
