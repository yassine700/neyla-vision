import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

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

// SEO: a single canonical host. The old Wix site lived on www.neylaproduction.ma and
// Google still has those URLs indexed, so every www request gets a permanent (301)
// redirect to the same path on the bare domain.
const CANONICAL_HOST = "neylaproduction.ma";

// Sitemaps left over from the old Wix site (e.g. /pages-sitemap.xml) point to the new one.
const LEGACY_SITEMAP = /^\/[a-z0-9-]*-sitemap\.xml$/i;

function seoRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  let changed = false;

  if (url.hostname === `www.${CANONICAL_HOST}`) {
    url.hostname = CANONICAL_HOST;
    url.protocol = "https:";
    url.port = "";
    changed = true;
  }

  if (LEGACY_SITEMAP.test(url.pathname)) {
    url.pathname = "/sitemap.xml";
    changed = true;
  } else if (
    url.pathname.length > 1 &&
    url.pathname.endsWith("/") &&
    !url.pathname.startsWith("/studio")
  ) {
    // /contact/ -> /contact (canonical URLs have no trailing slash)
    url.pathname = url.pathname.replace(/\/+$/, "");
    changed = true;
  }

  if (!changed) return null;
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  return new Response(null, {
    status: 301,
    headers: { location: url.toString(), "strict-transport-security": HSTS },
  });
}

// HTTPS only, remembered by browsers for a year (flagged by the Semrush audit).
const HSTS = "max-age=31536000";

function withHsts(request: Request, response: Response): Response {
  if (new URL(request.url).protocol !== "https:") return response;
  if (response.headers.has("strict-transport-security")) return response;
  try {
    response.headers.set("strict-transport-security", HSTS);
    return response;
  } catch {
    // Immutable headers: copy the response.
    const headers = new Headers(response.headers);
    headers.set("strict-transport-security", HSTS);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = seoRedirect(request);
    if (redirect) return redirect;

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withHsts(request, await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
