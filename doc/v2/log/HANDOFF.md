# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 2 (Header — 3-state Dynamic Island + circular-reveal theme toggle) verified & committed. Starting **Phase 3 (Hero + Initial-Load Greeting)** — paused for user selection on Hero headline & company-chip copy options (`NEEDS INPUT:`).

## 2. What's Done / Partly Done
- **Phase 1 (`26cda0a`):** 3-theme tokens (Option B: Studio Stone & Sage + `--status-open`), `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
- **Phase 2 (committed):**
  - Installed `motion` (`15.0.3`), copied & trimmed `@beui/dynamic-island` to `components/beui/dynamic-island.tsx`.
  - Built `components/theme/theme-toggle.tsx` with `document.startViewTransition` circular reveal (with `.catch(() => {})` for rapid clicks, `prefers-reduced-motion` fallback, and `Next` theme `aria-label`).
  - Built 3-state `components/Header.tsx` with hysteresis (`100px`/`60px`), scroll-spy on `/`, route labels on sub-routes, focus-in/focus-return on island open/close, `Escape` + outside-click dismissal, and disabled Agent Mode placeholder button.
  - Verified with Playwright MCP (`375px`, `768px`, `1280px`, all 3 themes, `prefers-reduced-motion: reduce`), `eslint`, `tsc --noEmit`, and `next build`.

## 3. Uncommitted / In-Progress Files
- Clean working tree after Phase 2 commit (starting Phase 3 after user picks Hero copy).

## 4. Next Steps
1. User picks Hero headline, company-chip wording, and chip labels from the Phase 3 `NEEDS INPUT:` options.
2. Log Phase 3 decisions in `doc/v2/log/DECISIONS.md` and build:
   - Multilingual "Hello" initial-load greeting overlay (`components/GreetingOverlay.tsx` behind a clean boundary, hard-load only, skipped under `prefers-reduced-motion`, `<2s`, server-rendered content visible to crawlers/agents).
   - Hero (`components/Hero.tsx`) with static link-preview images in `public/previews/`, `Commitopia`, `Kolkata, India`, `lib/age.ts` (`getCurrentAge`), `--status-open` green dot, auto-cycling + dropdown open-source repo pill, and "Ask ChatGPT about me" CTA pointing to `SITE_URL/llms.txt`.
3. Verify `eslint`, `tsc --noEmit`, `next build`, and stop for Phase 3 review.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2` (Phase 1: `26cda0a`)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- **Phase 3 Hero Copy:** Pick headline option, past-tense company chip wording, and chip labels.

## 7. Gotchas
- ChatGPT CTA points to `${SITE_URL}/llms.txt`, which will be created in **Phase 6** (Agent Mode).
- `app/globals.css` is the single stylesheet; no new `.css`/`.scss`/`.sass` files.
