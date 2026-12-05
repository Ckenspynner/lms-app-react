import "server-only";

/**
 * Same-origin surface for the public planner application.
 *
 * The public planner is a large server-rendered Django application (3,600+ lines
 * of markup and inline JavaScript for a single template). Rather than
 * approximating it with Tailwind, the rebuilt route serves the exact upstream
 * markup, styles and scripts through this proxy so the planner screens stay
 * pixel-identical and fully interactive.
 */

export const PLANNER_FRAME_PREFIX = "/api/planner-frame";

const ALLOWED_PREFIXES = [
  "planner/",
  "try-planner/",
  "static/",
  "marketplace/",
  "accounts/",
  "media/",
];

const LOGOUT_PATHS = ["planner/logout/", "try-planner/logout/"];

export function isAllowedPlannerPath(path: string) {
  if (!path) return false;
  if (path.includes("..")) return false;
  return ALLOWED_PREFIXES.some((prefix) => path.startsWith(prefix));
}

export function isLogoutPath(path: string) {
  return LOGOUT_PATHS.some((logout) => path.startsWith(logout));
}

/** Prefix a root-relative upstream URL so it stays inside the local proxy. */
export function toFramePath(url: string) {
  if (!url) return url;
  if (url.startsWith("//")) return url;
  if (url.startsWith(PLANNER_FRAME_PREFIX)) return url;
  if (url.startsWith("/api/")) return url;
  if (url.startsWith("/")) return `${PLANNER_FRAME_PREFIX}${url}`;
  return url;
}

/** Convert an absolute upstream URL (e.g. a redirect Location) into a proxied path. */
export function toFrameLocation(location: string, baseUrl: string) {
  if (!location) return location;
  const base = baseUrl.replace(/\/$/, "");
  if (location.startsWith(base)) {
    return toFramePath(location.slice(base.length) || "/");
  }
  return toFramePath(location);
}

const INTERCEPTOR = `<script>
(function () {
  var PREFIX = ${JSON.stringify(PLANNER_FRAME_PREFIX)};
  function fix(u) {
    if (typeof u !== "string") return u;
    if (u.charAt(0) !== "/") return u;
    if (u.indexOf("//") === 0) return u;
    if (u.indexOf(PREFIX) === 0) return u;
    if (u.indexOf("/api/") === 0) return u;
    return PREFIX + u;
  }
  var originalFetch = window.fetch;
  if (originalFetch) {
    window.fetch = function (input, init) {
      if (typeof input === "string") {
        input = fix(input);
      } else if (input && input.url) {
        var fixed = fix(input.url);
        if (fixed !== input.url) input = new Request(fixed, input);
      }
      return originalFetch.call(this, input, init);
    };
  }
  var originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    args[1] = fix(url);
    return originalOpen.apply(this, args);
  };
  if (navigator.sendBeacon) {
    var originalBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      return originalBeacon(fix(url), data);
    };
  }
  function rewriteNodes(root) {
    var scope = root || document;
    scope.querySelectorAll("a[href]").forEach(function (a) {
      var value = a.getAttribute("href");
      if (value && value.charAt(0) === "/" && value.charAt(1) !== "/" && value.indexOf(PREFIX) !== 0 && value.indexOf("/api/") !== 0) {
        a.setAttribute("href", PREFIX + value);
      }
    });
    scope.querySelectorAll("form[action]").forEach(function (form) {
      var value = form.getAttribute("action");
      if (value && value.charAt(0) === "/" && value.charAt(1) !== "/" && value.indexOf(PREFIX) !== 0 && value.indexOf("/api/") !== 0) {
        form.setAttribute("action", PREFIX + value);
      }
    });
    scope.querySelectorAll("img[src], script[src], link[href]").forEach(function (el) {
      var attr = el.hasAttribute("src") ? "src" : "href";
      var value = el.getAttribute(attr);
      if (value && value.charAt(0) === "/" && value.charAt(1) !== "/" && value.indexOf(PREFIX) !== 0 && value.indexOf("/api/") !== 0) {
        el.setAttribute(attr, PREFIX + value);
      }
    });
  }
  function run() {
    rewriteNodes(document);
    if (window.MutationObserver) {
      new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          m.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) rewriteNodes(node);
          });
        });
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
</script>`;

/**
 * Rewrite the upstream HTML so every asset, link, form and AJAX call is routed
 * back through the local same-origin proxy.
 */
export function rewritePlannerHtml(html: string) {
  let output = html;
  const isDocument = /<head[\s>]/i.test(output) || /<!doctype/i.test(output);

  // Remove edge-injected scripts that are meaningless behind the local proxy.
  if (isDocument) {
    output = output.replace(
      /<script\b[^>]*\bsrc=["'][^"']*\/cdn-cgi\/[^"']*["'][^>]*>\s*<\/script>/gi,
      "",
    );
    output = output.replace(/<script[^>]*data-cf-beacon[^>]*>[\s\S]*?<\/script>/gi, "");
  }

  // Root-relative attribute values (href="/x", src='/x', action="/x").
  output = output.replace(
    /(\b(?:href|src|action|poster|data-src|data-url)=)(["'])\/(?!\/|api\/)/gi,
    `$1$2${PLANNER_FRAME_PREFIX}/`,
  );

  // Inline CSS url(/x).
  output = output.replace(
    /url\((['"]?)\/(?!\/|api\/)/gi,
    `url($1${PLANNER_FRAME_PREFIX}/`,
  );

  // Full documents need the runtime interceptor. Fragments are injected into
  // the already-intercepted document and are handled by its MutationObserver.
  if (isDocument) {
    output = output.replace(/(<head[^>]*>)/i, `$1${INTERCEPTOR}`);
  }

  return output;
}

export function logoutPreviewHtml(baseUrl: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Preview session</title>
<style>
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#f8f9fa; font-family:Inter,sans-serif; color:#191919; }
  .card { background:#fff; border:1px solid #e7e7e7; border-radius:12px; padding:40px; max-width:460px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,.05); }
  h1 { font-size:20px; margin:0 0 8px; }
  p { color:#5d5d5d; font-size:14px; line-height:1.6; margin:0 0 20px; }
  a { display:inline-flex; align-items:center; justify-content:center; height:40px; padding:0 20px; border-radius:24px; background:#392c7d; color:#fff; text-decoration:none; font-size:14px; font-weight:600; }
</style></head><body><div class="card"><h1>Preview session protected</h1><p>This planner is running on a shared read-only preview session, so logout is disabled here. Open the live planner to manage your own account.</p><a href="${baseUrl}/planner/myplans/">Back to My Plans</a></div></body></html>`;
}
