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

const NAVIGATION_REPORTER = `<script>
(function () {
  function post(type, payload) {
    try {
      parent.postMessage(Object.assign({ type: type }, payload || {}), "*");
    } catch (e) {}
  }
  function report(hashOverride) {
    post("planner:location", {
      path: location.pathname + location.search + (hashOverride || location.hash || "")
    });
  }
  function reportSoon(hashOverride) {
    setTimeout(function () { report(hashOverride); }, 100);
  }
  window.addEventListener("load", function () { report(); });
  window.addEventListener("hashchange", function () { report(); });
  window.addEventListener("popstate", function () { report(); });
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (/(^|\\/)(planner|try-planner)\\/logout\\/?($|[?#])/.test(href)) {
      event.preventDefault();
      post("planner:logout");
      return;
    }
    if (link.getAttribute("data-bs-toggle") === "tab" || href.charAt(0) === "#") {
      var index = href.indexOf("#");
      reportSoon(index >= 0 ? href.slice(index) : "");
      return;
    }
    reportSoon();
  }, true);
})();
</script>`;

const LOGIN_SCRIPT = `<script>
(function () {
  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }
  function submitLogin(payload) {
    return fetch("/api/public/planner/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok) throw new Error(data.error || "Sign in failed.");
        return data;
      });
    });
  }
  ready(function () {
    var card = document.querySelector(".google-sso-card");
    if (!card) return;
    var intro = document.querySelector(".loginbox p.text-muted");
    if (intro) {
      intro.textContent = "Sign in with your TvetSchooLms account to load your own saved plans, generate new units, and download documents.";
    }
    var back = document.querySelector(".loginbox a.link-1");
    if (back) back.setAttribute("href", "/try-planner");

    card.innerHTML =
      '<form id="plannerLocalLoginForm" class="text-start">' +
        '<div class="mb-3">' +
          '<label class="form-label fw-semibold" for="plannerLoginEmail">Email address</label>' +
          '<input id="plannerLoginEmail" name="email" type="email" class="form-control form-control-lg" autocomplete="email" required>' +
        '</div>' +
        '<div class="mb-3">' +
          '<label class="form-label fw-semibold" for="plannerLoginPassword">Password</label>' +
          '<input id="plannerLoginPassword" name="password" type="password" class="form-control form-control-lg" autocomplete="current-password" required>' +
          '<div class="text-end mt-2"><a href="https://tvetschoolms.co.ke/forgot-password/" target="_blank" rel="noreferrer" class="text-muted small">Forgot password?</a></div>' +
        '</div>' +
        '<div id="plannerLocalLoginError" class="alert alert-danger d-none py-2" role="alert"></div>' +
        '<button type="submit" class="btn btn-primary btn-lg w-100" style="border-radius: 12px; font-weight: 600;">Sign In</button>' +
      '</form>' +
      '<div class="login-or"><span class="span-or-log">or</span></div>' +
      '<details class="text-start" open>' +
        '<summary class="text-muted fw-semibold" style="cursor: pointer; font-size: 13px;">Already signed in on tvetschoolms.co.ke?</summary>' +
        '<p class="text-muted small mt-2 mb-2">Password sign-in can fail for accounts created before the planner email fix. If you are signed in on the live site, open DevTools → Application → Cookies, copy the <code>sessionid</code> value, and paste it below to load your own plans.</p>' +
        '<form id="plannerSessionImportForm">' +
          '<label class="form-label fw-semibold" for="plannerSessionCookie">Session cookie</label>' +
          '<textarea id="plannerSessionCookie" name="cookies" rows="2" class="form-control" placeholder="sessionid=...; csrftoken=..." required></textarea>' +
          '<div id="plannerSessionImportError" class="alert alert-danger d-none py-2 mt-2" role="alert"></div>' +
          '<button type="submit" class="btn btn-outline-primary w-100 mt-2">Connect Existing Session</button>' +
        '</form>' +
      '</details>' +
      '<small class="d-block text-muted mt-3" style="font-size: 12px;">Your credentials are sent only to the local server and are stored in an encrypted HttpOnly session cookie.</small>';

    var form = document.getElementById("plannerLocalLoginForm");
    var errorBox = document.getElementById("plannerLocalLoginError");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      errorBox.classList.add("d-none");
      var button = form.querySelector('button[type="submit"]');
      var original = button.innerHTML;
      button.disabled = true;
      button.innerHTML = "Signing in…";
      submitLogin({
        email: form.querySelector('[name="email"]').value.trim(),
        password: form.querySelector('[name="password"]').value
      })
        .then(function () {
          parent.postMessage({ type: "planner:login-success" }, "*");
          location.href = "/api/planner-frame/planner/myplans";
        })
        .catch(function (error) {
          errorBox.textContent = error.message;
          errorBox.classList.remove("d-none");
          button.disabled = false;
          button.innerHTML = original;
        });
    });

    var importForm = document.getElementById("plannerSessionImportForm");
    var importError = document.getElementById("plannerSessionImportError");
    importForm.addEventListener("submit", function (event) {
      event.preventDefault();
      importError.classList.add("d-none");
      var button = importForm.querySelector('button[type="submit"]');
      var original = button.innerHTML;
      button.disabled = true;
      button.innerHTML = "Connecting…";
      submitLogin({ cookies: importForm.querySelector('[name="cookies"]').value.trim() })
        .then(function () {
          parent.postMessage({ type: "planner:login-success" }, "*");
          location.href = "/api/planner-frame/planner/myplans";
        })
        .catch(function (error) {
          importError.textContent = error.message;
          importError.classList.remove("d-none");
          button.disabled = false;
          button.innerHTML = original;
        });
    });
  });
})();
</script>`;

/**
 * Rewrite the upstream HTML so every asset, link, form and AJAX call is routed
 * back through the local same-origin proxy.
 */
export function rewritePlannerHtml(html: string, options: { login?: boolean } = {}) {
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
    output = output.replace(/(<head[^>]*>)/i, `$1${INTERCEPTOR}${NAVIGATION_REPORTER}`);
    if (options.login) {
      output = output.replace(/<\/body>/i, `${LOGIN_SCRIPT}</body>`);
    }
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

export function logoutSuccessHtml() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Signed out</title>
<style>
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#f8f9fa; font-family:Inter,sans-serif; color:#191919; }
  .card { background:#fff; border:1px solid #e7e7e7; border-radius:12px; padding:40px; max-width:420px; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,.05); }
  h1 { font-size:20px; margin:0 0 8px; }
  p { color:#5d5d5d; font-size:14px; margin:0 0 20px; }
</style></head><body><div class="card"><h1>Signed out</h1><p>Your local planner session has been cleared.</p></div>
<script>try { parent.postMessage({ type: "planner:logout" }, "*"); } catch (e) {}</script></body></html>`;
}
