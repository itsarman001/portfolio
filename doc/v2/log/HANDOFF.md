# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 4 (Experience & Projects) verified & committed. Starting **Phase 5 (Skills / Tech Stack, About, Connect with me, Footer)** — pausing with `NEEDS INPUT:` to propose Phase 5 copy options before finalizing.

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, `ThemeToggle` circular View Transition reveal, Playwright + build verification.
- **Phase 3 (`985b1cb`):** `GreetingOverlay`, theme-tokened `LinkPreview`, keyboard-pausing `OpenSourcePill`, URL-encoded `SITE_URL` ChatGPT CTA.
- **Phase 4 (committed):**
  - Updated Hero to Option 2 with `"Frontend Developer"`, removed all `"nearly two years"` / experience-length claims from `Hero.tsx` and `data/about.ts`.
  - Updated `data/projects.ts` to feature `9xm-morning`, `Commitopia`, and `Krafon` with verified facts + clearly marked `[Placeholder]` case-study sections.
  - Built year-grouped `Experience` timeline, `Projects` Grid/List toggle with touch/keyboard slide advance, `prefers-reduced-motion` support, and `<ViewTransition>` shared-element morph to `/projects/[slug]`.
  - Verified with Playwright (`375px`, `768px`, `1280px`), `eslint`, `tsc --noEmit`, and `next build`.

## 3. Uncommitted / In-Progress Files
- Clean working tree after Phase 4 commit.

## 4. Next Steps
1. User picks Phase 5 copy options (`About` with dynamic age from `lib/age.ts`, `Connect with me` card bio/stats, `Footer`).
2. Build Phase 5 (`Skills` grouped icon chips, `About` with `getCurrentAge`, `Connect with me` expandable hover/focus profile cards, `Footer` with ASCII "Thank You", routes, static `Asia/Kolkata`, copyright, and Back to top).
3. Verify, commit Phase 5, and move to **Phase 6 (Agent Mode + `/llms.txt` + `/index.md`)**.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2` (Phase 1: `26cda0a`, Phase 2: `9b6143a`, Phase 3: `985b1cb`)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- Phase 5 copy options (`About` intro with dynamic age, `Connect with me` profile card copy).
- Project screenshots & bullet notes for `9xm-morning`, `Commitopia`, `Krafon` (when ready).

## 7. Gotchas
- ChatGPT CTA points to `${SITE_URL}/llms.txt` (Phase 6 dependency).
- `lib/age.ts` (`getCurrentAge`) is ready for `About`, `/llms.txt`, and `/index.md`.
