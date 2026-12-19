# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 3 (Hero + Initial-Load Greeting) verified & committed. Starting **Phase 4 (Experience and Projects)** — awaiting user selection on Hero copy option (and whether to show age) AND Phase 4 project list/copy/screenshots (`NEEDS INPUT:`).

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B: Studio Stone & Sage + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, `ThemeToggle` circular View Transition reveal, Playwright + build verification.
- **Phase 3 (committed):**
  - `components/GreetingOverlay.tsx`: Multilingual "Hello" overlay with `pointer-events-none`, `<noscript>` no-JS fallback, `prefers-reduced-motion` skip, and clean unmount after ~1.7s.
  - `components/aceternity/link-preview.tsx`: Theme-tokened inline preview card (`bg-card`, `text-foreground`, `border-border`) with zero external screenshot API.
  - `components/OpenSourcePill.tsx`: Auto-cycling + dropdown pill pausing on hover, focus, and open state.
  - `components/Hero.tsx`: Placeholder Option 1 copy, `Commitopia`, `Kolkata, India`, `Open to new roles` (`bg-status-open`), and URL-encoded `SITE_URL` ChatGPT CTA (`/llms.txt`).

## 3. Uncommitted / In-Progress Files
- Clean working tree after Phase 3 commit.

## 4. Next Steps
1. Build **Phase 4 (Experience and Projects)** layout with placeholder project data:
   - `Experience`: year-grouped timeline (`2026`, `2025`) from `data/experience.ts`, no props drilling.
   - `Projects`: Selected Work with Grid/List toggle (hover carousel in Grid, fanned stack in List) + `<ViewTransition>` shared-element morph to `/projects/[slug]` editorial case study (`Overview`, `What I made`, `Implementation`, `Outcome and learnings`).
2. Wait on user's `NEEDS INPUT:` answers for final Hero copy/age and featured projects/screenshots/copy.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2` (Phase 1: `26cda0a`, Phase 2: `9b6143a`)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- Hero headline option (1, 2, or 3) + whether to display age.
- Which projects to feature in Selected Work (candidates: `Quick Links`, `crewbase`, `linkfolio`, `9xm-morning`, `commitopia`) + real copy, links, stack, 3–5 images, and the 4 case-study sections per project.

## 7. Gotchas
- ChatGPT CTA points to `${SITE_URL}/llms.txt` (Phase 6 dependency).
- `app/globals.css` is the single stylesheet.
