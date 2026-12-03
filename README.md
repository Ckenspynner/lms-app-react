# TvetSchooLms React

The Next.js frontend for TvetSchooLms — a multi-tenant TVET learning management
system. The existing Django backend remains the source of truth and is not modified
from this repository.

## Stack

- Next.js 16 App Router with React Server Components
- React 19 and TypeScript (strict)
- Tailwind CSS 4
- React Hook Form + Zod for form validation
- Lucide icons
- ESLint, Prettier and GitHub Actions CI

## Rendering model

- Public marketing and SEO routes are prerendered and revalidated hourly.
- Form submission routes under `app/api/public/*` are server-side only.
- Interactive widgets are small client components; the application is not an SPA.
- Authenticated LMS routes will use server components plus a cookie-based BFF.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

Set `NEXT_PUBLIC_DEMO_MODE=true` in `.env.local` to simulate successful public form
submissions while the backend contract is being approved. Demo mode must never be
enabled in production.

## Quality gates

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

CI runs the same checks on every push and pull request.

## Environment

| Variable                | Purpose                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Canonical site URL used by metadata, sitemap and robots                |
| `NEXT_PUBLIC_DEMO_MODE` | Simulates public form submissions in non-production environments       |
| `LMS_API_URL`           | Existing Django API base URL, once the public API contract is approved |
| `LMS_API_TOKEN`         | Optional server-to-server API token                                    |

## Repository layout

```text
app/                 App Router routes and API handlers
components/auth/     Organisation signup and auth layout
components/marketing/ Public site components
lib/                 Site config, metadata, validation and utilities
docs/rebuild/        Reconstruction audit and visual references
```

## Status

Phase A public shell is implemented: landing page, about, contact, legal pages, quote
request, organisation signup, portfolio introduction, planner form, marketplace shell,
five SEO landing pages, error pages, sitemap and robots.

Planner generation is connected through a server-side public-domain BFF using
server-only test credentials. The generated plan table is parsed and rendered in React.
Portfolio summary data is exposed through a server-side BFF; full portfolio editing is
next.

See `docs/rebuild/RECONSTRUCTION_AUDIT.md` for the full route inventory and phased plan.
