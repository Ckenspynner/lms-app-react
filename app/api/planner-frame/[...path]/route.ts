import type { NextRequest } from "next/server";

import {
  getPlannerUpstreamContext,
  plannerConfigured,
} from "@/lib/public-site/planner-session";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import {
  isAllowedPlannerPath,
  isLogoutPath,
  logoutPreviewHtml,
  rewritePlannerHtml,
  toFrameLocation,
} from "@/lib/public-site/planner-frame";

export const dynamic = "force-dynamic";

type RouteParams = { params: Promise<{ path?: string[] }> };

const SAFE_METHODS = new Set(["GET", "HEAD"]);
const PASSTHROUGH_HEADERS = [
  "content-type",
  "content-disposition",
  "content-language",
  "etag",
  "last-modified",
  "expires",
];

function upstreamPath(path: string) {
  const last = path.split("/").filter(Boolean).pop() ?? "";
  if (!last || last.includes(".")) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

async function handle(request: NextRequest, context: RouteParams) {
  if (!plannerBffEnabled() || !plannerConfigured()) {
    return new Response("Not found", { status: 404 });
  }

  const { path: segments } = await context.params;
  const path = (segments ?? []).join("/");
  if (!isAllowedPlannerPath(path)) {
    return new Response("Not found", { status: 404 });
  }

  const session = await getPlannerUpstreamContext();

  if (isLogoutPath(path)) {
    return new Response(logoutPreviewHtml(session.baseUrl), {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  const method = request.method.toUpperCase();
  const target = `${session.baseUrl}/${upstreamPath(path)}${request.nextUrl.search}`;

  const headers = new Headers();
  headers.set("cookie", session.cookie);
  headers.set(
    "user-agent",
    request.headers.get("user-agent") ?? "TvetSchooLms-React-BFF/1.0",
  );
  headers.set("accept", request.headers.get("accept") ?? "*/*");
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) headers.set("accept-language", acceptLanguage);
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  headers.set("referer", target);
  if (!SAFE_METHODS.has(method)) {
    headers.set("origin", session.baseUrl);
    if (session.csrf) headers.set("x-csrftoken", session.csrf);
  }

  let body: ArrayBuffer | undefined;
  if (!SAFE_METHODS.has(method)) {
    body = await request.arrayBuffer();
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method,
      headers,
      body,
      redirect: "manual",
      cache: "no-store",
    });
  } catch {
    return new Response("Planner service unavailable", { status: 502 });
  }

  const upstreamType = upstream.headers.get("content-type") ?? "";
  const responseHeaders = new Headers();
  for (const key of PASSTHROUGH_HEADERS) {
    const value = upstream.headers.get(key);
    if (value) responseHeaders.set(key, value);
  }
  responseHeaders.set("cache-control", "no-store");

  const location = upstream.headers.get("location");
  if (location) {
    responseHeaders.set("location", toFrameLocation(location, session.baseUrl));
  }

  if (method === "HEAD") {
    return new Response(null, {
      status: upstream.status,
      headers: responseHeaders,
    });
  }

  if (upstreamType.includes("text/html")) {
    const html = await upstream.text();
    responseHeaders.set("content-type", "text/html; charset=utf-8");
    return new Response(rewritePlannerHtml(html), {
      status: upstream.status,
      headers: responseHeaders,
    });
  }

  const payload = await upstream.arrayBuffer();
  return new Response(payload, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
export const HEAD = handle;
