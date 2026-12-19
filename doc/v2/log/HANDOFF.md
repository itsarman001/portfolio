# Handoff

## 1. Current Phase & Task
- **Phase:** All 6 core phases + pre-PR cleanup complete. `feat/portfolio-v2` pushed and draft PR opened against `develop` (not merged; `main` untouched).

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, `ThemeToggle` circular View Transition reveal.
- **Phase 3 (`985b1cb`):** `GreetingOverlay`, theme-tokened `LinkPreview`, keyboard-pausing `OpenSourcePill`, URL-encoded `SITE_URL` ChatGPT CTA.
- **Phase 4 (`5d9ea9a`):** Year-grouped `Experience` timeline, `Projects` Grid/List toggle + `<ViewTransition>` shared-element morph to `/projects/[slug]`, Hero Option 2 (`Frontend Developer`, no experience-length claims).
- **Phase 5 (`971bfcb`):** `About` (daily-revalidated age, `"English Honours"`), `Skills` (grouped icon chips, `"Learning / familiar with"`), `Connect` (expandable profile cards), `Footer` (ASCII `"Thank You"`, `Asia/Kolkata`, daily-revalidated copyright year), `GreetingOverlay` hydration fix.
- **Phase 6 (`8a9d64e`):** Agent Mode toggle + Copy/Exit markdown view, `/llms.txt`, `/index.md`, quality audit cleanup.
- **Pre-PR Cleanup (committed):**
  - Removed all `[Placeholder]` text and empty frames from `data/projects.ts`, `components/Projects.tsx`, and `app/projects/[slug]/page.tsx`; added `noindex` and sitemap exclusion for project pages lacking `caseStudy`.
  - Audited `components/JsonLd.tsx`: removed `worksFor`, added `address`, validated JSON output.
  - Removed `/llms.txt` and `/index.md` from `app/sitemap.ts`; added `<link rel="alternate" type="text/markdown" href=".../index.md">` via `app/layout.tsx` metadata and `X-Robots-Tag: noindex` on `/index.md`.
  - Made `SITE_URL` overridable via `NEXT_PUBLIC_SITE_URL` (default `https://mdarman.in`).
  - Deleted unused `components/ui/tooltip.tsx`.
  - Verified `eslint`, `tsc --noEmit`, `next build`, metadata/OG/canonical/JsonLd, and Lighthouse on production build (`/`: 99/96/100/100, `/projects`: 100/96/100/100, `/projects/9xm-morning`: 100/100/100/69 due to intentional `noindex`).

## 3. Uncommitted / In-Progress Files
- Clean working tree on `feat/portfolio-v2`.

## 4. Next Steps (Waiting on User)
1. Review the draft PR and Vercel preview (set `NEXT_PUBLIC_SITE_URL` on Vercel preview if testing preview URLs for metadata/ChatGPT CTA).
2. Provide project screenshots (`public/projects/<slug>/`) and bullet notes for `9xm-morning`, `Commitopia`, and `Krafon` to populate `caseStudy` sections and remove `noindex`.
3. Deferred sections for future iterations: Testimonials, Activity, Achievements, Writing, Cursor Trail.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2`
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- None.

## 7. Gotchas
- `NEXT_PUBLIC_SITE_URL` overrides `SITE_URL` in `data/site.ts` (defaults to `https://mdarman.in`).
- `/projects/[slug]` returns `noindex` and is excluded from `sitemap.xml` until `project.caseStudy` is populated.
