# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 6 (Agent Mode, `/llms.txt`, `/index.md`, and final quality pass) — **All 6 core phases complete and verified.** Ready for user review on whether to open a PR.

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B: Studio Stone & Sage + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, `ThemeToggle` circular View Transition reveal, Playwright + build verification.
- **Phase 3 (`985b1cb`):** `GreetingOverlay`, theme-tokened `LinkPreview`, keyboard-pausing `OpenSourcePill`, URL-encoded `SITE_URL` ChatGPT CTA.
- **Phase 4 (`5d9ea9a`):** Year-grouped `Experience` timeline, `Projects` Grid/List toggle + `<ViewTransition>` shared-element morph to `/projects/[slug]`, Hero Option 2 (`Frontend Developer`, no experience-length claims).
- **Phase 5 (`971bfcb`):** `About` (daily-revalidated age, `"English Honours"`), `Skills` (grouped icon chips, `"Learning / familiar with"`), `Connect` (expandable profile cards), `Footer` (ASCII `"Thank You"`, `Asia/Kolkata`, daily-revalidated copyright year), and `GreetingOverlay` hydration fix.
- **Phase 6 (committed):**
  - Removed hidden `"Currently Learning"` items from `data/skills.ts`.
  - Verified `GreetingOverlay` in Playwright (zero console errors under `prefers-reduced-motion: reduce`, unmounts after ~2s on normal load, does not replay on client-side route change, `<noscript>` fallback in SSR HTML).
  - Created `lib/agent-markdown.ts` generating both `/llms.txt` (`app/llms.txt/route.ts`, `text/plain; charset=utf-8`) and `/index.md` (`app/index.md/route.ts`, `text/markdown; charset=utf-8`) from `/data` + `lib/age.ts`, with `Cache-Control: public, s-maxage=86400, stale-while-revalidate=604800` and sitemap entries in `app/sitemap.ts`.
  - Created `components/AgentModeProvider.tsx` (`AgentModeProvider`, `AgentModeMain` with Copy Markdown and Exit buttons) and wired it into `app/layout.tsx` and `components/Header.tsx`.
  - Quality pass: removed dead `components/shared/TooltipWrapper.tsx` and unused `<TooltipProvider>` wrapper from `app/layout.tsx`.
  - Verified `/llms.txt`, `/index.md`, Agent Mode toggle, `eslint`, `tsc --noEmit`, and `next build`.

## 3. Uncommitted / In-Progress Files
- Clean working tree on `feat/portfolio-v2` (not pushed, no PR opened).

## 4. Next Steps (Post-v2 Core)
1. User confirms `"live SaaS, project management, and ed-tech applications"` in `data/about.ts`.
2. Replace `[Placeholder]` project case-study copy and add screenshots (`public/projects/<slug>/`) for `9xm-morning`, `Commitopia`, and `Krafon` when ready.
3. Deferred sections when ready: Testimonials (two opposite-direction marquees), Activity (weekly/daily contribution views), Achievements, Writing, Cursor Trail.
4. Pre-deploy checks: SEO/OG metadata (`opengraph-image.tsx` still says `"Software Developer"` if applicable), Lighthouse audit, deploy to Vercel, and test `https://mdarman.in/llms.txt` + ChatGPT CTA in production.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2` (Commits: `26cda0a`, `9b6143a`, `985b1cb`, `5d9ea9a`, `971bfcb`)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- Whether to open a PR from `feat/portfolio-v2` → `develop`.
- Confirmation on `"live SaaS, project management, and ed-tech applications"` in `data/about.ts`.

## 7. Gotchas
- `next.config.ts` has `cacheComponents: true`; all date/age helpers (`getCurrentAge`, `getCurrentYear`) and `/llms.txt` + `/index.md` use `"use cache"` (`cacheLife("days")`) + 1d cache headers.
- `components/ui/tooltip.tsx` remains in `components/ui/` (ShadCN component) even though `TooltipWrapper.tsx` was deleted.
