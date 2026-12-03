# TVETSchooLms Web Reconstruction Audit

Generated: 2026-12-03  
Target repository: `Ckenspynner/lms-app-react`  
Reference site: https://tvetschoolms.co.ke/  
Reference source: `C:\Users\Chrispine\AntigravityProjects\Rebuilt\LMS`

This document is the audit deliverable requested before implementation. It records
what exists, what it looks like, how it is structured, and what must be decided before
the Next.js reconstruction starts.

---

## 1. Executive summary

The current TVETSchooLms web application is a Django multi-tenant application rendered
with Django templates and a large Bootstrap 5 theme (`lms_template`). It is not a React
SPA. The public site and the authenticated dashboards use several different layout
families, even though they share the same CSS bundle.

The rebuild target is a Next.js/React/TypeScript frontend that **replaces the Django
templates** while preserving the current interface, roles, routes and workflows.

Key findings:

- **6 roles** exist: student, instructor, sub-admin, admin, planner and portfolio.
- **16 public marketing and SEO pages** are reachable without authentication.
- **4 distinct public layout families** exist:
  - marketing landing/SEO pages,
  - planner pages,
  - portfolio pages,
  - marketplace pages.
- **100+ authenticated routes** exist across LMS, planner, portfolio, coursebox,
  marketplace, instructor and admin areas.
- Authenticated reference capture is complete for **40 role pages** plus responsive
  dashboards, using the supplied demo accounts. Credentials are not stored in the repo.
- The demo tenant is branded independently from the marketing site: blue `#0D94E8`,
  brown `#743117` and teal `#18CDD0` replace the marketing pink/purple in the
  authenticated shell and tenant login.

Recommendation: reconstruct the shared layouts and page shells first, then rebuild
routes module by module. Do not reuse the previous magenta dashboard shell.

---

## 2. Reference sources and access

### Primary sources

| Source | Use |
| --- | --- |
| `https://tvetschoolms.co.ke/` | Rendered public reference |
| `https://demo.tvetschoolms.co.ke/` | Demo tenant (login required) |
| `LMS/templates/tenants/landing.html` | Exact public landing template |
| `LMS/templates/tenants/includes/public_header.html` | Marketing header |
| `LMS/templates/tenants/includes/public_footer.html` | Marketing footer |
| `LMS/templates/lms_app/` | LMS, auth and role pages |
| `LMS/templates/course_planning/` | Planner pages |
| `LMS/templates/lms_portfolio/` | ePortfolio public pages |
| `LMS/templates/coursebox_ai/` | Coursebox pages (if present) |
| `LMS/static/lms_template/` | CSS, JavaScript, images and icons |
| `docs/rebuild/screenshots/` | Captured reference screenshots and manifest |

### Access limitations

- Demo credentials were supplied for **admin, sub-admin, instructor and student**.
  Authenticated pages were captured at 1440×900, with dashboards also captured at
  1366×768, 768×1024 and 390×844. Credentials are intentionally not stored in this
  repository.
- The demo tenant is branded independently from the marketing site. Its blue/brown/teal
  theme must be treated as tenant data, not as a hardcoded replacement for the public
  pink/purple theme.
- Uploads, exports, payments and Google OAuth still need real files/test
  configuration and have not been exercised end to end.
- The public pages were captured from the public schema; tenant pages were captured from
  the demo tenant.
- Some multi-step flows (quiz taking, plan generation, payment polling, export
  downloads) are not fully captured as single screenshots.

---

## 3. Existing technology and architecture

| Area | Current implementation |
| --- | --- |
| Backend | Django, Django templates, django-tenants |
| Frontend | Server-rendered HTML + Bootstrap 5 + jQuery |
| CSS | `static/lms_template/css/style.css` (~671 KB) |
| Fonts | Inter via Google Fonts `@import` |
| Icons | Iconsax, Font Awesome, Feather |
| JS libraries | jQuery 3.7.1, Bootstrap bundle, Select2, AOS, Owl Carousel, Slick, counterup, waypoints, moment, datetimepicker |
| Auth | Django session login for web; JWT for `/api/v1` |
| API | Function-based JSON API under `/api/v1/` (`mobile_api`) |
| Tenancy | Public schema + tenant schemas; demo tenant on its own host |
| Public server | Nginx in production; media served through protected routes |

There is no React runtime in the current system. The reconstruction must reproduce the
rendered result, not the Django implementation.

---

## 4. Roles and entry points

| Role | Primary entry | Dashboard | Main areas |
| --- | --- | --- | --- |
| Student | `/dashboard/` | `student/dashboard.html` | Courses, player, quizzes, attempts, announcements, notifications, settings, security |
| Instructor | `/dashboard/` | `instructor/dashboard.html` | Courses, curriculum, quizzes, students, cohorts, enrolment, announcements, documents |
| Sub-admin | `/department/dashboard/` | `subadmin/dashboard.html` | Department students, instructors, courses, cohorts, enrolment, settings |
| Admin | `/dashboard/` | `admin/dashboard.html` | Users, students, instructors, dept heads, course approvals, cohorts, enrolment, site settings |
| Planner | `/planner/myplans/` | `course_planning` planning workspace | Plans, sessions, record of work, PC weighting, exports, marketplace |
| Portfolio | `/portfolio/` | `lms_app/portfolio/...` | Profile, customization, education, experience, media, academics, groups, subscription |

Role logic in the original is checked in `lms_app/views.py` and reflected in the
per-role navigation and templates.

---

## 5. Route inventory

All paths below are from the original Django URL configuration. Routes marked
“public dummy” are public-schema redirects used only because tenant-only URL names must
resolve on the public schema; they are not pages to rebuild.

### 5.1 Public marketing and SEO

| Route | Name / view | Template |
| --- | --- | --- |
| `/` | `landing` / `LandingPageView` | `tenants/landing.html` |
| `/about/` | `public_about` | `tenants/about.html` |
| `/contact/` | `contact_support` | `tenants/contact_support.html` |
| `/terms/` | `public_terms` | `tenants/terms.html` |
| `/privacy/` | `public_privacy` | `tenants/privacy.html` |
| `/quote-request/` | `quote_request` | `tenants/quote_request.html` |
| `/quote-request/success/` | `quote_request_success` | `tenants/quote_request_success.html` |
| `/signup/` | `org_signup` | `tenants/signup.html` |
| `/signup/success/` | `signup_success` | `tenants/signup_success.html` |
| `/tvet-lms-kenya/` | `seo_tvet_lms` | `tenants/seo/tvet_lms_kenya.html` |
| `/cbet-learning-management-system/` | `seo_cbet_lms` | `tenants/seo/cbet_learning_management_system.html` |
| `/online-examination-system/` | `seo_online_exams` | `tenants/seo/online_examination_system.html` |
| `/student-eportfolio-system/` | `seo_eportfolio` | `tenants/seo/student_eportfolio_system.html` |
| `/ai-learning-plan-generator/` | `seo_lesson_planner` | `tenants/seo/ai_learning_plan_generator.html` |
| `/login/` | public planner login | `lms_app/auth/...` |
| `/register/` | public registration | `lms_app/auth/register.html` |
| `/forgot-password/` | reset request | `lms_app/auth/forgot_password.html` |
| `/verify-otp/` | reset verification | `lms_app/auth/verify_otp.html` |
| `/reset-password/` | reset form | `lms_app/auth/reset_password.html` |
| `/resend-otp/` | resend reset OTP | redirect/view |
| `/signup-verify-otp/` | planner signup OTP | `lms_app/auth/...` |
| `/resend-signup-otp/` | resend signup OTP | redirect/view |
| `/admin/` | Django admin | Django admin |
| `/preview/404/`, `/preview/500/` | error previews | `404.html`, `500.html` |

### 5.2 Public planner and marketplace

| Route | Purpose |
| --- | --- |
| `/try-planner/` | Public learning plan generator setup |
| `/try-planner/generate/` | Generate a public plan |
| `/try-planner/task-status/<task_id>/` | Generation status |
| `/try-planner/export/pdf/` | Public plan PDF |
| `/try-planner/export/docx/` | Public plan DOCX |
| `/try-planner/payment/` | Public plan payment page |
| `/try-planner/payment/<plan_id>/initiate/` | Start payment |
| `/try-planner/payment/<transaction_id>/status/` | Payment status |
| `/planner/login/` | Planner login |
| `/planner/signup/` | Planner signup |
| `/planner/` | Planner redirect |
| `/planner/myplans/` | My Plans |
| `/planner/new/` | New plan |
| `/planner/assessments/` | Planner assessments |
| `/try-planner/plan/<plan_id>/view/` | Public plan view |
| `/try-planner/plan/<plan_id>/delete/` | Delete plan |
| `/try-planner/plan/bulk-delete/` | Bulk delete |
| `/try-planner/plan/<plan_id>/update-header/` | Plan header update |
| `/try-planner/plan/<plan_id>/sessions/ajax/` | Session list AJAX |
| `/try-planner/plan/<plan_id>/sessions/json/` | Session list JSON |
| `/try-planner/session/<session_id>/view/` | Session view |
| `/try-planner/session/<session_id>/content/ajax/` | Session content AJAX |
| `/try-planner/session/<session_id>/generate-plan/` | AI session plan |
| `/try-planner/session/<session_id>/generate-content/` | AI unit content |
| `/try-planner/plan/<plan_id>/record-of-work/ajax/` | Record of Work |
| `/try-planner/plan/<plan_id>/record-of-work/generate/` | AI remarks |
| `/try-planner/session/<session_id>/record-of-work/save/` | Save row |
| `/try-planner/plan/<plan_id>/record-of-work/export/docx/` | Record DOCX |
| `/try-planner/plan/<plan_id>/record-of-work/export/pdf/` | Record PDF |
| `/try-planner/pc-weighting/<plan_id>/get/` | PC weighting |
| `/try-planner/pc-weighting/<plan_id>/save/` | Save PC weighting |
| `/try-planner/pc-weighting/<plan_id>/prepopulate/` | Prepopulate |
| `/try-planner/pc-weighting/<plan_id>/upload-os/` | Upload OS |
| `/try-planner/pc-weighting/<plan_id>/export/` | Export PC weighting |
| `/try-planner/plan/<plan_id>/generate-assessment/` | Generate assessment |
| `/try-planner/assessment/task/<task_id>/check/` | Assessment task status |
| `/try-planner/plan/<plan_id>/assessments/load/` | Load assessments |
| `/try-planner/assessment/<assessment_id>/detail/` | Assessment detail |
| `/try-planner/assessment/<assessment_id>/edit/` | Edit assessment |
| `/try-planner/assessment/<assessment_id>/export/` | Export assessment |
| `/try-planner/assessment/<assessment_id>/delete/` | Delete assessment |
| `/marketplace/` | Marketplace catalogue |
| `/marketplace/<plan_id>/` | Marketplace detail |
| `/marketplace/<plan_id>/clone/` | Clone/adopt |
| `/marketplace/<plan_id>/review/` | Add/update review |
| `/marketplace/<plan_id>/review/delete/` | Delete review |
| `/marketplace/<plan_id>/favorite/` | Toggle favourite |
| `/marketplace/<plan_id>/export/pdf/` | Plan PDF |
| `/marketplace/<plan_id>/export/docx/` | Plan DOCX |
| `/marketplace/<plan_id>/record-of-work/export/pdf/` | Record PDF |
| `/marketplace/<plan_id>/record-of-work/export/docx/` | Record DOCX |
| `/marketplace/<plan_id>/pc-weighting/export/` | PC DOCX |
| `/marketplace/session/<session_id>/preview/` | Session preview |
| `/marketplace/session/<session_id>/generate-master-plan/` | Master session generation |

### 5.3 Tenant planner

Mounted under `/planning/` on tenant hosts:

| Route | Purpose |
| --- | --- |
| `/planning/course/<course_id>/setup/` | Course plan setup |
| `/planning/course/<course_id>/generate/` | Generate plan |
| `/planning/api/extract-cu-elements/` | CU extraction |
| `/planning/task-status/<task_id>/` | Task status |
| `/planning/course/<course_id>/history/` | Plan history |
| `/planning/plan/<plan_id>/view/` | Plan view |
| `/planning/plan/<plan_id>/delete/` | Delete |
| `/planning/plan/<plan_id>/export/pdf/`, `/docx/` | Plan exports |
| `/planning/session/<session_id>/plan/` | Session plan |
| `/planning/session/<session_id>/print/` | Session print |
| `/planning/session/<session_id>/export/docx/` | Session export |
| `/planning/session/<session_id>/content/export/docx/` | Content export |
| `/planning/session/<session_id>/generate-content/` | Generate content |
| `/planning/session/<session_id>/view-content/` | View content |
| `/planning/course/<course_id>/sessions/ajax/` | Sessions AJAX |
| `/planning/plan/<plan_id>/update-header/` | Update header |
| `/planning/session/<session_id>/content/ajax/` | Session content |
| `/planning/course/<course_id>/sessions/json/` | Sessions JSON |
| `/planning/plan/<plan_id>/payment/` | Payment page |
| `/planning/plan/<plan_id>/pay/` | Initiate payment |
| `/planning/payment/<transaction_id>/status/` | Payment status |
| `/planning/mpesa/callback/` | M-Pesa callback |
| `/planning/plan/<plan_id>/generate-assessment/` | Generate assessment |
| `/planning/assessment/task/<task_id>/check/` | Assessment status |
| `/planning/plan/<plan_id>/assessments/load/` | Load assessments |
| `/planning/assessment/<assessment_id>/detail/` | Detail |
| `/planning/assessment/<assessment_id>/edit/` | Edit |
| `/planning/assessment/<assessment_id>/export/` | Export |
| `/planning/assessment/<assessment_id>/delete/` | Delete |
| `/planning/course/<course_id>/record-of-work/ajax/` | Record of Work |
| `/planning/plan/<plan_id>/record-of-work/generate/` | AI remarks |
| `/planning/session/<session_id>/record-of-work/save/` | Save row |
| `/planning/plan/<plan_id>/record-of-work/export/docx/`, `/pdf/` | Exports |
| `/planning/pc-weighting/<plan_id>/get/`, `/save/`, `/prepopulate/`, `/upload-os/`, `/export/` | PC weighting |
| `/planning/marketplace/` and detail/clone/review/favorite | Tenant marketplace |

### 5.4 Portfolio

| Route | Purpose |
| --- | --- |
| `/portfolio/login/`, `/portfolio/signup/`, `/portfolio/logout/` | Portfolio auth |
| `/portfolio/` | Portfolio dashboard |
| `/portfolio/sections/<section_id>/edit/` | Edit section |
| `/portfolio/settings/` | Settings and public URL |
| `/portfolio/subscription/` | Subscription status |
| `/portfolio/subscription/pay/` | Start payment |
| `/portfolio/subscription/check/<payment_id>/` | Poll payment |
| `/portfolio/subscription/mpesa/callback/` | M-Pesa callback |
| `/portfolio/export/<format_type>/` | PDF/HTML export |
| `/portfolio/customize/` | Customization hub |
| `/portfolio/customize/hero/`, `about/`, `contact/` | Content editors |
| `/portfolio/customize/experience/` | Education and experience |
| `/portfolio/customize/academics/` | Course display/manual courses |
| `/portfolio/customize/media/` | Media formset |
| `/portfolio/customize/media/category/add/`, `<id>/delete/` | Media categories |
| `/portfolio/customize/media/<media_id>/delete/` | Delete media |
| `/portfolio/youtube-search/` | YouTube search |
| `/portfolio/toggle-visibility/<section>/` | Section visibility |
| `/portfolio/toggle-published/` | Publish toggle |
| `/portfolio/customize/academics/course/<id>/delete/` | Delete manual course |
| `/portfolio/customize/academics/course/<id>/materials/` | Course materials |
| `/portfolio/customize/academics/material/<id>/delete/` | Delete material |
| `/portfolio/customize/academics/category/add/`, `<id>/delete/` | Material categories |
| `/portfolio/group/<code>/` | Public group roster |
| `/portfolio/group/<code>/csv/` | Group CSV |
| `/portfolio/<public_url>/` | Public portfolio redirect |
| `/portfolio/<public_url>/home/`, `about/`, `experience/`, `media/`, `contact/`, `courses/`, `courses-detailed/` | Public portfolio pages |

### 5.5 LMS, student, instructor, admin

| Group | Routes |
| --- | --- |
| Auth | `/register/`, `/register/verify/`, `/login/`, `/logout/`, `/forgot-password/`, `/verify-otp/`, `/reset-password/`, `/resend-otp/`, `/lock-screen/`, `/unlock/`, `/register/invite/<token>/`, `/register/instructor-invite/<token>/`, `/auth/google/callback/` |
| Student | `/dashboard/`, `/student/profile/`, `/student/courses/`, `/student/quiz-attempts/`, `/student/settings/`, `/student/security/`, `/student/announcements/`, `/student/notifications/` |
| Public catalogue | `/courses/`, `/courses/list/`, `/courses/<id>/` |
| Learning | `/courses/<course_id>/enroll/`, `/courses/<course_id>/review/`, `/courses/<course_id>/elements/<element_id>/`, `/courses/<course_id>/elements/<element_id>/sub/<sub_element_id>/` |
| Quizzes | `/start-quiz/`, `/quiz/<quiz_id>/`, `/previous/`, `/submit/`, `/quiz-results/`, `/log-violation/` |
| Instructor | `/instructor/profile/`, `settings/`, `security/`, `notifications/`, `cohorts/`, `enrolment/`, `courses/`, `courses/grid/`, `students/`, `students/list/`, `students/<id>/`, `announcements/`, `quizzes/`, `quizzes/<sub_element_id>/results/`, `quizzes/<quiz_id>/delete/`, `documents/` |
| Course management | `/my-courses/`, `/my-courses/grid/`, `/my-quizzes/`, `/my-announcements/`, `/courses/create/`, `/courses/<id>/edit/`, `/courses/<id>/delete/`, `/courses/<id>/manage/`, element/sub-element add/edit/delete, add-quiz, edit-quiz, configure settings, preview, overview, comments |
| Admin | `/manage/users/`, `profile/`, `settings/`, `security/`, `notifications/`, `announcements/`, `students/`, `students/list/`, `students/<id>/`, `instructors/`, `instructors/list/`, `instructors/<id>/`, `dept-heads/`, `dept-heads/list/`, `dept-heads/<id>/`, `cohorts/`, `enrolment/`, `instructors-invite/`, `courses/`, `courses/grid/`, `site-settings/` |
| Sub-admin | `/department/dashboard/`, `students/`, `students/list/`, `instructors/`, `instructors/list/`, `courses/`, `courses/grid/`, `cohorts/`, `enrolment/`, `instructors-invite/`, `profile/`, `settings/`, `settings/security/`, `settings/notifications/`, `documents/` |

### 5.6 Coursebox

| Route | Purpose |
| --- | --- |
| `/coursebox/blueprint/generate/` | Generate blueprint |
| `/coursebox/course/<id>/blueprint/` | Get blueprint |
| `/coursebox/course/<id>/blueprint/update/` | Update blueprint |
| `/coursebox/course/<id>/blueprint/refine/` | Refine blueprint |
| `/coursebox/course/<id>/generate-content/` | Generate deep content |
| `/coursebox/task-status/<task_id>/` | Task status |
| `/coursebox/courses/` | Course list |
| `/coursebox/course/<id>/player/` | Course player |
| `/coursebox/p/<uuid>/` | Public course player |
| `/coursebox/course/<id>/publish-to-lms/` | Publish bridge |
| `/coursebox/lesson/<id>/update/` | Update lesson |
| `/coursebox/lesson/<id>/card/add/` | Add card |
| `/coursebox/lesson/<id>/card/<index>/delete/` | Delete card |
| `/coursebox/lesson/<id>/regenerate/`, `refine/` | AI editing |
| `/coursebox/quiz/<id>/update/` | Update quiz |
| `/coursebox/lesson/<id>/quiz/add/` | Add quiz |
| `/coursebox/quiz/<id>/delete/` | Delete quiz |
| `/coursebox/lesson/<id>/quiz/submit/` | Submit quiz |
| `/coursebox/lesson/<id>/tutor/` | AI tutor |
| `/coursebox/course/<id>/export/scorm/` | SCORM export |

### 5.7 Mobile API (`/api/v1`) and API v2

- `/api/v1/` exposes auth, customizer, academics, media, subscription, marketplace,
  groups, app metadata, notifications, tutorials, planning and coursebox.
- The original backend has **no `/api/v2`**.
- The previous rebuild added `/api/v2` in a copied backend, but that is not part of the
  current production backend and is not in scope for this repo unless explicitly
  deployed.

---

## 6. Shared UI components

### Layouts

1. **Marketing layout** (`tenants/includes/public_base.html`)
   - Fixed `header-three`, white/transparent navigation.
   - Full-width hero and sections.
   - `footer-three` deep-purple footer.
   - Preloader GIF.
2. **Planner layout** (course planning templates)
   - White header with “Tvetschool LMS” logo, Home / Plan History.
   - Gradient page background (`#fdf2f4` to `#eef7fb`).
   - Large white form/panel cards.
3. **Portfolio layout** (`lms_app` portfolio templates)
   - White header with Home / Dashboard / Customize.
   - Pink/gradient hero; capability grid; CTA panels.
4. **Marketplace layout**
   - Marketplace-specific header with Home / Marketplace and Log In / Sign Up.
   - Gradient background, filter sidebar, plan cards.
5. **Authenticated LMS layout** (`lms_app/base_lms.html`)
   - White top header, 84.5px high, logo left, centered nav
     (Home / Courses / Dashboard / Portfolio, plus Marketplace for instructor/admin),
     theme toggle, notification bell and avatar dropdown on the right.
   - Content shell: max width approximately 1296px, 24px gaps.
   - Blue tenant hero card with avatar, name, role and page actions.
   - Left sidebar card, **306px** wide, `10px` radius, `20px` padding,
     `1px solid #E7E7E7`, grouped as Main Menu / Content / System / Account.
   - Stat cards: white, 10px radius, 1px border, pastel icon squares, large values.
   - Tables: light grey header row, brown status badges, outlined action buttons.
   - Footer: white/light-blue panel with logo, Quick Links, Account and Contact,
     followed by a solid blue copyright bar.
   - Mobile: header collapses to logo + hamburger; sidebar stacks above the stats and
     tables; cards and course tiles become full width.
6. **Tenant auth layout** (`lms_app/auth/login.html`)
   - 50/50 split: coloured tenant panel on the left, white form panel on the right.
   - Left: auth illustration, welcome heading, supporting copy and carousel dots.
   - Right: tenant logo, Back to Home, large “Sign into Your Account” heading,
     username/password fields with icons, Remember Me, Forgot Password and a full-width
     tenant-coloured Login button.
   - The demo tenant uses brown `#743117` for the Login button and blue `#0D94E8` for
     the left panel.

### Reusable components observed

- Top navigation and mobile menu.
- Profile dropdown and notification dropdown.
- Breadcrumbs.
- Page header with title, subtitle and action buttons.
- Stat cards (`expert-item`).
- Course cards.
- Leaf cards (feature cards).
- Pricing cards.
- Testimonial cards.
- CTA panels.
- FAQ accordions.
- Filter sidebar (marketplace).
- Plan cards and marketplace detail panels.
- Forms: text input, select, textarea, file input, checkbox, radio, formset rows.
- Buttons: primary pink, secondary purple outline, pill, icon, danger, ghost.
- Tables: responsive wrappers, action dropdowns, status badges.
- Tabs/pills.
- Alerts, banners, toasts.
- Badges: status, level, type.
- Progress bars and circular progress.
- Avatars with initials fallback.
- Pagination.
- Empty states.
- Loading/preloader.
- Modals (Bootstrap).
- Charts (only in the unused `lms_new_template` copy; not in active templates).
- Rich text/HTML content panels.
- Media/video cards.
- Group roster tables.

### JavaScript behaviours to reproduce

- Mobile menu open/close.
- Sticky header and sticky sidebars.
- AOS scroll animations.
- Counter-up statistics.
- Select2 selects.
- Date/time pickers.
- Owl/Slick carousels.
- Dropdowns and modals.
- AJAX form submissions and partial refreshes.
- Quiz countdown and auto-submit.
- File upload previews.
- Payment polling.
- AOS is currently broken on some pages (`AOS is not defined`), so the rebuild
  should not copy that bug.

---

## 7. Design-system report

Values below are measured from the live landing page at 1440×900.

| Token | Value |
| --- | --- |
| Body font | `Inter, sans-serif` |
| Body size / line-height | `15px / 22.5px` |
| Body colour | `#5D5D5D` |
| Page background | `#FFFFFF` |
| Primary pink | `#FF4667` |
| Deep purple | `#392C7D` |
| Dark ink | `#1A1A2E` / `#191919` |
| Muted grey | `#6B7280` / `#5D5D5D` |
| Success | `#10B981` |
| Warning / stars | `#FFC107` |
| Footer background | `#392C7D` |
| Header height | `84.5px` |
| Container | 1320px max width, 12px gutters, content 1296px |
| Nav link | 15px, 500, pink when active |
| Primary button | 14px, 500, white on `#FF4667`, radius `24px`, `1px` border |
| Outline button | 16px, 500, `#392C7D` text and border, radius `24px`, 44px high |
| Section heading | 36px / 46.8px, 700, `#191919` |
| Leaf card | radius `20px 80px 20px 20px`, padding `40px 30px`, shadow `0 10px 40px rgba(0,0,0,.05)`, border `1px solid #F0F0F0` |
| Leaf icon | 70×70, radius `20px 20px 20px 5px`, pink 10% background, `#FF4667` icon |
| Pricing card | radius `20px`, padding `40px 30px`, shadow `0 10px 40px rgba(0,0,0,.08)` |
| Featured pricing border | `2px solid #FF4667` with “MOST POPULAR” pink pill |
| Footer height | `334.5px` at 1440 |
| Grid | Bootstrap 5: 576 / 768 / 992 / 1200 / 1400 |
| Section spacing | typically 80–100px vertical |

Other observed sizes:

- Hero heading: large display, likely 48–56px with tight line-height.
- Card headings: 20px, 700.
- Small labels: 12–14px.
- Buttons: 40–48px high; pill radius.
- Icons: 16–24px; feature icons up to 32px.
- Border radius scale: 5px, 10px, 16px, 20px, 24px, 50px.
- Shadows: `0 4px 20px rgba(0,0,0,.05)`, `0 10px 40px rgba(0,0,0,.08)`,
  `0 20px 60px rgba(0,0,0,.15)`.

The `:root` custom properties include the full gray scale, light scales, white, dark,
black and `--secondary-color: #FF4667`. The deep purple is hardcoded in many rules.

### Tenant theme (demo)

The demo tenant overrides the marketing palette:

| Token | Value |
| --- | --- |
| `--tenant-primary` | `#0D94E8` blue |
| `--tenant-secondary` | `#743117` brown |
| `--tenant-primary-dark` | `#0D94E8` |
| `--tenant-accent` | `#18CDD0` teal |

Measured on the authenticated instructor dashboard:

| Element | Value |
| --- | --- |
| Header | 84.5px, white, shadow `0 2px 10px rgba(0,0,0,.1)` |
| Sidebar | 306px wide, 10px radius, 20px padding, `1px solid #E7E7E7` |
| Cards | 10px radius, white, `1px solid #E7E7E7` |
| Active nav link | `#0D94E8` |
| Primary button | brown `#743117`, white, 24px radius |
| Table text | `#6D6D6D` |
| Footer | white/light-blue with a solid blue copyright bar |

Tenant theming is data-driven in the original (`--tenant-primary`, etc.). The React
reconstruction must read the tenant colours from the backend and inject the same CSS
variables. Do not hardcode the demo tenant’s brown/blue into the public marketing pages.

### Design-system recommendation

Do not copy the 671 KB stylesheet wholesale. Extract the tokens and rebuild components
with Tailwind, keeping exact values. Preserve Bootstrap's grid semantics where they
affect layout (container widths, gutters, breakpoints) but implement them as reusable
Next.js layout components.

---

## 8. Assets

### Brand

- `static/lms_template/img/logo.png`
- `logo-white.png`
- `logo.svg`
- `logo-white.svg`
- `favicon.png`
- `apple-icon.png`
- `static/img/tvetschoolms_preloader.gif`

### Hero and feature images

- `img/hero/hero-2.png`
- `img/feature/lms-collage.jpg`
- `img/feature/feature-15-v6.png`
- `img/feature/feature-15-v4.png`
- `img/feature/feature-15.png`
- `img/feature/feature-16.png`
- `img/bg/bg-2.png` … `bg-6.png`
- `img/banners/`, `img/banner/`, `img/home/`

### Icons and illustrations

- `img/icons/icon-16.svg`, `17`, `22`, `23`, `24`, `25`, `26`, `27`
- `img/icon/`
- `img/category/`
- `img/certificates/`
- `img/shapes/`
- `img/masks/`
- `img/auth/`
- `img/error/`
- `img/flags/`
- `img/gallery/`
- `img/client/`
- `img/testimonial/`
- `img/avatar/`, `img/user/`, `img/students/`

### Libraries and runtime assets

- Bootstrap 5 CSS/JS
- Iconsax
- Feather
- Font Awesome
- jQuery 3.7.1
- Select2
- AOS
- Owl Carousel
- Slick
- counterup / waypoints
- moment + datetimepicker
- theme-script.js, script.js, validation.js

Asset strategy: copy only the assets actually used by each page into
`apps/web/public/brand/...`, preserving filenames and dimensions so references remain
stable.

---

## 9. API integration report

### Current auth model

- Web: Django session cookies, login at `/login/`; role redirects after login.
- Mobile: JWT at `/api/v1/auth/login/`; token is HS256 and valid for 30 days.
- Google OAuth: Django allauth on tenant hosts, central handoff on the public host.

### Endpoint coverage by module

| Module | Existing JSON API | Notes |
| --- | --- | --- |
| Auth | `/api/v1/auth/*` | Login, signup OTP, reset, Google, FCM |
| Public catalogue | None | Server-rendered `/courses/` |
| Course detail/player | None | Server-rendered; completion/quiz are HTML POSTs/AJAX |
| Quizzes | None | Session-based multi-step quiz pages |
| Student dashboard | None | Django context |
| Student profile/settings | None | Django forms |
| Announcements | None | Server-rendered student/instructor announcement pages |
| Notifications | `/api/v1/notifications/*` | List, read, important, mark-all, delete |
| Instructor | None | Server-rendered management pages |
| Admin/sub-admin | None | Server-rendered management pages |
| Planner public | Mostly HTML/AJAX | Generation, exports, PC weighting, record of work |
| Planner mobile | `/api/v1/planning/*` | Plan list/overview/sessions/RoW/PC |
| Portfolio | `/api/v1/customizer/*`, `/api/v1/academics/*`, groups, subscription | Media uploads and CRUD |
| Marketplace | `/api/v1/marketplace/*` | List/detail/favorite/review/purchase/status |
| Coursebox | `/api/v1/coursebox/*` | Blueprint, generation, player, editing, tutor, SCORM |
| Groups | `/api/v1/groups/*` | Portfolio groups |

### Critical gap

A frontend-only replacement cannot render the authenticated LMS, instructor, admin,
sub-admin, course catalogue/player and quiz pages from the existing `/api/v1` alone,
because those pages have **no JSON endpoints**. Data is currently passed from Django
views into templates.

Options:

1. **Add read-only JSON endpoints to Django** for the missing pages. This is a minimal
   backend change and the cleanest path to a real React replacement.
2. **Keep a server-side BFF in Next.js** that reads Django data through the ORM/session.
   This couples the frontend to backend code and is not a true separation.
3. **Render legacy pages inside the Next.js app** via iframe/HTML fetch. Fragile and
   not recommended.
4. **Replace only API-backed modules first** and leave the rest on Django temporarily.

The audit recommends Option 1, but it requires explicit approval because it modifies the
backend.

### API v2 from the previous rebuild

`services/api` in `lms-web-app` contains an `api_v2` implementation, but the original
`LMS` backend does not. It is **not** part of the new repo. If the team wants to use it,
it must be reviewed and deployed separately. Do not copy it into `lms-app-react`.

---

## 10. Page-by-page reconstruction plan

### Phase A — Public marketing shell

Routes: `/`, `/about/`, `/contact/`, `/terms/`, `/privacy/`, `/quote-request/`,
`/quote-request/success/`, all SEO pages, 404/500.

Reference: landing, about, contact, terms, privacy, quote-request and SEO screenshots.

Build:

- Marketing header and footer.
- Hero, stats, LMS feature, portfolio CTA, planner CTA.
- Feature leaf-card grid.
- Benefits section.
- Pricing cards.
- Testimonials.
- FAQ accordion.
- CTA banners.
- Legal content layout.

Acceptance: pixel-close at 1440, 1366, 768 and 390; all links and forms point to real
routes.

### Phase B — Public product intros and auth

Routes: `/try-planner/`, `/try-portfolio/`, `/marketplace/`, `/planner/login/`,
`/planner/signup/`, `/login/`, `/register/`, reset and OTP screens.

Build:

- Planner header and form panel.
- Portfolio header and capability panels.
- Marketplace header, filter sidebar, card grid, empty state.
- Split-screen login/reset layout with the illustration.
- Signup and OTP screens.

Acceptance: same layout families as references; forms validate and submit.

### Phase C — Student LMS

Routes: student dashboard, profile, courses, quiz attempts, announcements,
notifications, settings, security; public catalogue/detail; course player; lesson
comments; quizzes.

Reference: templates and source, plus login/public screenshots. Authenticated screens
still need browser references.

Build:

- Logger/dashboard layout.
- Course cards, progress, announcements, timetable.
- Course detail and enrolment.
- Player with module outline, lesson content, resources, notes, Q&A, quiz panel.
- Attempt history and results.
- Settings/security forms.

Dependency: student read endpoints for dashboard, catalogue, player and attempts.

### Phase D — Instructor LMS

Routes: instructor dashboard, profile/settings/security/notifications, courses/grid,
students/list/detail, cohorts, enrolment, quizzes/results, announcements, documents;
course CRUD and curriculum manager; quiz authoring/settings/preview/overview.

Dependency: instructor read/write endpoints or a server-side integration layer.

### Phase E — Admin and sub-admin

Routes: admin dashboard, users, students, instructors, dept heads, courses/grid,
cohorts, enrolment, invitations, site settings, announcements, notifications,
profile/settings/security; department dashboard and scoped pages.

Dependency: admin read/write endpoints or server-side integration.

### Phase F — Planner workspace

Routes: public planner, My Plans, plan view, sessions, session content, record of work,
PC weighting, assessments, exports, payments, marketplace (public and tenant).

Build the exact planner shell, form panels, tables, print layouts and export actions.

### Phase G — Portfolio workspace

Routes: portfolio dashboard, settings, customize hub, hero/about/contact, experience,
academics, materials, media, categories, groups, subscription, public portfolio pages.

Build the exact portfolio headers, public sections, media grids, formsets and payment
screens.

### Phase H — Coursebox

Routes: course list, player, blueprint, generation status, lesson/card/quiz editor,
tutor, publish, SCORM, public player.

### Phase I — Marketplace

Routes: catalogue, detail, clone, reviews, favourites, checkout, payment status,
exports, session preview/master generation, purchase history if the backend supports it.

### Recommended build order

1. Marketing shell.
2. Planner and portfolio public headers/forms.
3. Marketplace.
4. Auth screens.
5. Student LMS.
6. Planner workspace.
7. Portfolio workspace.
8. Coursebox.
9. Instructor.
10. Admin and sub-admin.
11. Visual and functional regression.

This order prioritizes visible public fidelity first, then the highest-traffic student
flows, then management surfaces.

---

## 11. Screenshot index

Public screenshots: `docs/rebuild/screenshots/public/`  
Authenticated screenshots: `docs/rebuild/screenshots/authenticated/`  
Public manifest: `docs/rebuild/screenshots/manifest.json`  
Authenticated manifest: `docs/rebuild/screenshots/authenticated/auth-pages-manifest.json`

### Public — 1440×900 (full page)

- `landing-1440.png`
- `about-1440.png`
- `contact-1440.png`
- `try-portfolio-1440.png`
- `try-planner-1440.png`
- `marketplace-1440.png`
- `signup-1440.png`
- `login-1440.png`
- `terms-1440.png`
- `privacy-1440.png`
- `quote-request-1440.png`
- `tvet-lms-kenya-1440.png`
- `cbet-lms-1440.png`
- `online-exams-1440.png`
- `student-eportfolio-1440.png`
- `ai-planner-1440.png`

### Public — 1366×768, 768×1024 and 390×844

- `landing-*.png`
- `marketplace-*.png`
- `try-planner-*.png`
- `try-portfolio-*.png`
- `login-*.png`

### Authenticated — 1440×900 (full page)

Admin: `admin-dashboard-1440.png`, `admin-profile-1440.png`,
`admin-students-1440.png`, `admin-instructors-1440.png`,
`admin-dept-heads-1440.png`, `admin-courses-1440.png`, `admin-cohorts-1440.png`,
`admin-announcements-1440.png`, `admin-notifications-1440.png`,
`admin-site-settings-1440.png`, `admin-settings-1440.png`.

Student: `student-dashboard-1440.png`, `student-profile-1440.png`,
`student-courses-1440.png`, `student-quiz-attempts-1440.png`,
`student-announcements-1440.png`, `student-settings-1440.png`,
`student-security-1440.png`, `student-course-detail-1440.png`,
`student-portfolio-1440.png`.

Instructor: `trainer-dashboard-1440.png`, `trainer-profile-1440.png`,
`trainer-students-1440.png`, `trainer-courses-1440.png`, `trainer-quizzes-1440.png`,
`trainer-cohorts-1440.png`, `trainer-announcements-1440.png`,
`trainer-documents-1440.png`, `trainer-settings-1440.png`,
`trainer-course-manage-1440.png`, `trainer-course-edit-1440.png`,
`trainer-planner-1440.png`, `trainer-marketplace-1440.png`.

Sub-admin: `champion-dashboard-1440.png`, `champion-profile-1440.png`,
`champion-students-1440.png`, `champion-instructors-1440.png`,
`champion-courses-1440.png`, `champion-cohorts-1440.png`,
`champion-settings-1440.png`.

Tenant auth: `tenant-login-1440.png`, `tenant-login-1366.png`,
`tenant-login-768.png`, `tenant-login-390.png` — credentials and the demo quick-access
panel are removed before capture.

### Authenticated dashboards — 1366×768, 768×1024 and 390×844

- `admin-dashboard-*.png`
- `student-dashboard-*.png`
- `trainer-dashboard-*.png`
- `champion-dashboard-*.png`

Capture method: AOS animations and the preloader are disabled before capture so the
full page is visible. The live site currently logs `AOS is not defined` on
`/try-planner/` and `Cannot read properties of null (reading 'classList')` on several
pages; these are existing bugs and should not be copied. The demo tenant login page
also contains credentials in the DOM; those credentials are not stored in this repo.

---

## 12. Access limitations

1. **Authenticated captures are complete for the four demo roles**, but only for the
   pages captured. Deep flows such as quiz taking, generation, exports and payments
   still need interactive verification.
2. **No payment or upload references.** These need test files and payment
   configuration; they have not been exercised end to end.
3. **Tenant branding is dynamic.** The demo tenant uses blue/brown/teal, while the
   public marketing site uses pink/purple. Both must be supported from data.
4. **The live site may differ from the local source.** The local source is assumed
   canonical unless confirmed otherwise.
5. **Some routes are AJAX-only or multi-step** and cannot be captured as a single page.
6. **Google OAuth** depends on provider configuration and has not been exercised.
7. **Existing demo bugs:** `/manage/notifications/` currently returns HTTP 500 on the
   demo tenant, and several pages log a 404 for a missing static resource. These are
   existing defects; the reconstruction should use the source template for the intended
   design and must not copy the errors.

---

## 13. Open decisions before implementation

1. **Backend data strategy:** add read-only JSON endpoints to Django, deploy `api_v2`,
   or temporarily leave some modules on Django.
2. **Auth strategy:** JWT + BFF cookie (API style) or Django session proxy.
3. **Tenant strategy:** one Next.js deployment per tenant, or one app with host-aware
   tenant resolution.
4. **Asset strategy:** copy assets into the repo or serve from the existing static host.
5. **Exactness target:** pixel-close at the four viewports, or responsive but not
   pixel-identical on intermediate sizes.
6. **Animations:** reproduce AOS/carousel behaviour or replace with equivalent React
   animation.
7. **Scope order:** confirm the recommended phase order or choose a different module
   first.

---

## 14. Recommended next step

1. Review this audit and confirm the backend data strategy.
2. Approve Phase A (public marketing shell) as the first implementation phase.
3. Then Phase B (product intros/auth), followed by the student LMS.
4. Use the captured authenticated references as the visual baseline for dashboards.

Demo credentials were supplied privately and are not stored in this repo. The
authenticated screenshots are in `docs/rebuild/screenshots/authenticated/`.

No implementation code was written. This audit and its reference screenshots are the
only deliverables in this commit.
