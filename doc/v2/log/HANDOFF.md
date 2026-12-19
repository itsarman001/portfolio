# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 5 (Skills / Tech Stack, About, Connect with me, Footer) — built, verified (`eslint`, `tsc --noEmit`, `next build` pass), and committed. Ready to start **Phase 6 (Agent Mode + `/llms.txt` + `/index.md`)**.

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, `ThemeToggle` circular View Transition reveal, Playwright + build verification.
- **Phase 3 (`985b1cb`):** `GreetingOverlay`, theme-tokened `LinkPreview`, keyboard-pausing `OpenSourcePill`, URL-encoded `SITE_URL` ChatGPT CTA.
- **Phase 4 (`5d9ea9a`):** Year-grouped `Experience` timeline, `Projects` Grid/List toggle + `<ViewTransition>` shared-element morph to `/projects/[slug]`, Hero Option 2 (`Frontend Developer`, no experience-length claims).
- **Phase 5 (committed):**
  - `data/about.ts` & `components/About.tsx`: Option B structure, `"English Honours"`, removed overclaims, daily-revalidated age via `getCurrentAge` (`lib/age.ts`, `"use cache"` + `cacheLife("days")`).
  - `data/skills.ts` & `components/Skills.tsx`: Grouped icon chips, backend/DB items (`SQL`, `Node.js`, `PostgreSQL`, `Prisma`, `JWT`) moved to `"Learning / familiar with"`.
  - `components/Connect.tsx`: Expandable profile cards with handles/URLs from `data/about.ts`, `about.location`, plain CTAs, no invented bios/stats, keyboard + Escape support.
  - `components/Footer.tsx`: ASCII `"Thank You"`, route links, static `Asia/Kolkata`, daily-revalidated copyright year (`getCurrentYear`), `@mdarman_dev` from `data/about.ts`, Back to top.
  - Fixed React #418 hydration mismatch in `components/GreetingOverlay.tsx` under `prefers-reduced-motion: reduce` (logged in `ISSUES.md`).

## 3. Uncommitted / In-Progress Files
- Clean working tree after Phase 5 commit.

## 4. Next Steps
1. Start **Phase 6 (Agent Mode + `/llms.txt` + `/index.md`)**:
   - Create shared markdown generator from `/data` (`about.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `site.ts`, `lib/age.ts`).
   - Serve `/llms.txt` (short index with links) and `/index.md` (full portfolio in markdown).
   - Enable the Agent Mode toggle button in `components/Header.tsx` to switch the UI to a plain markdown rendering of the site.
2. Verify `eslint`, `tsc --noEmit`, `next build`, and `/llms.txt` + `/index.md` routes, then stop for final review.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2` (Phase 1: `26cda0a`, Phase 2: `9b6143a`, Phase 3: `985b1cb`, Phase 4: `5d9ea9a`)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- Confirm `"live SaaS, project management, and ed-tech applications"` in `data/about.ts` is still accurate.
- Confirm remaining `visible: false` items in `data/skills.ts` (`Express`, `Docker`, `AWS`) and whether to keep or remove them.
- Project screenshots & bullet notes for `9xm-morning`, `Commitopia`, `Krafon` (when ready).

## 7. Gotchas
- `GreetingOverlay.tsx` hydration fix was verified with `eslint`, `tsc --noEmit`, and `next build`; Playwright ran just before that edit.
- Agent Mode button in `Header.tsx` is still `disabled` until Phase 6 wires it.
