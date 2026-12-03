# Phase A status

## Shipped

Public marketing shell is implemented in `lms-app-react` and deployed as a Next.js
App Router application.

| Route | Rendering | Notes |
| --- | --- | --- |
| `/` | Static, 1h ISR | Landing page with all original sections |
| `/about` | Static | Gradient legal-style card layout |
| `/contact` | Static | React Hook Form + Zod, API handler |
| `/terms` | Static | Legal content |
| `/privacy` | Static | Legal content |
| `/quote-request` | Static | Validated quote form + API handler |
| `/quote-request/success` | Dynamic | Server-rendered summary |
| `/signup` | Static | Organisation signup, auth split layout |
| `/signup/success` | Dynamic | Approval and reserved-address state |
| `/tvet-lms-kenya` | Static | SEO page |
| `/cbet-learning-management-system` | Static | SEO page |
| `/online-examination-system` | Static | SEO page |
| `/student-eportfolio-system` | Static | SEO page |
| `/ai-learning-plan-generator` | Static | SEO page |
| `/try-portfolio` | Static | Portfolio introduction and capabilities |
| `/marketplace` | Static | Marketplace shell, filters and empty state |
| `/try-planner` | Static | Learning plan generator form |
| `/portfolio` | Dynamic | Authenticated portfolio dashboard preview, noindex |
| `/api/health` | Dynamic | Deployment health probe |
| `/api/public/signup` | Dynamic | Validation and integration seam |
| `/api/public/quote-request` | Dynamic | Validation and integration seam |
| `/api/public/contact` | Dynamic | Validation and integration seam |
| `/api/public/planner/generate` | Dynamic | Server-side BFF to the public planner |
| `/api/public/planner/status/[taskId]` | Dynamic | Planner task polling |
| `/api/public/portfolio/summary` | Dynamic | Parsed portfolio dashboard summary |
| `404` and `500` | Static | Original error artwork and recovery actions |

Also included: `sitemap.xml`, `robots.txt`, JSON-LD, Open Graph image, security headers,
canonical metadata, noindex on transactional success pages.

## Engineering standards

- Strict TypeScript, ESLint, Prettier and Vitest.
- CI runs lint, typecheck, formatting, tests and a production build.
- All public forms are validated on the client and re-validated on the server.
- Marketing pages are server-rendered and statically generated.
- Interactive components are isolated client islands.
- Fonts are self-hosted through `next/font`.
- Brand assets and design tokens live in `public/brand` and `app/globals.css`.
- No temporary redirects remain; all public routes are served locally.
- Planner generation is proxied through a server-side BFF using server-only test
  credentials. The BFF does not expose credentials to the browser.
- Portfolio dashboard data is available through `/api/public/portfolio/summary`.
- The portfolio dashboard is rebuilt at `/portfolio` using the BFF summary. It is
  noindex and disabled in production unless explicitly enabled because it uses the
  shared test account.

## Demo mode

`NEXT_PUBLIC_DEMO_MODE=true` makes public form handlers return a successful response
without writing data. This exists so the UI can be reviewed before the API contract is
approved. It must be `false` in production.

When demo mode is off, handlers return HTTP 503 instead of pretending to save data.
That is deliberate: the frontend must not silently discard a user's submission.

## Known backend blocker

Public planner/portfolio accounts created through OTP signup currently cannot log in
with a password: the verification view passes an already-hashed password into
`User.objects.create_user`, which hashes it a second time. The BFF therefore supports a
server-only bootstrap session cookie in development. A one-line backend fix — assigning
the stored hash directly to `user.password` and saving — will make password-based BFF
login durable.

## Next backend decisions

Before Phase B, the following must be agreed:

1. Tenant resolution: subdomain per tenant, or path prefix in the new frontend.
2. Public API contract for organisation signup, quote requests and contact messages.
3. Authentication: JWT via a Next BFF httpOnly cookie, or server-side session proxy.
4. Tenant branding payload: logo, colours, name, support contacts.
5. Dashboard data contract for the first role (student or admin).

## Phase B sequence

1. Tenant-aware auth: login, logout, session refresh and protected layout.
2. Authenticated shell: 84.5px header, tenant sidebar, breadcrumbs, footer.
3. Role dashboards using the captured authenticated screenshots.
4. Planner generation, portfolio dashboard and marketplace data integration.
5. Student LMS: courses, player, assessments and e-portfolio.
6. Instructor and admin modules.
