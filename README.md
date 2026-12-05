# CareerFriend (employment platform mockup)

An interactive frontend mockup of an Indeed-inspired employment platform for the US market, with a job seeker side and an
employer side. **Everything is demonstration data.** There is no authentication, database, scraping, payments, external API,
AI feature, or production business logic. State lives in React context and `localStorage`.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · shadcn/ui-style components (Radix primitives + `class-variance-authority`) · Lucide React

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run build        # production build
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Search bar and jobs browser. Personalized greeting when signed in (demo), otherwise "Find your next opportunity". |
| `/jobs` | Main search: two independently scrolling columns (list + details), filters, sort, load more. |
| `/jobs/[id]` | Dedicated details screen (phones, tablets, direct links) with sticky apply bar. |
| `/saved-jobs` | Saved jobs, persisted in `localStorage`. |
| `/career-support` | Informational page. |
| `/profile`, `/messages` | Demo profile and inbox. |
| `/login`, `/register` | Simulated forms (no accounts). |
| `/about`, `/contact` | Lightweight pages. |
| `/demo/external` | Clearly labelled stand-in for an employer's own site. |
| `/employers`, `/employers/dashboard`, `/employers/post-job`, `/employers/jobs`, `/employers/applicants`, `/employers/messages` | Employer side. Posting a job adds it to the local dataset so it shows up in seeker search. |

## Behavior worth knowing

- **Internal jobs** ("Apply on CareerFriend") open a form; submitting records a demo application locally and says no real application was sent.
- **External jobs** ("Apply on company website") show a redirect dialog and open a demo destination. Opening the link is **never** treated as a completed application.
- Internal and external jobs share one search and one `Job` type.
- The default state is a signed-in demo user (Alex Morgan). Use the profile menu, "Sign out (demo)", to see the guest view.
- `localStorage` keys are prefixed `cf.`; clear them to reset the demo.
- The site sets `noindex` and a disallow-all `robots.txt` because it contains only fictional data.

## Project layout

```
src/
  app/            routes: (site) group for job seekers, employers/ for the employer side
  components/
    ui/           shadcn-style primitives (button, input, dialog, popover, tooltip, toast ...)
    layout/       headers, footer, logo, page shell
    jobs/         search bar, filters, job card, job details, apply flows
    employer/     post-job form, manage jobs, dashboard
    pages/        client views for pages (home, saved, profile, messages ...)
  data/           mock companies, role templates, jobs, people (replace with an API)
  services/       async mock service (swap bodies for fetch calls later)
  lib/            search/filter/sort utilities, formatting, labels, validation
  store/          JobsProvider (context + localStorage)
  types/          shared Job model
  config/         site config and navigation
```

To connect a backend later, replace `src/data` and the functions in `src/services/jobs.ts`, and move `src/store/jobs-store.tsx` to server state. Components depend only on the types in `src/types/job.ts`.

## Design tokens

Primary `#2558AC` (hover `#19468F`), background `#F7F7F7`, secondary `#F3F4F6`, border `#DDDDDD`, text `#252525`, secondary text `#666666`, positive `#E4F3E7` / `#26703B`. Light mode only. Tokens are CSS variables in `src/app/globals.css`, mapped in `tailwind.config.ts`.
