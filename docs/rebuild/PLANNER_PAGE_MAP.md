# Planner page map

## Rebuilt locally

| Screen | Local route | Notes |
| --- | --- | --- |
| Public setup | `/try-planner` | Exact setup form, BFF generation, original loading animation and exact generated document |
| My Plans dashboard | `/planner/myplans` | Real plans from the public BFF, stats, tabs, sidebar and actions |
| Learning Plans tab | `/planner/myplans?tab=learningPlanTab` | Plan table |
| Session Plans tab | `/planner/myplans?tab=sessionPlanTab` | Links into the plan table |
| Record of Work tab | `/planner/myplans?tab=recordOfWorkTab` | Links into the plan table |
| Unit Content tab | `/planner/myplans?tab=unitContentTab` | Links into the plan table |
| Tool Development tab | `/planner/myplans?tab=toolDevelopmentTab` | Links into the plan table |
| PC Weighting tab | `/planner/myplans?tab=pcWeightingTab` | Links into the plan table |
| Create new plan | `/planner/new` | Redirects to `/try-planner` |
| Assessments | `/planner/assessments` | Redirects to the Tool Development tab until the assessment workspace is rebuilt |
| Planner profile | `/planner/profile` | Redirects to My Plans until the profile screen is rebuilt |

## Public-domain screens used through the BFF

| Screen | Public route |
| --- | --- |
| Planner login | `/planner/login/` |
| Planner signup | `/planner/signup/` |
| Plan view/edit | `/try-planner/plan/<id>/view/` |
| Session plan workspace | `/try-planner/session/<id>/view/` |
| Record of work | `/try-planner/plan/<id>/record-of-work/...` |
| PC weighting | `/try-planner/pc-weighting/<id>/...` |
| Assessment generation | `/try-planner/plan/<id>/generate-assessment/...` |
| Exports | `/try-planner/export/docx/`, `/try-planner/export/pdf/` |

## Loading state

The rebuilt setup page now reproduces the original generation state:

- original writing-paper Lottie animation
- “Generating Learning Plan…”
- animated progress bar
- “Building your learning plan…”
- “This may take a minute depending on the complexity.”

## Next screens

1. `/planner/plan/[id]` local exact plan workspace
2. Session plan workspace
3. Record of Work editor and PDF/DOCX export proxy
4. Unit Content generation
5. Tool Development assessments
6. PC Weighting editor
7. Planner profile/settings
