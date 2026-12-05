# Planner page map

## Architecture

The public planner is a large server-rendered Django application: the dashboard
template alone is 3,600+ lines and contains the complete markup and inline
JavaScript for every tab and workspace. Instead of approximating it with
Tailwind, the rebuilt app serves the exact upstream document through a
same-origin proxy and renders it in a full-viewport surface.

- `app/api/planner-frame/[...path]/route.ts` forwards requests to the public
  planner with the server-only BFF session and rewrites assets, links, forms and
  AJAX calls back through the proxy.
- `lib/public-site/planner-frame.ts` contains the path allowlist, HTML rewriter
  and runtime `fetch`/`XMLHttpRequest` interceptor.
- `components/planner/planner-frame.tsx` renders the exact document and can
  activate a tab after load.
- The BFF is disabled in production unless `PUBLIC_PLANNER_BFF_ENABLED=true`.

This keeps the original stylesheet (`bootstrap.min.css`, `style.css`,
`iconsax.css`, `feather.css`), Iconsax glyphs, Bootstrap behaviour, header,
sidebar, tables and workspaces pixel-identical and fully interactive.

## Rebuilt locally

| Screen | Local route | Notes |
| --- | --- | --- |
| My Plans dashboard | `/planner/myplans` | Exact dashboard with real plans, stats, table, pagination |
| Tab deep links | `/planner/myplans?tab=sessionPlanTab` etc. | Activates the matching Bootstrap tab |
| Planner profile | `/planner/profile` | Exact `planner_profile.html` header, sidebar and account |
| Create new plan | `/planner/new` | Exact dashboard-context setup form |
| Assessments | `/planner/assessments` | Exact Tool Development tab |
| Plan view/edit | `/planner/plan/[id]` | Exact `/try-planner/plan/<id>/view/` workspace |
| Session plan | `/planner/session/[id]` | Exact `/try-planner/session/<id>/view/` workspace |
| Public setup | `/try-planner` | Local setup form, BFF generation and exact generated document |

## Workspaces available inside the exact surface

All of these are original tabs on `/planner/myplans` and load real data through
the proxy:

- Session Plans (plan selector, accordion session list, create/view actions)
- Record of Work (plan selector, OS mapping, remarks generation, exports)
- Unit Content (plan + session selectors, generation and DOCX export)
- Tool Development (assessment stats, create assessment setup, live preview)
- PC Weighting (plan selector, OS upload, weighted criteria editor, exports)
- Plan view/edit (regenerate, downloads, editable plan table)

## Authentication and sessions

- `/planner/login` renders the original login screen and injects a native
  email/password form plus an "connect existing session" option.
- On success the server encrypts the upstream Django cookie jar with AES-256-GCM
  (`PLANNER_SESSION_SECRET`) and stores it in an HttpOnly `planner_session`
  cookie. The proxy uses that per-user jar for every planner request, so each
  visitor sees their own plans.
- The shared BFF account is only a fallback preview. A small "Preview account"
  badge links to `/planner/login`; it disappears once a real session is
  connected.
- Logout calls `DELETE /api/public/planner/session`, clears the local cookie and
  returns to `/planner/login` without invalidating the shared preview session.
- When an account was created before the backend fix, password login can fail.
  The login screen links to the public password reset and offers session import:
  copy the live `sessionid` cookie from an already signed-in
  `tvetschoolms.co.ke` tab to connect that exact account (including its existing
  plans).

## Runtime behaviour

- The upstream page's own header, sidebar, footer, CSS and JavaScript run
  unchanged.
- `fetch`, `XMLHttpRequest` and `sendBeacon` are rewritten to the same-origin
  proxy, so AJAX works with the active per-user session.
- Links, form actions and asset URLs are rewritten server-side; dynamically
  inserted nodes are rewritten by a `MutationObserver`.
- The iframe posts its current path to the parent. Tabs update the parent URL
  (`/planner/myplans?tab=sessionPlanTab`), and plan/session workspaces map to
  `/planner/plan/[id]` and `/planner/session/[id]`.
- The proxy is available in production for signed-in users. The shared preview
  still requires `PUBLIC_PLANNER_BFF_ENABLED=true`.

## Backend fix

`lms_app/views.py` (`signup_verify_otp`) now uses `User.objects.create(...)`
instead of `create_user(...)` because `EmailVerificationOTP.password_hash` is
already hashed. This prevents new OTP-created planner accounts from receiving a
double-hashed password. Existing affected accounts can use the public password
reset or the session-import option.

## Known limitations

- Existing accounts created before the backend fix still need a password reset
  (or session import) before email/password login works.
- Cross-device session storage requires `PLANNER_SESSION_SECRET` to be set in
  the production environment; the cookie is encrypted and HttpOnly.
