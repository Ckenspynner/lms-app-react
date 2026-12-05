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

## Runtime behaviour

- The upstream page's own header, sidebar, footer, CSS and JavaScript run
  unchanged.
- `fetch`, `XMLHttpRequest` and `sendBeacon` are rewritten to the same-origin
  proxy, so AJAX works with the server-only BFF session.
- Links, form actions and asset URLs are rewritten server-side; dynamically
  inserted nodes are rewritten by a `MutationObserver`.
- Logout is intercepted by the proxy and shows a preview-session notice so the
  shared BFF session is not invalidated.

## Known limitations

- Authentication is still the shared BFF planner account (`branolspin+planner`),
  so the dashboard shows that account's plans rather than the individual user's.
- The public planner login remains Google-only and OTP-created accounts have
  double-hashed passwords in the backend. Fixing per-user auth requires a
  backend change and approval.
- Iframe navigation stays inside the surface; the parent URL does not update
  when the user moves between tabs/workspaces. Direct links remain available
  through the routes above.
